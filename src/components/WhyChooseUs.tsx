import { features } from "@/data/WhyChooseUs";

const WhyChooseUs = () => {
  return (
    <section className="bg-[#F6F8FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto px-3 sm:px-6 lg:px-15">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0A0F1C] sm:text-4xl lg:text-[42px]">
            Why <span className="text-[#0174B7]">TRIPS</span> is Your
            <br />
            Perfect Road Trip Partner
          </h2>
        </div>

        {/* 2x2 Cards Grid with Subtle Dashed Connecting Lines */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Horizontal Dashed Connector Lines (Desktop Only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[24%] left-1/2 hidden w-24 -translate-x-1/2 border-t border-dashed border-slate-300 md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[24%] left-1/2 hidden w-24 -translate-x-1/2 border-t border-dashed border-slate-300 md:block"
          />

          {/* Vertical Dashed Connector Lines (Desktop Only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[23%] hidden h-16 -translate-y-1/2 border-l border-dashed border-slate-300 md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[23%] hidden h-16 -translate-y-1/2 border-l border-dashed border-slate-300 md:block"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-24 md:gap-y-16">
            {features.map((item) => (
              <div
                key={item.id}
                className="group flex cursor-pointer items-start gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0174B7] hover:bg-[#0174B7] hover:shadow-[0_18px_36px_rgba(1,116,183,0.28)] sm:p-8"
              >
                {/* Left Icon Box */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0174B7] transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/20 group-hover:text-white">
                  {item.icon}
                </div>

                {/* Right Text Content */}
                <div>
                  <h3 className="text-lg font-bold text-[#0A0F1C] transition-colors duration-300 group-hover:text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500 transition-colors duration-300 group-hover:text-white/90">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
