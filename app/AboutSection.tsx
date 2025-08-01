import React from "react";

export default function AboutSection() {
  return (
    <section className="py-16 px-4 flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
      <div className="w-full md:w-1/2 flex justify-center">
        <img src="/about.png" alt="About Viberr" className="w-full max-w-md object-contain" />
      </div>
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <span className="text-sm text-[#7c3aed] font-semibold">About Viberr</span>
        <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight">
          We&apos;re building the future of content monetization
        </h2>
        <p className="text-gray-700 text-base md:text-lg font-normal leading-relaxed">
          Viberr is more than just another social platform. We&apos;re creating an ecosystem where content creators, brands, and viewers all benefit from authentic engagement. Our mission is to democratize content monetization and make every interaction meaningful.
        </p>
      </div>
    </section>
  );
} 