import React from "react";

export default function AboutSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-8 py-16 px-4 md:px-0 max-w-6xl mx-auto">
      {/* Left: Image */}
      <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center">
        <img
          src="/about.png"
          alt="Woman using phone and drinking coffee"
          className="rounded-2xl object-cover w-full max-w-md h-72 md:h-96 shadow-lg"
        />
      </div>
      {/* Right: Text */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        <span className="text-sm text-[#7c3aed] font-medium mb-2">About Viberr</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-4 leading-tight">
          Scroll Less , Vibe More ,<br />Welcome to the Viberr.
        </h2>
        <p className="text-gray-700 mb-8 border-b pb-6 w-full">
          We&apos;re not trying to be the next big thing — we&apos;re building the right thing. Viberr reimagines what a social platform should be: entertaining, inclusive, and real. No filters, no fakes, just a better way to connect and express.
        </p>
        <a
          href="#join"
          className="bg-[#5F259F] text-white px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-[#5b21b6] transition"
        >
          Join Now
        </a>
      </div>
    </section>
  );
} 