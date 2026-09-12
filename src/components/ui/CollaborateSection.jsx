"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

const projectTypes = [
  { id: "web", label: "Web App" },
  { id: "mobile", label: "Mobile App" },
  { id: "ui", label: "UI/UX Design" },
  { id: "fullstack", label: "Full Stack" },
  { id: "other", label: "Other" },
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
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProjectType = (id) => {
    setForm((prev) => ({ ...prev, projectType: id }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || !form.projectType) {
      alert("Mohon isi semua field yang diperlukan.");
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

      await fetch(`${GOOGLE_SCRIPT_URL}?${params.toString()}`, {
        method: "GET",
        mode: "no-cors",
      });

      setStatus("success");
      setForm({ name: "", email: "", projectType: "", budget: "", message: "" });
    } catch (err) {
      console.error("Submit error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="collaborate" className="w-full relative overflow-hidden py-32 bg-black text-white">
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-800 text-zinc-300 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Open for Collaboration
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight uppercase"
          >
            Contact
          </motion.h2>
          <div className="w-12 h-1 bg-white mx-auto mt-6 mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base font-light max-w-lg mx-auto"
          >
            Silakan lengkapi formulir di bawah ini untuk mendiskusikan kebutuhan proyek Anda.
          </motion.p>
        </div>

        {/* Form Container */}
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl mx-auto text-center py-24 px-8 border border-zinc-800 bg-zinc-900"
            >
              <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wider">
                Pesan Terkirim
              </h3>
              <p className="text-zinc-400 mb-8 font-light">
                Terima kasih telah menghubungi kami. Pesan Anda telah diterima dan akan segera kami proses.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="px-8 py-3 border border-white text-white text-sm font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                Kirim Pesan Lain
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-2xl mx-auto"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField label="Nama" name="name" type="text" value={form.name} onChange={handleChange} />
                  <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
                </div>

                <div>
                  <label className="block text-zinc-500 text-xs font-semibold mb-4 uppercase tracking-widest">
                    Jenis Proyek
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {projectTypes.map((pt) => (
                      <button
                        type="button"
                        key={pt.id}
                        onClick={() => handleProjectType(pt.id)}
                        className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest border transition-colors ${
                          form.projectType === pt.id
                            ? "bg-white text-black border-white"
                            : "bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-500"
                        }`}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-500 text-xs font-semibold mb-4 uppercase tracking-widest">
                    Estimasi Budget
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {budgetRanges.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setForm((prev) => ({ ...prev, budget: b }))}
                        className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest border transition-colors ${
                          form.budget === b
                            ? "bg-white text-black border-white"
                            : "bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-500"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-500 text-xs font-semibold mb-4 uppercase tracking-widest">
                    Pesan
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none focus:border-white transition-colors resize-none"
                    placeholder="Deskripsikan kebutuhan proyek..."
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-500 text-xs font-semibold tracking-wide">
                    Terdapat kesalahan dalam pengiriman pesan. Silakan coba kembali.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 bg-white text-black font-bold text-sm uppercase tracking-widest hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                  {status === "loading" ? "Memproses..." : "Kirim Pesan"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 pt-8 border-t border-zinc-900 text-center text-xs text-zinc-600 font-light"
        >
          <p>© {new Date().getFullYear()} Nauval Faiz. All Rights Reserved.</p>
        </motion.div>
      </div>
    </section>
  );
}

function FormField({ label, name, type, value, onChange }) {
  return (
    <div>
      <label className="block text-zinc-500 text-xs font-semibold mb-4 uppercase tracking-widest">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full bg-transparent border-b border-zinc-800 pb-2 text-sm text-white placeholder-zinc-700 outline-none focus:border-white transition-colors"
      />
    </div>
  );
}
