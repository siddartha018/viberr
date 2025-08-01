import React from "react";

export default function MissionSection() {
  return (
    <section className="py-16 px-4 flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <span className="text-sm text-[#7c3aed] font-semibold">Our Mission</span>
        <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight">
          Democratizing content monetization for everyone
        </h2>
        <p className="text-gray-700 text-base md:text-lg font-normal leading-relaxed">
          We believe that everyone should benefit from the content economy. Whether you&apos;re a viewer, creator, or brand, Viberr creates a fair ecosystem where authentic engagement is rewarded and real connections flourish.
        </p>
      </div>
      <div className="w-full md:w-1/2 flex justify-center">
        <img src="/about.png" alt="Mission" className="w-full max-w-md object-contain" />
      </div>
    </section>
  );
} 