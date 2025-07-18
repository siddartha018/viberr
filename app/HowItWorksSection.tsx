import React from "react";

const roles = [
  {
    title: "Viewer",
    subtitle: "Watch, Like, Earn – It's That Simple",
    description:
      "Watch content you love and get rewarded for every like, every clap, and boost that pops up back-to-back — just real earnings, instantly.",
    bg: "bg-[#fff6e5]",
    iconBg: "bg-[#ffe6b3]",
  },
  {
    title: "Brand Promoter",
    subtitle: "Promote Smarter – Reach Real People",
    description:
      "Boost your message with highly verified engagement. Set your budget and reach real, opted-in audiences. Track performance and ROI in real-time.",
    bg: "bg-[#eaf3fb]",
    iconBg: "bg-[#cfe2fa]",
  },
  {
    title: "Content Creator",
    subtitle: "Create Content – Grow – Get Paid",
    description:
      "Watch content you love and get rewarded for every like, every clap, and boost that pops up back-to-back — just real earnings, instantly.",
    bg: "bg-[#fbeaf6]",
    iconBg: "bg-[#f7cfe7]",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-6 px-4 flex flex-col items-center justify-center max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold text-black text-center mb-1">How Viberr Works</h2>
      <p className="text-gray-600 text-center max-w-2xl -mb-15">
        One platform. Three roles. Endless ways to engage, grow, and get rewarded.
      </p>
      <div className="flex justify-center -mb-10 ">
        <img
          src="/how.png"  
          alt="How Viberr Works"
          className="w-80 h-80 md:w-[34rem] md:h-[34rem] lg:w-[38rem] lg:h-[38rem] object-contain mx-auto"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {roles.map((role, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 flex flex-col items-center text-center shadow ${role.bg}`}
          >
            <div className={`w-10 h-10 flex items-center justify-center rounded-full mb-4 ${role.iconBg}`}>
              <span className="text-xl text-[#7c3aed]">✔️</span>
            </div>
            <h3 className="font-bold text-lg mb-1">{role.title}</h3>
            <div className="font-semibold text-[#7c3aed] mb-2 text-sm">{role.subtitle}</div>
            <p className="text-gray-700 text-sm">{role.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
} 