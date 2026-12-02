const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-10";

const partnerLogos = [
  {
    name: "Kwara State Ministry of Communications",
    image: "/Kwara-State-Government-logo.jpg",
    type: "image",
  },
  {
    name: "June Creative Art Advisory",
    image: "/JCAA_Black.png",
    type: "image",
  },
  {
    name: "Kuti Heritage Museum",
    image: "/Kuti-Heritage-Logo.png",
    type: "image",
  },
  {
    name: "Craneburg",
    image: "/craneburg-Logo-CMYK.png",
    type: "image",
  },
  {
    name: "Felabration",
    image: "/FB-Logo.png",
    type: "image",
  },
  {
    name: "Kalakuta Museum",
    image: "/KM-Logo.png",
    type: "image",
  },
  {
    name: "Ilorin Innovation Hub",
    image: "/ilorin-innovation-hub.png",
    type: "image",
  },
];

export default function PartnersSection() {
  return (
    <section className="border-t border-neutral-400/60 bg-neutral-200 py-12 sm:py-16">
      <div className={container}>
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
          <h3 className="font-serif text-3xl text-neutral-900 sm:text-4xl">
            Partners & Collaborators
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-3">
          {partnerLogos.map((partner) => (
            <div
              key={partner.name}
              className="flex min-h-[125px] min-w-0 flex-col items-center justify-center gap-3 border border-neutral-300 bg-white p-4 transition-all duration-300 hover:border-neutral-500 hover:shadow-sm sm:min-h-[155px] sm:gap-4 lg:p-4"
            >
              {partner.type === "image" ? (
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  className="h-14 w-full object-contain sm:h-20"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <object
                  data={partner.image}
                  type="application/pdf"
                  aria-label={`${partner.name} logo`}
                  className="h-14 w-full sm:h-20"
                >
                  <span className="flex h-full items-center justify-center font-serif text-lg font-semibold text-neutral-800">
                    CRANEBURG
                  </span>
                </object>
              )}

              <p className="text-center text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-600 sm:text-[10px] sm:tracking-[0.1em]">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}