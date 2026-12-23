import { partners } from "@/data/Trusted.data";

const TrustedPartners = () => {
  return (
    <section className="border-b border-slate-100 bg-white py-10 sm:py-12">
      <div className="mx-auto px-3 sm:px-6 lg:px-15">
        <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase sm:text-sm">
          Trusted by Leading Automotive Brands &amp; 5,000+ Happy Travelers
        </p>

        <div
          className="relative mt-8 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="animate-marquee flex items-center gap-12 sm:gap-16">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="group flex shrink-0 cursor-pointer items-center gap-2.5 text-slate-400 transition duration-300 hover:text-[#0174B7]"
              >
                <span className="transition-transform duration-300 group-hover:scale-110">
                  {partner.icon}
                </span>
                <span className="text-lg font-extrabold tracking-tight sm:text-xl">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;
