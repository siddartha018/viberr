"use client";
import React, { useState } from "react";

const emojis = [
  { emoji: "💙", style: "left-16 top-40" },
  { emoji: "🤑", style: "left-1/2 -translate-x-1/2 top-16" },
  { emoji: "✨", style: "right-1/4 top-28" },
  { emoji: "❤️", style: "right-16 top-40" },
  { emoji: "👏", style: "left-24 bottom-56" },
  { emoji: "💬", style: "right-24 top-1/2" },
  { emoji: "🎯", style: "left-1/4 bottom-32" },
  { emoji: "💸", style: "right-40 bottom-32" },
  { emoji: "📣", style: "left-1/2 -translate-x-1/2 bottom-16" },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className={`relative min-h-screen flex flex-col overflow-hidden${menuOpen ? ' h-screen' : ''}`}> 
      {/* Background image overlay */}
      <div className={`absolute inset-0 z-0 bg-[url('/hback.png')] bg-cover bg-center opacity-80 mix-blend-multiply${menuOpen ? ' pointer-events-none' : ''}`} />
      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4 md:py-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-[#7c3aed] flex items-center">
            <img src="/logo.png" alt="Viberr Logo" className="w-20 h-10 mr-2" />
          </span>
        </div>
        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-black font-medium text-sm">
          <li><a href="#about" className="hover:text-[#7c3aed]">About</a></li>
          <li><a href="#features" className="hover:text-[#7c3aed]">Features</a></li>
          <li><a href="#faqs" className="hover:text-[#7c3aed]">FAQs</a></li>
          <li><a href="#contact" className="hover:text-[#7c3aed]">Contact</a></li>
        </ul>
        {/* Desktop Join Button */}
        <a
          href="#join"
          className="hidden md:inline-block text-white px-6 py-2 rounded-full font-semibold shadow transition"
          style={{ backgroundColor: "#5F259F" }}
        >
          Join
        </a>
        {/* Mobile: Join + Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#join"
            className="text-white px-6 py-2 rounded-full font-semibold shadow transition"
            style={{ backgroundColor: "#5F259F" }}
          >
            Join
          </a>
          <button
            className="ml-2 p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
            aria-label="Open menu"
            onClick={() => setMenuOpen(v => !v)}
          >
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-black">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
      {/* Emojis floating */}
      {!menuOpen && emojis.map((e, i) => (
        <span
          key={i}
          className={`absolute text-2xl md:text-3xl lg:text-4xl select-none pointer-events-none z-10 ${e.style}`}
          aria-hidden="true"
        >
          {e.emoji}
        </span>
      ))}
      {/* Hero Content */}
      <div className={`relative z-10 flex flex-1 flex-col items-center justify-center text-center px-4${menuOpen ? ' pointer-events-none select-none' : ''}`} style={menuOpen ? { position: 'absolute', width: '100%', height: '100%' } : {}}>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-black leading-tight mb-4 flex flex-col gap-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>
          <span>
            <span role="img" aria-label="wave" className="inline-block align-middle mr-2">👏</span>
            Get Paid to Like.
          </span>
          <span>Promote with Real Reach.</span>
          <span>Create & Earn.</span>
        </h1>
        <p className="text-gray-700 max-w-xl mx-auto mb-8 text-base md:text-lg">
          Join Viberr - Where real engagement meets real rewards. No bots, no fake likes, just authentic connections that pay.
        </p>
        <a
          href="#join"
          className="text-white px-8 py-3 rounded-full font-semibold text-lg shadow transition"
          style={{ backgroundColor: "#5F259F" }}
        >
          Join Now
        </a>
      </div>
      {/* Mobile Nav Drawer - overlays everything */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#7c3aed] w-full h-full transition-all duration-300" style={{ position: 'relative' }}>
          <button
            className="absolute top-6 right-6 p-2 rounded focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            style={{ zIndex: 60 }}
          >
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="white">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex flex-col items-center gap-4 mt-12">
            <a href="#about" className="py-2 px-2 text-white font-medium rounded flex items-center gap-2 text-lg" onClick={() => setMenuOpen(false)}><span role="img" aria-label="emoji">🥲</span>About</a>
            <a href="#features" className="py-2 px-2 text-white font-medium rounded flex items-center gap-2 text-lg" onClick={() => setMenuOpen(false)}><span role="img" aria-label="emoji">✨</span>Features</a>
            <a href="#faqs" className="py-2 px-2 text-white font-medium rounded flex items-center gap-2 text-lg" onClick={() => setMenuOpen(false)}><span role="img" aria-label="emoji">💖</span>FAQs</a>
            <a href="#contact" className="py-2 px-2 text-white font-medium rounded flex items-center gap-2 text-lg" onClick={() => setMenuOpen(false)}>Contact</a>
            <a
              href="#join"
              className="mt-6 bg-white px-8 py-3 rounded-full font-bold shadow hover:bg-gray-100 transition text-lg"
              style={{ color: "#5F259F" }}
              onClick={() => setMenuOpen(false)}
            >
              Join
            </a>
          </div>
        </div>
      )}
    </div>
  );
} 