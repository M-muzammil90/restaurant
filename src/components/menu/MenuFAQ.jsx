// src/components/menu/MenuFAQ.jsx
import { useState } from "react";
import Container from "../common/Container";
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from "lucide-react";

/* ============================================================
   FAQ DATA
============================================================ */

const FAQS = [
  {
    id: "faq-1",
    q: "How long does food delivery take?",
    a: "Standard delivery time is between 30 to 45 minutes depending on your location and order volume. Peak hours might take slightly longer.",
  },
  {
    id: "faq-2",
    q: "Can I customize my food order?",
    a: "Yes! When adding items to your cart, you can leave specific cooking or spice instructions in the special request box.",
  },
  {
    id: "faq-3",
    q: "What payment methods are supported?",
    a: "We accept Cash on Delivery (COD), Online Credit/Debit Cards, and JazzCash/EasyPaisa mobile wallets.",
  },
  {
    id: "faq-4",
    q: "Is there a minimum order requirement?",
    a: "No, there is no minimum order amount! However, delivery charges may vary based on your location and total cart value.",
  },
];

/* ============================================================
   MAIN COMPONENT
============================================================ */

const MenuFAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="relative overflow-hidden border-t border-[#f2e7e3] bg-[#fffaf7] py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          {/* ========================================================
              HEADER SECTION
          ======================================================== */}
          <div className="mb-8 text-center sm:mb-10">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#f5dcd8] bg-white px-3.5 py-1 text-[#ed1c24] shadow-xs">
              <HelpCircle size={13} className="animate-pulse" />
              <span className="font-poppins text-[10px] font-black uppercase tracking-wider">
                Got Questions?
              </span>
            </div>

            <h2 className="font-poppins text-2xl font-extrabold text-[#171717] sm:text-3xl">
              Frequently Asked <span className="text-[#ed1c24]">Questions</span>
            </h2>

            <p className="mt-1.5 font-poppins text-xs font-medium text-gray-500">
              Everything you need to know about our service and delivery process.
            </p>
          </div>

          {/* ========================================================
              ACCORDION LIST
          ======================================================== */}
          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;

              return (
                <div
                  key={faq.id || idx}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#ed1c24] bg-white shadow-md shadow-[#ed1c24]/5"
                      : "border-[#eaddd7] bg-white/80 hover:border-[#ed1c24]/40 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left sm:px-5"
                  >
                    <span
                      className={`font-poppins text-xs font-extrabold sm:text-sm transition-colors ${
                        isOpen ? "text-[#ed1c24]" : "text-[#171717]"
                      }`}
                    >
                      {faq.q}
                    </span>

                    {/* Chevron Icon - Full Red Background */}
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ed1c24] text-white transition-all duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <ChevronDown size={16} strokeWidth={2.5} />
                    </span>
                  </button>

                  {/* Accordion Content */}
                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="border-t border-[#f7eae6] px-4 pb-4 pt-3 sm:px-5"
                    >
                      <p className="font-poppins text-xs leading-relaxed text-gray-600">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ========================================================
              SUPPORT FOOTER CTA
          ======================================================== */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#eadfda] bg-white p-4 shadow-sm sm:flex-row sm:px-6">
            <div className="flex items-center gap-3 text-center sm:text-left">
              {/* Support Icon Box - Full Red Background */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ed1c24] text-white shadow-sm">
                <MessageCircle size={20} />
              </div>
              <div>
                <h4 className="font-poppins text-xs font-bold text-[#171717]">
                  Still have questions?
                </h4>
                <p className="font-poppins text-[11px] text-gray-500">
                  Can't find the answer you're looking for? Reach out to us.
                </p>
              </div>
            </div>

            <a
              href="tel:+923138318499"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2 font-poppins text-xs font-bold text-white transition-all hover:bg-[#ed1c24] active:scale-95"
            >
              <Sparkles size={13} className="text-yellow-400" />
              Contact Support
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default MenuFAQ;