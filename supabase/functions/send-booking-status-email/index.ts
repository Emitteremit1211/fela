
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ error: "Method not allowed." }, 405);
  }

  try {
    const PROJECT_URL = Deno.env.get("PROJECT_URL");
    const PROJECT_SERVICE_ROLE_KEY = Deno.env.get(
      "PROJECT_SERVICE_ROLE_KEY"
    );
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    const RESEND_FROM_EMAIL = Deno.env.get("RESEND_FROM_EMAIL");

    if (
      !PROJECT_URL ||
      !PROJECT_SERVICE_ROLE_KEY ||
      !RESEND_API_KEY ||
      !RESEND_FROM_EMAIL
    ) {
      console.error("Missing required Edge Function secrets.");
      return response({ error: "Email service configuration is incomplete." }, 500);
    }

    const authHeader = req.headers.get("Authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return response({ error: "Authentication required." }, 401);
    }

    const token = authHeader.replace("Bearer ", "");

    const supabaseAdmin = createClient(
      PROJECT_URL,
      PROJECT_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return response({ error: "Your session is invalid. Please sign in again." }, 401);
    }

    const { data: admin, error: adminError } = await supabaseAdmin
      .from("admin_users")
      .select("id, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (adminError || !admin || admin.is_active !== true) {
      return response({ error: "You do not have permission to perform this action." }, 403);
    }

    const body = await req.json();

    const bookingId = body.bookingId;
    const status = body.status;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!bookingId || !["Approved", "Rejected"].includes(status)) {
      return response({ error: "Invalid booking or status." }, 400);
    }

    if (!message || message.length > 10000) {
      return response({ error: "Please provide a valid email message." }, 400);
    }

    const { data: booking, error: bookingError } = await supabaseAdmin
      .from("visit_bookings")
      .select("id, full_name, email, preferred_date, visitor_count, visitor_type, status")
      .eq("id", bookingId)
      .maybeSingle();

    if (bookingError) {
      console.error("Booking lookup failed:", bookingError);
      return response({ error: "Unable to retrieve this booking." }, 500);
    }

    if (!booking) {
      return response({ error: "Booking not found." }, 404);
    }

    if (booking.status !== "Pending") {
      return response({
        error: `This booking is already ${booking.status}. Refresh the page before trying again.`,
      }, 409);
    }

    if (!booking.email) {
      return response({ error: "This booking has no visitor email address." }, 400);
    }

    const safeName = escapeHtml(booking.full_name || "Visitor");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const subject =
      status === "Approved"
        ? "Your Visit Booking Has Been Approved"
        : "Update on Your Visit Booking";

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:30px 15px;background:#f7f6f3;font-family:Arial,sans-serif;color:#222;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border:1px solid #e9e5df;">
            <div style="padding:30px 35px;background:#191919;color:#ffffff;">
              <p style="margin:0 0 12px;color:#d0a36b;font-size:11px;letter-spacing:3px;text-transform:uppercase;">
                Fela Anikulapo-Kuti
              </p>
              <h1 style="margin:0;font-family:Georgia,serif;font-size:27px;font-weight:normal;">
                A Retrospective
              </h1>
            </div>

            <div style="padding:35px;">
              <p style="font-size:14px;">Dear ${safeName},</p>

              <div style="font-size:14px;line-height:1.9;color:#444;">
                ${safeMessage}
              </div>

              <hr style="border:0;border-top:1px solid #eee;margin:30px 0;">

              <p style="font-size:12px;line-height:1.8;color:#777;">
                Institute of Contemporary African Art and Film,<br>
                Ahmadu Bello Way, Ilorin, Kwara State, Nigeria.<br>
                Tuesday–Sunday, 12 PM–6 PM.
              </p>

              <p style="margin-top:25px;font-size:13px;color:#555;">
                Warm regards,<br>
                <strong>Fela Anikulapo-Kuti: A Retrospective Exhibition Team</strong>
              </p>
            </div>
          </div>
        </body>
      </html>
    `;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [booking.email],
        subject,
        html: emailHtml,
        text: message,
      }),
    });

    const resendResult = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend email error:", resendResult);
      return response({
        error: resendResult?.message || "Resend could not deliver the email.",
        emailSent: false,
      }, 502);
    }

    const { data: updatedBooking, error: updateError } =
      await supabaseAdmin
        .from("visit_bookings")
        .update({
          status,
          updated_at: new Date().toISOString(),
        })
        .eq("id", bookingId)
        .eq("status", "Pending")
        .select()
        .maybeSingle();

    if (updateError) {
      console.error("Booking status update failed:", updateError);

      return response({
        error: "The email was sent, but the booking status could not be updated. Refresh the bookings page before trying again.",
        emailSent: true,
      }, 500);
    }

    if (!updatedBooking) {
      return response({
        error: "The email was sent, but the booking status was changed elsewhere. Refresh your bookings.",
        emailSent: true,
      }, 409);
    }

    return response({
      success: true,
      emailSent: true,
      emailId: resendResult.id,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("send-booking-status-email error:", error);

    return response({
      error: error instanceof Error
        ? error.message
        : "An unexpected error occurred.",
    }, 500);
  }
});
