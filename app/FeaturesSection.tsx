import React from "react";

const features = [
  {
    icon: "💸",
    title: "Earn and withdraw easily with in-app wallet integration.",
    bg: "bg-[#f8e3e3]",
  },
  {
    icon: "🤖",
    title: "No Bots, Only Real Engagement—no spam or fake likes.",
    bg: "bg-[#e3f1fa]",
  },
  {
    icon: "📈",
    title: "Grow based on impact, not followers or vanity metrics.",
    bg: "bg-[#f8e3e3]",
  },
  {
    icon: "📊",
    title: "Track performance, engagement, and earnings instantly.",
    bg: "bg-[#fff3d9]",
  },
  {
    icon: "👏",
    title: "A single clap supports creators financially.",
    bg: "bg-[#f8e3e3]",
  },
  {
    icon: "🛠️",
    title: "Unified All-in-One Platform Everything you need to watch, create, and promote in one app.",
    bg: "bg-[#fff3d9]",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-10 md:py-16 px-2 md:px-4 flex flex-col items-center justify-center max-w-6xl mx-auto">
      {/* Mobile layout */}
      <div className="block md:hidden w-full">
        <div className="flex flex-col items-center w-full">
          <span className="px-6 py-2 rounded-full bg-[#C7B6FF] text-white text-base font-semibold mb-2 mt-2 shadow-sm">Key Features</span>
          <div className="w-32 h-32 mx-auto mb-2 relative z-10">
            <img src="/fback.png" alt="Feature center" className="object-contain w-full h-full" />
          </div>
          <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow p-4 flex flex-col gap-3">
            <h2 className="text-lg font-bold text-black text-left mb-2 mt-1">Power Up your Content with Viberr</h2>
            {features.map((feature, i) => (
              <div key={i} className={`flex items-start gap-3 rounded-xl p-3 ${feature.bg}`} style={{ minHeight: '48px' }}>
                <span className="text-lg flex-shrink-0 mt-0.5">{feature.icon}</span>
                <span className="text-xs font-normal text-gray-800 leading-snug">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Desktop layout (unchanged) */}
      <div className="hidden md:block w-full">
        <div className="mb-4 flex justify-center">
          <span className="px-4 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-semibold text-center">Key Features</span>
        </div>
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-3">Power Up your Content with Viberr</h2>
          <p className="text-gray-600 max-w-2xl mb-12 font-normal">
            Viberr offers features built for real growth and real rewards. From verified views to instant payouts — everything just works.
          </p>
        </div>
        <div className="relative flex items-center justify-center w-full max-w-5xl mx-auto min-h-[420px] md:min-h-[500px]">
          {/* Feature cards */}
          {["📈","💸","📊","🤖","👏","🛠️"].map((icon, i) => (
            <div
              key={i}
              className={`absolute w-56 md:w-64 p-3 md:p-4 rounded-2xl shadow flex items-center gap-3 ${features[i].bg} ${[
                "left-0 top-4 md:left-2 md:top-8",
                "right-0 top-4 md:right-2 md:top-8",
                "left-0 top-1/2 -translate-y-1/2 md:left-[-40px] md:top-1/2 md:-translate-y-1/2",
                "right-0 top-1/2 -translate-y-1/2 md:right-[-40px] md:top-1/2 md:-translate-y-1/2",
                "left-8 bottom-4 md:left-12 md:bottom-8",
                "right-8 bottom-4 md:right-12 md:bottom-8",
              ][i]}`}
              style={{ zIndex: 2 }}
            >
              <span className="text-xl md:text-2xl flex-shrink-0">{icon}</span>
              <span className="text-xs md:text-sm font-normal text-gray-800 leading-snug">{features[i].title}</span>
            </div>
          ))}
          {/* Center image */}
          <div className="relative z-10 flex items-center justify-center w-56 h-56 md:w-80 md:h-80 mx-auto bg-transparent">
            <img
              src="/fback.png"
              alt="Feature center"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
} 