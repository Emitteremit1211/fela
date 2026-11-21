
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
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
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  try {
    const projectUrl = Deno.env.get("PROJECT_URL");
    const anonKey = Deno.env.get("PROJECT_ANON_KEY");
    const serviceRoleKey = Deno.env.get("PROJECT_SERVICE_ROLE_KEY");
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("RESEND_FROM_EMAIL");

    if (
      !projectUrl ||
      !anonKey ||
      !serviceRoleKey ||
      !resendApiKey ||
      !fromEmail
    ) {
      console.error("Missing required booking-email function secrets.");
      return jsonResponse(
        { error: "The email service is not fully configured." },
        500,
      );
    }

    const authorization = req.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return jsonResponse({ error: "Authentication required." }, 401);
    }

    const token = authorization.slice("Bearer ".length);

    const supabaseAdmin = createClient(projectUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.getUser(token);

    if (authError || !authData.user) {
      return jsonResponse({ error: "Your session is invalid. Please sign in again." }, 401);
    }

    const { data: admin, error: adminError } = await supabaseAdmin
      .from("admin_users")
      .select("id, is_active")
      .eq("id", authData.user.id)
      .maybeSingle();

    if (adminError || !admin || admin.is_active !== true) {
      return jsonResponse({ error: "You do not have active administrator access." }, 403);
    }

    const body = await req.json();
    const bookingId = body?.bookingId;
    const message = body?.message;

    if (
      typeof bookingId !== "string" ||
      !bookingId.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return jsonResponse({ error: "A booking and approval message are required." }, 400);
    }

    if (message.length > 12000) {
      return jsonResponse({ error: "The approval message is too long." }, 400);
    }

    const { data: booking, error: bookingError } = await supabaseAdmin
      .from("visit_bookings")
      .select("id, full_name, email, preferred_date, visitor_count, visitor_type, status")
      .eq("id", bookingId)
      .maybeSingle();

    if (bookingError) {
      console.error("Booking lookup failed:", bookingError);
      return jsonResponse({ error: "Unable to retrieve this booking." }, 500);
    }

    if (!booking) {
      return jsonResponse({ error: "This booking could not be found." }, 404);
    }

    if (booking.status === "Approved") {
      return jsonResponse({ error: "This booking has already been approved." }, 409);
    }

    if (booking.status !== "Pending") {
      return jsonResponse({ error: "Only pending bookings can be approved." }, 409);
    }

    const safeName = escapeHtml(booking.full_name || "Visitor");
    const safeMessage = escapeHtml(message.trim());

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [booking.email],
        subject: "Your visit booking has been approved | Fela Retrospective",
        text: message.trim(),
        html: `
          <!DOCTYPE html>
          <html>
            <body style="margin:0;padding:32px 16px;background:#f5f4f1;font-family:Arial,sans-serif;color:#242424;">
              <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e9e5de;">
                <div style="padding:30px 32px;background:#191919;color:#ffffff;">
                  <p style="margin:0 0 10px;color:#c5a16d;font-size:11px;letter-spacing:3px;text-transform:uppercase;">
                    Exhibition visit confirmation
                  </p>
                  <h1 style="margin:0;font-family:Georgia,serif;font-size:27px;font-weight:normal;">
                    Fela Anikulapo-Kuti: A Retrospective
                  </h1>
                </div>
                <div style="padding:32px;">
                  <p style="font-size:15px;line-height:1.7;">Dear ${safeName},</p>
                  <p style="font-size:15px;line-height:1.7;">
                    Your visit booking has been approved. Please find the message from our exhibition team below.
                  </p>
                  <div style="margin:24px 0;padding:20px;background:#faf9f7;border-left:3px solid #a77b45;font-size:14px;line-height:1.8;white-space:pre-wrap;">${safeMessage}</div>
                  <p style="font-size:13px;line-height:1.8;color:#666;">
                    Fela Anikulapo-Kuti: A Retrospective<br />
                    Institute of Contemporary African Art and Film<br />
                    Ahmadu Bello Way, Ilorin, Kwara State, Nigeria
                  </p>
                  <p style="font-size:13px;color:#666;">Tuesday–Sunday, 12 PM–6 PM</p>
                </div>
                <div style="padding:20px 32px;border-top:1px solid #eeeae4;color:#888;font-size:11px;">
                  Fela Anikulapo-Kuti: A Retrospective · Exhibition Team
                </div>
              </div>
            </body>
          </html>
        `,
      }),
    });

    const emailResult = await emailResponse.json().catch(() => ({}));

    if (!emailResponse.ok) {
      console.error("Resend rejected the email:", emailResult);
      return jsonResponse(
        {
          error:
            emailResult?.message ||
            "Resend could not send the email. Please check the sender configuration.",
        },
        502,
      );
    }

    const { data: updatedBooking, error: updateError } = await supabaseAdmin
      .from("visit_bookings")
      .update({
        status: "Approved",
        updated_at: new Date().toISOString(),
      })
      .eq("id", booking.id)
      .eq("status", "Pending")
      .select()
      .maybeSingle();

    if (updateError || !updatedBooking) {
      console.error("Email sent, but booking status update failed:", updateError);
      return jsonResponse(
        {
          error:
            "The email was sent, but the booking status could not be updated. Refresh the booking list before trying again.",
          emailSent: true,
        },
        500,
      );
    }

    return jsonResponse({
      success: true,
      emailSent: true,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("send-booking-approval error:", error);
    return jsonResponse(
      { error: "An unexpected error occurred while processing the approval." },
      500,
    );
  }
});
