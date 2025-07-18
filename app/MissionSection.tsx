import React from "react";

const features = [
  {
    title: "Real people, not bots",
    desc: "Every engagement comes from verified real users, ensuring authentic interactions.",
    bg: "bg-[#fff6e5]",
  },
  {
    title: "Fair earnings for attention",
    desc: "Get rewarded for your time and attention with transparent, fair compensation.",
    bg: "bg-[#eaf3fb]",
  },
  {
    title: "Trusted brand promotion",
    desc: "Brands can trust their promotions reach real audiences with genuine interest.",
    bg: "bg-[#fbeaf6]",
  },
];

export default function MissionSection() {
  return (
    <section className="max-w-5xl mx-auto py-12 px-4">
      <h2 className="text-2xl md:text-3xl font-extrabold text-black text-center mb-2">Viberr isn&apos;t just an app.<br className="hidden md:block" />It&apos;s a movement to fix social media.</h2>
      <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
        We&apos;re building a platform where every like matters, every view counts, and every creator gets fairly compensated for their attention and engagement.
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch">
        {features.map((f, i) => (
          <div key={i} className={`flex-1 rounded-xl p-6 ${f.bg} flex flex-col items-center text-center min-w-[220px]`}>
            <span className="mb-3">
              <svg width="36" height="36" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="16" /><polyline points="12 19 17 24 25 14" /></svg>
            </span>
            <div className="font-bold text-lg mb-2 text-black">{f.title}</div>
            <div className="text-gray-700 text-sm">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
} 