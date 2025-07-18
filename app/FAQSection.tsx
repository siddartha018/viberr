"use client"
import React, { useState } from "react";

const faqs = [
  {
    q: "What is Viberr?",
    a: "Viberr is a platform that rewards real engagement and authentic connections."
  },
  {
    q: "How do viewers earn on Viberr?",
    a: "Viewers earn by watching, liking, and supporting their favorite creators."
  },
  {
    q: "How does Viberr help promoters?",
    a: "Promoters can reach real people and track campaign performance with transparency."
  },
  {
    q: "How can creators earn on Viberr?",
    a: "Creators earn for every real view, like, and engagement on their content."
  },
  {
    q: "Can I switch between roles?",
    a: "Yes, you can switch between Viewer, Brand Promoter, and Content Creator anytime."
  },
  {
    q: "When will Viberr launch?",
    a: "Viberr is launching soon! Stay tuned for updates on our website and socials."
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="max-w-2xl mx-auto py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-extrabold text-black text-center mb-2">Frequently asked questions</h2>
      <p className="text-gray-600 text-center mb-8">Everything you need to know about the Viberr.</p>
      <div className="divide-y divide-gray-200 mb-12">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              className="w-full flex items-center justify-between py-5 text-left focus:outline-none"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-medium text-base text-black">{faq.q}</span>
              <span className={`ml-4 transition-transform ${open === i ? 'rotate-180' : ''}`}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#7c3aed]"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40 py-2' : 'max-h-0 py-0'}`}> 
              <p className="text-gray-700 text-sm px-2">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Bottom card */}
      <div className="bg-gray-50 rounded-2xl py-8 px-4 flex flex-col items-center shadow-sm">
        <div className="flex -space-x-2 mb-2">
          <img src="/av1.png" alt="avatar1" className="w-8 h-8 rounded-full border-2 border-white" />
          <img src="/av2.png" alt="avatar2" className="w-8 h-8 rounded-full border-2 border-white" />
          <img src="/av3.png" alt="avatar3" className="w-8 h-8 rounded-full border-2 border-white" />
        </div>
        <div className="font-semibold text-black text-center mb-1">Still have questions?</div>
        <div className="text-gray-600 text-sm text-center mb-4">Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.</div>
        <button className="bg-[#7c3aed] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#5b21b6] transition">Get in touch</button>
      </div>
    </section>
  );
} 