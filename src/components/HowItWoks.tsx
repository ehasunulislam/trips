import { steps } from "@/data/HowItWorks.data";

const HowItWorks = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto px-3 sm:px-6 lg:px-15">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase sm:text-sm">
            HOW IT WORKS
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0A0F1C] sm:text-4xl lg:text-[42px]">
            Rent a Ride in 3 Easy Steps
          </h2>
        </div>

        <div className="relative mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 left-[23%] hidden w-[21%] border-t-2 border-dashed border-slate-300 md:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-[23%] hidden w-[21%] border-t-2 border-dashed border-slate-300 md:block"
          />

          {steps.map((step) => (
            <div
              key={step.id}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative flex h-22 w-22 cursor-pointer items-center justify-center rounded-2xl border border-slate-100 bg-white text-[#5B9BD5] shadow-[0_12px_32px_rgba(15,23,42,0.07)] transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-105 group-hover:border-[#0174B7] group-hover:bg-[#0174B7] group-hover:text-white group-hover:shadow-[0_18px_36px_rgba(1,116,183,0.3)]">
                {step.icon}
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#0A0F1C] transition-colors duration-300 group-hover:text-[#0174B7] sm:text-xl">
                {step.title}
              </h3>

              <p className="mt-2 max-w-57.5 text-sm leading-relaxed text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
