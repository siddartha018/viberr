import React from "react";

export default function WaitlistBanner() {
  return (
    <section
      className="w-full h-auto md:h-[170px] flex flex-col md:flex-row items-center justify-between px-4 md:px-24 py-6 md:py-0 gap-4 md:gap-0 text-center md:text-left"
      style={{
        background: "url('/wback.png') center/cover no-repeat",
      }}
    >
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
        <span className="text-3xl">👋</span>
        <span className="text-xl md:text-3xl font-extrabold text-black">Ready to be a part of Viberr ?</span>
      </div>
      <a
        href="#waitlist"
        className="bg-[#6c2eb7] hover:bg-[#4b1c7a] text-white font-semibold px-6 md:px-8 py-2 md:py-3 rounded-full text-base shadow transition mt-2 md:mt-0"
      >
        Join the Waitlist
      </a>
    </section>
  );
} 