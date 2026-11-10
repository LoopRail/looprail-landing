"use client";
import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "../motion/Reveal";
import { easeOut } from "../motion/easings";

const faqs = [
  {
    question: "How does Looprail work?",
    answer:
      "Looprail uses stablecoin technology to send money across borders instantly. Fund your wallet using a debit or credit card, google pay, apple pay or transfer from your bank account, enter the amount to send, and your recipient receives Nigerian Naira or stablecoins within minutes.",
  },
  {
    question: "Do I need a crypto wallet?",
    answer:
      "Looprail uses stablecoins like USDC and USDT to enable instant, transparent transfers across borders. You can send money directly to friends, family, or merchants in Africa without traditional banking delays.",
  },
  {
    question: "How long do transfer take?",
    answer: "Transfers are typically instant and completed within minutes.",
  },
  {
    question: "Is Looprail licensed and compliant?",
    answer:
      "Yes, Looprail is fully licensed and compliant with all relevant financial regulations to ensure secure and legal operations.",
  },
  {
    question: "Which bank can I connect with?",
    answer:
      "Looprail allows you to fund your wallet using various methods, including debit/credit cards, Google Pay, Apple Pay, and direct bank transfers. We support connections with most major banks.",
  },
];

function Answer({ open, children }: { open: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setHeight(el.scrollHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children]);

  return (
    <motion.div
      initial={false}
      animate={{ height: open ? height : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.2, ease: easeOut }}
      style={{ overflow: "hidden" }}
    >
      <div ref={ref}>{children}</div>
    </motion.div>
  );
}

const Faq = () => {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-16 px-4 lg:px-0">
      <Reveal>
        <h1 className="font-dm-sans font-bold leading-10 lg:leading-16 text-[36px] lg:text-[56px] mt-8 text-center">
          Questions? We’ve got you covered.
        </h1>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="font-fustat text-[16px] lg:text-[23px] text-center mt-2 mb-16">
          Everything you need to know about banking with Looprail
        </p>
      </Reveal>
      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <Reveal key={faq.question} delay={index * 0.05}>
              <div className="bg-[#F5F5F5] rounded-xl overflow-hidden">
                <button
                  className="flex justify-between items-center w-full p-4 lg:p-6 text-left font-dm-sans font-bold text-[16px] lg:text-[20px] focus:outline-none"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={open}
                >
                  <span>{faq.question}</span>
                  <motion.svg
                    animate={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
                    transition={{ duration: reduce ? 0 : 0.2, ease: easeOut }}
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                </button>

                <Answer open={open}>
                  <div className="px-6 pb-6 text-[14px] lg:text-[16px] font-fustat text-gray-600">
                    {faq.answer}
                  </div>
                </Answer>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};

export default Faq;
