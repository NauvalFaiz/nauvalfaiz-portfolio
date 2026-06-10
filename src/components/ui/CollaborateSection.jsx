"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ============================================================
// Google Apps Script URL — data form langsung masuk ke Spreadsheet
// ============================================================
const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;


const projectTypes = [
  { id: "web", label: "Web App", icon: "🌐" },
  { id: "mobile", label: "Mobile App", icon: "📱" },
  { id: "ui", label: "UI/UX Design", icon: "🎨" },
  { id: "fullstack", label: "Full Stack", icon: "⚡" },
  { id: "other", label: "Other", icon: "✨" },
];

const budgetRanges = [
  "< Rp 1 Juta",
  "Rp 1 – 5 Juta",
  "Rp 5 – 15 Juta",
  "Rp 15 – 50 Juta",
  "> Rp 50 Juta",
  "Let's Discuss",
];

export default function CollaborateSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProjectType = (id) => {
    setForm((prev) => ({ ...prev, projectType: id }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message || !form.projectType) {
      alert("Mohon isi semua field yang diperlukan!");
      return;
    }

    setStatus("loading");

    try {
      const params = new URLSearchParams({
        timestamp: new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }),
        name: form.name,
        email: form.email,
        projectType: form.projectType,
        budget: form.budget || "Not specified",
        message: form.message,
      });

      // Google Apps Script: gunakan no-cors karena script tidak return CORS header
      // Request TETAP sampai ke server meskipun response tidak bisa dibaca
      await fetch(`${GOOGLE_SCRIPT_URL}?${params.toString()}`, {
        method: "GET",
        mode: "no-cors",
      });

      // Karena no-cors, kita tidak bisa baca response — asumsikan sukses
      setStatus("success");
      setForm({ name: "", email: "", projectType: "", budget: "", message: "" });
    } catch (err) {
      console.error("Submit error:", err);
      setStatus("error");
    }
  };

  const handleReset = () => setStatus("idle");

  return (
    <section
      id="collaborate"
      className="w-full relative overflow-hidden py-32"
      style={{ background: "transparent" }}
    >
      {/* Decorative orbs */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, #a855f7 0%, #6366f1 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-8"
        style={{
          background:
            "radial-gradient(circle, #0ea5e9 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-medium mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
            </span>
            Open for collaboration
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5"
          >
            Let&apos;s{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #38bdf8, #a78bfa, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Collaborate
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg max-w-lg mx-auto leading-relaxed"
          >
            Punya ide keren? Saya siap bantu wujudkan jadi produk nyata. Ceritakan proyekmu!
          </motion.p>
        </div>

        {/* Main content */}
        <AnimatePresence mode="wait">
          {status === "success" ? (
            /* ===== SUCCESS STATE ===== */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-lg mx-auto text-center py-16 px-8 rounded-3xl border border-emerald-500/20"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(5,150,105,0.04))",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="text-7xl mb-6">🎉</div>
              <h3 className="text-2xl font-bold text-zinc-50 mb-3">
                Pesan Terkirim!
              </h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Terima kasih sudah menghubungi saya! Data kamu sudah tersimpan dan saya akan segera membalas.
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl border border-emerald-500/40 text-emerald-400 text-sm font-medium hover:bg-emerald-500/10 transition-all"
              >
                Kirim pesan lain
              </button>
            </motion.div>
          ) : (
            /* ===== FORM STATE ===== */
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8"
            >
              {/* Left: Info card */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div
                  className="rounded-2xl p-6 border border-zinc-800/60"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(18,15,23,0.8), rgba(30,20,50,0.5))",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  <h3 className="text-lg font-bold text-zinc-100 mb-4">
                    Kenapa berkolaborasi dengan saya?
                  </h3>
                  <ul className="space-y-4">
                    {[
                      {
                        icon: "⚡",
                        title: "Fast Delivery",
                        desc: "Pengiriman tepat waktu dengan kualitas terjaga",
                      },
                      {
                        icon: "🎯",
                        title: "Detail Oriented",
                        desc: "Setiap pixel dan interaksi diperhatikan",
                      },
                      {
                        icon: "🔄",
                        title: "Iterative Process",
                        desc: "Revisi terbuka sampai kamu puas",
                      },
                      {
                        icon: "🌐",
                        title: "Remote-Friendly",
                        desc: "Siap kerja remote di seluruh zona waktu",
                      },
                    ].map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <span className="text-xl mt-0.5">{item.icon}</span>
                        <div>
                          <p className="text-zinc-200 text-sm font-semibold">
                            {item.title}
                          </p>
                          <p className="text-zinc-500 text-xs leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick contact */}
                <div
                  className="rounded-2xl p-5 border border-zinc-800/60"
                  style={{
                    background: "rgba(18,15,23,0.6)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  <p className="text-zinc-400 text-xs mb-3">Atau hubungi langsung:</p>
                  <div className="space-y-2">
                    <a
                      href={process.env.NEXT_PUBLIC_WHATSAPP_LINK || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-zinc-300 hover:text-emerald-400 transition-colors group"
                    >
                      <span className="text-base">💬</span>
                      <span className="group-hover:underline">WhatsApp</span>
                    </a>
                    <a
                      href={process.env.NEXT_PUBLIC_LINKEDIN_LINK || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-zinc-300 hover:text-sky-400 transition-colors group"
                    >
                      <span className="text-base">🔗</span>
                      <span className="group-hover:underline">LinkedIn</span>
                    </a>
                    <a
                      href={`mailto:${process.env.NEXT_PUBLIC_EMAIL_ADDRESS || ""}`}
                      className="flex items-center gap-2 text-sm text-zinc-300 hover:text-purple-400 transition-colors group"
                    >
                      <span className="text-base">📧</span>
                      <span className="group-hover:underline">Email</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:col-span-3">
                <div
                  className="rounded-3xl p-7 md:p-9 border border-zinc-800/60"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(18,15,23,0.9), rgba(25,15,40,0.7))",
                    backdropFilter: "blur(24px)",
                  }}
                >
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Row: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        label="Nama *"
                        name="name"
                        type="text"
                        placeholder="Nama kamu"
                        value={form.name}
                        onChange={handleChange}
                        focused={focusedField === "name"}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                      />
                      <FormField
                        label="Email *"
                        name="email"
                        type="email"
                        placeholder="email@domain.com"
                        value={form.email}
                        onChange={handleChange}
                        focused={focusedField === "email"}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="block text-zinc-400 text-xs font-medium mb-2.5 uppercase tracking-wider">
                        Jenis Proyek *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((pt) => (
                          <button
                            type="button"
                            key={pt.id}
                            onClick={() => handleProjectType(pt.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200"
                            style={
                              form.projectType === pt.id
                                ? {
                                    background:
                                      "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3))",
                                    borderColor: "rgba(168,85,247,0.6)",
                                    color: "#c4b5fd",
                                  }
                                : {
                                    background: "rgba(255,255,255,0.03)",
                                    borderColor: "rgba(255,255,255,0.08)",
                                    color: "#71717a",
                                  }
                            }
                          >
                            {pt.icon} {pt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-zinc-400 text-xs font-medium mb-2.5 uppercase tracking-wider">
                        Estimasi Budget
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {budgetRanges.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() =>
                              setForm((prev) => ({ ...prev, budget: b }))
                            }
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200"
                            style={
                              form.budget === b
                                ? {
                                    background:
                                      "linear-gradient(135deg, rgba(14,165,233,0.2), rgba(99,102,241,0.2))",
                                    borderColor: "rgba(14,165,233,0.5)",
                                    color: "#7dd3fc",
                                  }
                                : {
                                    background: "rgba(255,255,255,0.03)",
                                    borderColor: "rgba(255,255,255,0.08)",
                                    color: "#71717a",
                                  }
                            }
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-zinc-400 text-xs font-medium mb-2.5 uppercase tracking-wider">
                        Ceritakan Proyekmu *
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        placeholder="Deskripsikan ide atau proyek yang ingin kamu bangun..."
                        value={form.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full rounded-xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 resize-none outline-none transition-all duration-300"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: `1px solid ${
                            focusedField === "message"
                              ? "rgba(168,85,247,0.5)"
                              : "rgba(255,255,255,0.08)"
                          }`,
                          boxShadow:
                            focusedField === "message"
                              ? "0 0 0 3px rgba(168,85,247,0.1)"
                              : "none",
                        }}
                      />
                    </div>

                    {/* Error message */}
                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2"
                      >
                        ⚠️ Gagal mengirim. Coba lagi atau hubungi langsung via email.
                      </motion.p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 active:scale-98 disabled:opacity-60"
                      style={{
                        background:
                          "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)",
                        boxShadow: "0 4px 30px rgba(168,85,247,0.3)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow =
                          "0 8px 40px rgba(168,85,247,0.5)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow =
                          "0 4px 30px rgba(168,85,247,0.3)";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      {status === "loading" ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Mengirim...
                        </span>
                      ) : (
                        "🚀 Kirim Pesan"
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 pt-8 border-t border-zinc-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600"
        >
          <p>© {new Date().getFullYear()} Nauval Faiz. Crafted with ❤️</p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-zinc-400 transition-colors">
              Back to top ↑
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ======= Reusable Input Field ======= */
function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  focused,
  onFocus,
  onBlur,
}) {
  return (
    <div>
      <label className="block text-zinc-400 text-xs font-medium mb-2.5 uppercase tracking-wider">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        required
        className="w-full rounded-xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-all duration-300"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${
            focused ? "rgba(168,85,247,0.5)" : "rgba(255,255,255,0.08)"
          }`,
          boxShadow: focused ? "0 0 0 3px rgba(168,85,247,0.1)" : "none",
        }}
      />
    </div>
  );
}
