"use client"
import React, { useState } from "react";

const faqs = [
  {
    question: "How does Viberr work?",
    answer: "Viberr is a content platform where viewers earn rewards for watching and engaging with content, creators monetize their passion, and brands reach real audiences through authentic promotion.",
  },
  {
    question: "Is Viberr free to use?",
    answer: "Yes! Viberr is completely free for viewers and creators. Brands pay for promotion features, but all basic functionality is free.",
  },
  {
    question: "How do I earn money on Viberr?",
    answer: "As a viewer, you earn by watching content, liking posts, and engaging authentically. As a creator, you earn through viewer engagement and brand partnerships.",
  },
  {
    question: "Is my data safe on Viberr?",
    answer: "Absolutely. We prioritize user privacy and data security. Your personal information is protected and never shared without consent.",
  },
  {
    question: "Can I promote my business on Viberr?",
    answer: "Yes! Viberr offers powerful promotion tools for brands to reach real, engaged audiences with transparent analytics and ROI tracking.",
  },
  {
    question: "How do I get started?",
    answer: "Simply join our waitlist, and we&apos;ll notify you when Viberr launches. It&apos;s that easy to start your journey with us!",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 px-4 flex flex-col items-center justify-center max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-600 max-w-2xl mx-auto font-normal">
          Got questions? We&apos;ve got answers. Everything you need to know about Viberr.
        </p>
      </div>
      <div className="w-full space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <button
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="font-semibold text-gray-900">{faq.question}</span>
              <span className="text-gray-500 text-xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4">
                <p className="text-gray-600 font-normal">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
} 