import React from "react";

const socialLinks = [
  { href: "#", label: "WhatsApp", icon: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#7c3aed" d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.13-1.33A9.96 9.96 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 18c-1.61 0-3.13-.39-4.45-1.13l-.32-.18-3.05.79.82-2.98-.21-.34A7.96 7.96 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8Zm4.32-5.25c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.12-.12.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-0.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.28-.22.22-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.2 3.59.59.2 1.05.32 1.41.41.59.15 1.13.13 1.56.08.48-.06 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>
  ) },
  { href: "#", label: "Gmail", icon: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#7c3aed" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2v.01L12 13 4 6.01V6h16ZM4 20v-9.99l7.29 6.7a1 1 0 0 0 1.42 0L20 10.01V20H4Z"/></svg>
  ) },
  { href: "#", label: "Instagram", icon: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="5" stroke="#7c3aed" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="#7c3aed" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="#7c3aed"/></svg>
  ) },
  { href: "#", label: "LinkedIn", icon: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="4" stroke="#7c3aed" strokeWidth="2"/><path stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" d="M8 11v5M8 8v.01M12 11v5m0 0v-2a2 2 0 1 1 4 0v2"/></svg>
  ) },
];

const companyLinks = ["About Us", "Features", "Our Mission", "Media kit"];
const helpLinks = ["FAQs", "Contact Support", "Terms & Conditions", "Privacy Policy"];

export default function Footer() {
  return (
    <footer className="w-full bg-white py-10 px-4 md:px-16 flex flex-col md:flex-row justify-between items-start gap-8">
      {/* Left: Logo, desc, socials */}
      <div className="flex-1 min-w-[220px] flex flex-col items-start text-left">
        <div className="flex items-center gap-2 mb-2 justify-start">
          <span className="text-2xl font-bold text-[#7c3aed] flex items-center">
            <img src="/logo.png" alt="Viberr Logo" className="w-18 h-7 mr-2" />
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 max-w-xs font-normal">
          Viberr is a content-powered economy where viewers earn, creators grow, and promoters engage authentically. No bots, no fluff — just real rewards for real people.
        </p>
        <div className="flex gap-4 justify-start mb-6 md:mb-0">
          {socialLinks.map((s, i) => (
            <a key={i} href={s.href} aria-label={s.label} className="hover:opacity-80 transition">
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      {/* Right: Links */}
      <div className="flex flex-col md:flex-row flex-1 justify-start md:justify-end gap-8 md:gap-16 min-w-[220px] items-start w-full md:w-auto">
        <div className="mb-4 md:mb-0">
          <div className="font-semibold mb-3 text-left">Company</div>
          <ul className="space-y-2 text-gray-700 text-sm">
            {companyLinks.map((l, i) => (
              <li key={i}><a href="#" className="hover:text-[#7c3aed] font-normal">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3 text-left">Help</div>
          <ul className="space-y-2 text-gray-700 text-sm">
            {helpLinks.map((l, i) => (
              <li key={i}><a href="#" className="hover:text-[#7c3aed] font-normal">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
} 