import React from "react";

const roles = [
  {
    title: "Viewer",
    description: "Watch reels, earn rewards, and support creators you love.",
    icon: "👀",
  },
  {
    title: "Brand Promoter",
    description: "Promote your brand with real reach and authentic engagement.",
    icon: "📢",
  },
  {
    title: "Content Creator",
    description: "Create content, grow your audience, and monetize your passion.",
    icon: "🎬",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-10 px-4 flex flex-col items-center justify-center max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-1">How Viberr Works</h2>
      <p className="text-gray-600 text-center max-w-2xl mb-4 font-normal">
        One platform. Three roles. Endless ways to engage, grow, and get rewarded.
      </p>
      <div className="flex justify-center mb-6 mt-2">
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
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col items-center text-center"
          >
            <div className="text-4xl mb-4">{role.icon}</div>
            <h3 className="text-xl font-semibold text-black mb-2">{role.title}</h3>
            <p className="text-gray-600 font-normal">{role.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
} 