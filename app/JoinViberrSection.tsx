"use client"
import React, { useState } from "react";

const roles = [
  { label: "Viewer" },
  { label: "Brand Promoter" },
  { label: "Content creator" },
];

const placeholders = [
  {
    name: "Viewer name",
    email: "Viewer email address",
    phone: "Viewer Phone no",
    insta: "Viewer insta id",
  },
  {
    name: "Brand name",
    email: "Brand email address",
    phone: "Brand Phone no",
    insta: "Brand insta id",
  },
  {
    name: "Creator name",
    email: "Creator email address",
    phone: "Creator Phone no",
    insta: "Creator insta id",
  },
];

export default function JoinViberrSection() {
  const [activeRole, setActiveRole] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    insta: "",
  });
  const [loading, setLoading] = useState(false);

  const currentPlaceholders = placeholders[activeRole];

  // Map role index to sheet name
  const sheetMap = ["sheet1", "sheet2", "sheet3"];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/google-sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sheet: sheetMap[activeRole],
          ...form,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        alert("Submitted successfully!");
        setForm({ name: "", email: "", phone: "", insta: "" });
      } else {
        alert(data.error || "Submission failed");
      }
    } catch (err) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="joinviberr" className="flex flex-col md:flex-row items-stretch justify-center max-w-5xl mx-auto my-12 rounded-3xl shadow-lg bg-white overflow-hidden">
      {/* Left: Only show formbg.png */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] p-0 md:p-0 rounded-3xl md:rounded-r-none relative min-w-[320px]">
        <img
          src="/formbg.png"
          alt="Form Background"
          className="w-full h-full object-cover rounded-3xl md:rounded-r-none"
          style={{ maxHeight: '100%', maxWidth: '100%' }}
        />
      </div>
      {/* Right: Form */}
      <div className="flex-1 flex flex-col justify-center p-8 md:p-12 bg-white rounded-3xl md:rounded-l-none min-w-[320px]">
        <h2 className="text-2xl md:text-3xl font-bold text-black mb-2">Join Viberr</h2>
        <p className="text-gray-600 mb-6 text-sm md:text-base font-normal">
          Turn your scrolls into earning! watch reels, earn rewards, and support creator you love–all in one App
        </p>
        {/* Tabs */}
        <div className="flex mb-6 bg-gray-100 rounded-full overflow-hidden">
          {roles.map((role, idx) => (
            <button
              key={role.label}
              className={`flex-1 px-4 py-2 text-sm font-semibold transition-all ${
                activeRole === idx
                  ? "bg-[#7c3aed] text-white shadow"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveRole(idx)}
              type="button"
            >
              {role.label}
            </button>
          ))}
        </div>
        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-700">Full name</label>
            <input
              type="text"
              placeholder={currentPlaceholders.name}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-700">Email address</label>
            <input
              type="email"
              placeholder={currentPlaceholders.email}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-700">Phone no</label>
            <input
              type="text"
              placeholder={currentPlaceholders.phone}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-gray-700">Insta handler</label>
            <input
              type="text"
              placeholder={currentPlaceholders.insta}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
              value={form.insta}
              onChange={e => setForm(f => ({ ...f, insta: e.target.value }))}
            />
          </div>
          <button
            type="submit"
            className="mt-4 bg-[#7c3aed] text-white font-semibold py-2 rounded-lg shadow hover:bg-[#5b21b6] transition disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Join"}
          </button>
        </form>
      </div>
    </section>
  );
} 