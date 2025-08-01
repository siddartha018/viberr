import React from "react";

export default function AboutSection() {
  return (
    <section className="py-16 px-4 flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img 
          src="/aboutus.jpg" 
          alt="About Viberr" 
          className="w-full max-w-md object-cover rounded-l-3xl" 
        />
      </div>
      {/* Right: Text Content */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 bg-white p-8 rounded-r-3xl">
        <span className="text-sm text-[#7c3aed] font-semibold">About Viberr</span>
        <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight">
          Scroll Less, Vibe More,<br />Welcome to the Viberr.
        </h2>
        <p className="text-gray-700 text-base md:text-lg font-normal leading-relaxed">
          We&apos;re not trying to be the next big thing — we&apos;re building the right thing. Viberr reimagines what a social platform should be: entertaining, inclusive, and real. No filters, no fakes, just a better way to connect and express.
        </p>
        <a
          href="#joinviberr"
          className="bg-[#7c3aed] text-white px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-[#5b21b6] transition inline-block text-center w-fit"
        >
          Join Now
        </a>
      </div>
    </section>
  );
} 