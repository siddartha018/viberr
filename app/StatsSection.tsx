"use client"
import React, { useRef, useEffect, useState } from "react";

export default function StatsSection() {
  const leftRef = useRef<HTMLDivElement>(null);
  const [leftHeight, setLeftHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== 'undefined' && leftRef.current) {
      const handleResize = () => {
        setLeftHeight(leftRef.current?.offsetHeight);
      };
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-8 py-8 md:py-16 px-2 md:px-0 max-w-6xl mx-auto">
      {/* Left: Text and Stats */}
      <div ref={leftRef} className="w-full md:w-3/5 flex flex-col items-center md:items-start text-center md:text-left">
        <span className="text-xs md:text-sm text-[#7c3aed] font-semibold mb-1 md:mb-2 mt-2 md:mt-0">Activity That Adds Up</span>
        <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-black mb-2 md:mb-4 leading-tight">
          Grow Together – Earn Together<span className="text-[#7c3aed]">.</span>
        </h2>
        <p className="text-gray-700 mb-4 md:mb-8 max-w-xl text-sm md:text-base font-normal">
          We&apos;ve built Viberr to be more than just a content app — it&apos;s where real actions lead to real impact for everyone involved.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-x-4 gap-y-4 md:gap-8 w-full max-w-xs md:max-w-none mb-4 md:mb-0">
          <div>
            <div className="text-xl md:text-3xl lg:text-4xl font-bold text-[#7c3aed] mb-1">120+</div>
            <div className="font-semibold text-black mb-1 text-xs md:text-base">Brand Partners</div>
            <div className="text-gray-500 text-xs md:text-sm font-normal">Trusted by visionaries from top brands to indie startups.</div>
          </div>
          <div>
            <div className="text-xl md:text-3xl lg:text-4xl font-bold text-[#7c3aed] mb-1">100%</div>
            <div className="font-semibold text-black mb-1 text-xs md:text-base">Verified Users</div>
            <div className="text-gray-500 text-xs md:text-sm font-normal">Zero bots. Just people who vibe and engage with value.</div>
          </div>
          <div>
            <div className="text-xl md:text-3xl lg:text-4xl font-bold text-[#7c3aed] mb-1">12.5k</div>
            <div className="font-semibold text-black mb-1 text-xs md:text-base">Joined the Waitlist</div>
            <div className="text-gray-500 text-xs md:text-sm font-normal">Thousands have already joined to be the first to experience Viberr</div>
          </div>
          <div>
            <div className="text-xl md:text-3xl lg:text-4xl font-bold text-[#7c3aed] mb-1">5k+</div>
            <div className="font-semibold text-black mb-1 text-xs md:text-base">5-Star Review</div>
            <div className="text-gray-500 text-xs md:text-sm font-normal">We&apos;re proud of our 5-star rating with over 5k reviews.</div>
          </div>
        </div>
      </div>
      {/* Right: Image */}
      <div className="w-full md:w-2/5 flex justify-center items-center mb-0">
        <div
          className="relative w-full max-w-xs md:max-w-none overflow-hidden rounded-b-3xl md:rounded-2xl mx-auto flex justify-center items-center"
          style={leftHeight ? { height: leftHeight, width: leftHeight } : { height: 'auto' }}
        >
          <img
            src="/activity.jpg"
            alt="Team meeting"
            className="w-full h-full object-cover"
            style={{ minHeight: 160, minWidth: 160 }}
          />
        </div>
      </div>
    </section>
  );
} 