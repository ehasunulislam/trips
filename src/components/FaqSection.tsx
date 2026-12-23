"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { faqList } from "@/data/faq.data";

const FaqSection = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      {/* Same left-right alignment as Navbar & Footer: px-3 sm:px-6 lg:px-15 */}
      <div className="mx-auto px-3 sm:px-6 lg:px-15">
        {/* Heading */}
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0A0F1C] sm:text-4xl lg:text-[42px]">
          Frequently Asked Questions (FAQ)
        </h2>

        {/* FAQ Accordion List */}
        <div className="mx-auto mt-12 max-w-4xl divide-y divide-slate-200/80">
          {faqList.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`collapse rounded-none transition-all duration-300 ${
                  isOpen ? "collapse-open py-4" : "collapse-close py-3"
                }`}
              >
                {/* Accordion Header (Clickable) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleFaq(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFaq(item.id);
                    }
                  }}
                  className="collapse-title flex cursor-pointer items-center justify-between gap-4 px-2 py-3 sm:px-4"
                >
                  {/* Left: Number Circle + Question */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0174B7] text-sm font-bold text-white shadow-xs sm:h-11 sm:w-11">
                      {item.number}
                    </span>
                    <h3 className="text-base font-bold text-[#0A0F1C] sm:text-lg lg:text-xl">
                      {item.question}
                    </h3>
                  </div>

                  {/* Right: Pill-Shaped Arrow Button (Lucide React) */}
                  <span
                    className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "h-12 w-8 border-[#0174B7] bg-[#0174B7]/10 text-[#0174B7]"
                        : "h-8 w-12 border-slate-300 bg-white text-slate-600 hover:border-[#0174B7] hover:text-[#0174B7]"
                    }`}
                  >
                    {isOpen ? (
                      <ArrowDown className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </span>
                </div>

                {/* Accordion Answer Body */}
                <div className="collapse-content px-2 sm:px-4">
                  <p className="pl-14 pr-10 text-sm leading-relaxed text-slate-600 sm:pl-17 sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
