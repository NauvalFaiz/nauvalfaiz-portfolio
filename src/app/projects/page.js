"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

import Navbar from "@/components/ui/Navbar";

const projectDatabase = {
  pdam: {
    category: "CASE STUDY 01",
    subcategory: "MUNICIPAL UTILITY PLATFORM",
    pretitle: "FLUTTER 3.X · OFFLINE WAL CACHING · BILLING ENGINE",
    title: "PDAM: Clean Water Public Utility & Billing Platform",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWcqEOoJ1eV4mp3EtS_PX7YoxRzIXf9dGHvafq61G-_DJeUzpr--5ti-iZLmYwt0ie5hFeBFPPcBCCjmvFKdCK1x9JFcCM8_Mm0S8d-PZ5Z8Cu-H-oiuAaI8FZLYJKBKZglCM5ti28l1VrdGolF11DaAvlwpJgsOh5C1re-WtGuX2NhqVhTK7ddhy5GjCtJCMJjs19TbeTvV7DZI8HoAYU1TmaaTKTmM6OTiwRRC1qynhmRtWUPtHMDy1uvdJh8FYQ28k",
    badgeText: "Optimistic Mutation & 120 FPS Telemetry",
    badgePill: "PRODUCTION DEPLOYED",
    description: "A comprehensive municipal utility management application engineered for PDAM Indonesia. Solves paper-based meter inaccuracies through instant digital verification, live meter delta consumption telemetry (m³ dynamic cubic bezier curves), online Midtrans checkout, and robust offline caching.",
    spec1: { label: "FRAME TARGET", val: "120 FPS" },
    spec2: { label: "OFFLINE SYNC", val: "SQLite WAL" },
    spec3: { label: "INTEGRATION", val: "Midtrans Snap" },
    highlights: [
      "Offline-First SQLite WAL: Queues local mutation records ensuring utility bills can be reviewed and staged without network access.",
      "Consumption Canvas: High-performance Dart CustomPainter cubic bezier graph with 0% dropped GPU frames.",
      "Automated Push Telemetry: Firebase Cloud Messaging triggers localized bill reminders and water outage alerts."
    ],
    tags: ["Flutter 3.x", "Dart", "Bloc State Architecture", "Midtrans Gateway", "SQLite WAL", "CustomPainter", "FCM"]
  },
  esp32: {
    category: "CASE STUDY 02",
    subcategory: "HARDWARE-TO-MOBILE BRIDGE",
    pretitle: "EMBEDDED C++ · BLE 5.2 GATT · DART ISOLATE ENGINE",
    title: "PulseIoT: Industrial ESP32 Hardware Telemetry Suite",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='%230e1015'><rect width='400' height='400' fill='%230f1117'/><circle cx='200' cy='200' r='120' stroke='%2338bdf8' stroke-width='4' fill='none' stroke-dasharray='10 15'/><circle cx='200' cy='200' r='90' stroke='%23a855f7' stroke-width='6' fill='none'/><circle cx='200' cy='200' r='14' fill='%23ffffff'/><path d='M60 200 H340 M200 60 V340' stroke='%2327272a' stroke-width='2'/><text x='200' y='370' font-family='sans-serif' font-size='14' fill='%238e9193' text-anchor='middle'>ESP32-WROOM-32E ACTIVE TELEMETRY</text></svg>",
    badgeText: "38ms Duplex MTU 512 GATT Throughput",
    badgePill: "FREERTOS ACTIVE",
    description: "Low-overhead industrial telemetry stack directly bridging physical analog capacitive sensors to client-side Flutter dashboards. Solves Bluetooth transmission bottlenecks and serial buffer overflows through chunked binary serialization and parallel secondary Dart isolates.",
    spec1: { label: "GATT LATENCY", val: "38 MS" },
    spec2: { label: "PACKET SIZE", val: "512 Bytes" },
    spec3: { label: "UI THREAD LOAD", val: "0.0 %" },
    highlights: [
      "Zero UI Jank Isolate Pipeline: Dedicated background Dart worker isolate handles binary unpack, keeping UI framerate locked at 120 FPS.",
      "SPIFFS Circular Buffer: Automatic non-volatile flash fallback during connection dropouts, recovering 100% of telemetry frames.",
      "DMA Oversampling: 12-bit hardware ADC sampling filtered by FreeRTOS task priority queues."
    ],
    tags: ["FreeRTOS", "ESP-IDF", "C++17", "Flutter BLE GATT", "Dart Isolates", "SPIFFS", "CRC16"]
  },
  guest: {
    category: "CASE STUDY 03",
    subcategory: "CONSUMER ECOSYSTEM · GAMIFIED LOGISTICS",
    pretitle: "MOBILE APP DESIGN · HEALTH & LIFESTYLE · SUPABASE",
    title: "Guest: Premium Wellness & Smart Lifestyle Companion",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBCgj5tVLlq80gST5RvmXOrPvIt_q-eY-dQzex1XJMuZyAKJq5Znnh7DWYXuqc4FK4J79ReBwRO5358oRgBWx9w7MQij6jP1-BTyJ7GfIYxETSh4evsBsOA2fEygaV6WWQG5gqvGbQ_2kLlRcsrQNV1Id-RPj40IT_foE6dl_Qxd9JrK4THq8i2X12z35UqZygZw6M9B1FcoIPELeza8bGrtg9WY0rOX9kUx-4FZvkzT3Ju7l9d5yCv72ZcR-khyav3kg",
    badgeText: "Gamified XP Engine with Real-Time Tracking",
    badgePill: "CONSUMER BETA",
    description: "A luxury lifestyle companion crafted for modern apartment communities and urban professionals. Features on-demand doorstep dry clean & laundry services, dynamic live courier dispatch, and tiered user gamification ('Warga Baru' loyalty rewards system).",
    spec1: { label: "REALTIME SYNC", val: "WebSockets" },
    spec2: { label: "DISPATCH TIME", val: "< 14 Min" },
    spec3: { label: "LOYALTY ENGINE", val: "Dynamic XP" },
    highlights: [
      "Supabase WebSocket Streams: Instant order state transitions, real-time courier geo-coordinates, and automated price calculation.",
      "Gamification & XP Progression: Dynamic milestone progress bars designed to maximize repeat monthly active engagement.",
      "Ergonomic Dark UI Architecture: Precision tactile typography and micro-interactions optimized for rapid one-thumb ordering."
    ],
    tags: ["Flutter", "Cross-Platform", "Supabase Realtime", "Gamification XP", "WebSockets", "GPS Telemetry", "Figma UI/UX"]
  }
};

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openProjectModal = (key) => {
    setSelectedProject(projectDatabase[key]);
    setModalOpen(true);
  };

  const closeProjectModal = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [modalOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeProjectModal();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <Navbar />

      <main className="w-full pt-20 bg-surface-container-lowest min-h-screen">
        <div className="flex flex-col w-full">
          {/* HERO SECTION */}
          <section className="relative w-full px-gutter md:px-margin pt-10 pb-12 overflow-hidden border-b border-surface-container-high/50">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary-container/20 rounded-full blur-[128px] pointer-events-none -z-10"></div>
            <div className="absolute top-1/2 -left-20 w-80 h-80 bg-surface-container-high/40 rounded-full blur-[100px] pointer-events-none -z-10"></div>
            <div className="max-w-7xl mx-auto flex flex-col gap-6">
              <div className="flex items-center justify-between tracking-wider">
                <span className="font-label-caps text-xs tracking-[0.25em] text-on-surface font-semibold uppercase">FEATURED WORK</span>
                <a className="group flex items-center gap-1.5 font-label-caps text-xs tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors uppercase" href="#case-studies">
                  <span>EXPLORE ALL PROJECTS</span>
                  <span className="material-symbols-outlined text-[15px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">north_east</span>
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mt-2">
                
                {/* CARD 1 */}
                <div className="group relative flex flex-col justify-between rounded-3xl p-5 md:p-6 bg-gradient-to-b from-[#191b21] to-[#0f1014] border border-[#27272a] hover:border-outline transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shadow-2xl overflow-hidden min-h-[420px]" onClick={() => openProjectModal('pdam')}>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all"></div>
                  <div className="relative w-full h-56 rounded-2xl bg-[#090a0d] border border-white/5 overflow-hidden flex items-center justify-center p-3">
                    <Image fill src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBadPRRAN0CvLfFJSTiJstc-PdxnQbscy18gy_e_PyKXW5FaArD8jJRYMyYwvM9t3AN235VV6QmEH5TKNFk5Vbt1OWsKl9D3mEP_XfHi0NuGp3EYZqJ5NJLdfdKPYcsxLmg22KROq4qmXwTYaCMzMI9WjKQv1vz2u7FoH_sa-JHC6oY1ZLfxkok9lWJfBp36pLeapriQoELA2An-tKOiBAbB9hQG5LLROwRe3_oXQdFwYFw0_WN0L-79DBQLDhe8-oMrM" alt="PDAM Mobile App" className="object-cover object-top rounded-xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 shadow-lg" unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-transparent to-transparent opacity-80 pointer-events-none"></div>
                    <span className="absolute top-2.5 right-2.5 font-label-caps text-[10px] px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-emerald-400 border border-emerald-500/30">120 FPS</span>
                  </div>
                  <div className="relative z-10 mt-6 flex items-end justify-between">
                    <div className="flex flex-col pr-3">
                      <h3 className="font-headline-md text-xl md:text-2xl text-primary font-bold tracking-tight group-hover:text-sky-300 transition-colors">
                        Finance &amp; Billing<br/>Dashboard
                      </h3>
                      <div className="mt-2.5 flex flex-col font-label-caps text-[11px] tracking-wider text-outline group-hover:text-on-surface-variant transition-colors">
                        <span>UI/UX DESIGN</span>
                        <span>MOBILE &amp; WEB APPLICATION</span>
                      </div>
                    </div>
                    <button aria-label="View PDAM project details" className="w-12 h-12 rounded-full border border-white/20 bg-surface-container-high/80 group-hover:bg-primary group-hover:border-primary flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 shadow-lg" type="button">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-[20px] transition-colors">north_east</span>
                    </button>
                  </div>
                </div>

                {/* CARD 2 */}
                <div className="group relative flex flex-col justify-between rounded-3xl p-5 md:p-6 bg-gradient-to-b from-[#191b21] to-[#0f1014] border border-[#27272a] hover:border-outline transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shadow-2xl overflow-hidden min-h-[420px]" onClick={() => openProjectModal('esp32')}>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
                  <div className="relative w-full h-56 rounded-2xl bg-[#090a0d] border border-white/5 overflow-hidden flex items-center justify-center p-4">
                    <svg className="w-full h-full text-slate-300 opacity-85 group-hover:scale-105 transition-transform duration-500" fill="none" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="metalRing" x1="0%" x2="100%" y1="0%" y2="100%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="35%" stopColor="#8e9193" />
                          <stop offset="65%" stopColor="#1f1f24" />
                          <stop offset="100%" stopColor="#e3e2e7" />
                        </linearGradient>
                        <linearGradient id="glowLine" x1="0%" x2="100%" y1="0%" y2="0%">
                          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      <circle cx="150" cy="100" r="68" stroke="url(#metalRing)" strokeDasharray="320 80" strokeLinecap="round" strokeWidth="22" transform="rotate(-30 150 100)" />
                      <path d="M 60 140 C 110 50, 190 150, 240 70" stroke="url(#glowLine)" strokeLinecap="round" strokeWidth="3.5" />
                      <circle className="animate-pulse" cx="240" cy="70" fill="#38bdf8" r="5" />
                      <circle cx="60" cy="140" fill="#a855f7" r="4" />
                    </svg>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-transparent to-transparent opacity-80 pointer-events-none"></div>
                    <span className="absolute top-2.5 right-2.5 font-label-caps text-[10px] px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-sky-400 border border-sky-500/30">BLE 5.2 · 38MS</span>
                  </div>
                  <div className="relative z-10 mt-6 flex items-end justify-between">
                    <div className="flex flex-col pr-3">
                      <h3 className="font-headline-md text-xl md:text-2xl text-primary font-bold tracking-tight group-hover:text-purple-300 transition-colors">
                        Elevate Telemetry<br/>Industrial IoT
                      </h3>
                      <div className="mt-2.5 flex flex-col font-label-caps text-[11px] tracking-wider text-outline group-hover:text-on-surface-variant transition-colors">
                        <span>EMBEDDED C++ / HARDWARE</span>
                        <span>REAL-TIME TELEMETRY</span>
                      </div>
                    </div>
                    <button aria-label="View ESP32 Telemetry details" className="w-12 h-12 rounded-full border border-white/20 bg-surface-container-high/80 group-hover:bg-primary group-hover:border-primary flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 shadow-lg" type="button">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-[20px] transition-colors">north_east</span>
                    </button>
                  </div>
                </div>

                {/* CARD 3 */}
                <div className="group relative flex flex-col justify-between rounded-3xl p-5 md:p-6 bg-gradient-to-b from-[#191b21] to-[#0f1014] border border-[#27272a] hover:border-outline transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shadow-2xl overflow-hidden min-h-[420px]" onClick={() => openProjectModal('guest')}>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-all"></div>
                  <div className="relative w-full h-56 rounded-2xl bg-[#090a0d] border border-white/5 overflow-hidden flex items-center justify-center p-3">
                    <Image fill src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV1tgI6n-AetrtHCEOn0uLTtwDAKLT1obtFEkyFfM-oIY5oEALW09gj08Zfv5B3nPhYzv_i8v4C4G_XCH60MNWliZIu-vTg8HS6PzSUTRf7swuv0ey5ccvm7XYnInFd9h2PdI1RJCY22HAlgOVQKzDGdyCqTJheOr2fle9WPTVOyCHRFoiYxCdxe2nC6tIh7XtsXXbA9DGRXIf_HlIBYDmR3glnNiu1nQdA4uGfc86Y0sEg3F9vfiCVcDtocFSaxrNKq0" alt="Guest Wellness Companion Mobile App" className="object-cover object-top rounded-xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 shadow-lg" unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-transparent to-transparent opacity-80 pointer-events-none"></div>
                    <span className="absolute top-2.5 right-2.5 font-label-caps text-[10px] px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-amber-400 border border-amber-500/30">SUPABASE LIVE</span>
                  </div>
                  <div className="relative z-10 mt-6 flex items-end justify-between">
                    <div className="flex flex-col pr-3">
                      <h3 className="font-headline-md text-xl md:text-2xl text-primary font-bold tracking-tight group-hover:text-pink-300 transition-colors">
                        Wellness<br/>Companion
                      </h3>
                      <div className="mt-2.5 flex flex-col font-label-caps text-[11px] tracking-wider text-outline group-hover:text-on-surface-variant transition-colors">
                        <span>MOBILE APP DESIGN</span>
                        <span>HEALTH &amp; LIFESTYLE</span>
                      </div>
                    </div>
                    <button aria-label="View Guest Wellness Companion details" className="w-12 h-12 rounded-full border border-white/20 bg-surface-container-high/80 group-hover:bg-primary group-hover:border-primary flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 shadow-lg" type="button">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-[20px] transition-colors">north_east</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* SECTION HEADER & STATS TICKER */}
          <section className="relative w-full px-gutter md:px-margin pt-space-lg pb-space-xl overflow-hidden" id="case-studies">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="font-label-caps text-label-caps tracking-[0.2em] text-secondary uppercase">CURATED PORTFOLIO // 02</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight uppercase max-w-5xl">
                PRODUCTION MOBILE &amp; HARDWARE CASE STUDIES
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-space-xs">
                End-to-end mobile applications delivered with robust offline sync, deterministic state architectures, and low-latency hardware bridges.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm mt-space-md pt-space-md bg-surface-container-low/40 rounded-xl p-space-md backdrop-blur-md">
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">FRAME RENDER TARGET</span>
                  <span className="font-stat-counter text-stat-counter text-primary font-bold">120 <span className="text-secondary text-headline-md">FPS</span></span>
                  <span className="font-label-sub text-label-sub text-on-surface-variant">Zero-jank UI thread isolation</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">OFFLINE RESILIENCE</span>
                  <span className="font-stat-counter text-stat-counter text-primary font-bold">100<span className="text-secondary text-headline-md">%</span></span>
                  <span className="font-label-sub text-label-sub text-on-surface-variant">WAL SQLite mutation queue</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">BLE DUPLEX LATENCY</span>
                  <span className="font-stat-counter text-stat-counter text-primary font-bold">38 <span className="text-secondary text-headline-md">MS</span></span>
                  <span className="font-label-sub text-label-sub text-on-surface-variant">ESP32 MTU 512 GATT burst</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">RUNTIME INTEGRITY</span>
                  <span className="font-stat-counter text-stat-counter text-primary font-bold">99.9<span className="text-secondary text-headline-md">%</span></span>
                  <span className="font-label-sub text-label-sub text-on-surface-variant">Deterministic Bloc state</span>
                </div>
              </div>
            </div>
          </section>

          {/* CASE STUDY 01: PDAM */}
          <section className="w-full px-gutter md:px-margin py-space-xl bg-surface-container-lowest relative">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-caps text-label-caps text-primary px-2.5 py-1 rounded bg-surface-container-high tracking-widest">CASE STUDY 01</span>
                  <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">MUNICIPAL INFRASTRUCTURE</span>
                </div>
                <span className="font-label-caps text-label-caps text-outline hidden sm:inline-block">MALANG, ID // PRODUCTION ENGINE</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch bg-surface-container-low/70 rounded-xl p-space-md md:p-space-lg backdrop-blur-xl shadow-xl">
                <div className="lg:col-span-6 relative flex flex-col justify-center rounded-lg overflow-hidden bg-surface-container-lowest">
                  <div className="relative aspect-square w-full flex items-center justify-center p-space-sm md:p-space-md">
                    <Image fill src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5NnrUQaxZVU7iDufCcoZTkFfHUrNjvloU9QfceF2ytYHKLVMd1YkbFpy3KLZBLYA5-vzjRVPmtZXyKEIsYwLz32zGP8q33dHTCHqr5qfYdBWNAxTlmgn7yHdBLQVfUqDs40X3Z8MjbMjm_Y5YBzq820-0nkuUhtjbxPD6zKdz73ZsncLMk3WiwMZ3tg0lD07JI2QQOHrnHXd2vzc_6QcMHsQKzsobyHMwV-aqWMACV5BKKKeodsmQf0h5kdyUL6TyeaE" alt="PDAM Mobile App" className="object-contain rounded-lg shadow-2xl transition-transform duration-500 hover:scale-[1.02] cursor-pointer" onClick={() => openProjectModal('pdam')} unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                  <div className="absolute bottom-space-md left-space-md right-space-md p-space-sm bg-surface-container-high/90 backdrop-blur-md rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px]">speed</span>
                      <span className="font-label-sub text-label-sub text-on-surface">Optimistic Mutation · Zero-Jank Telemetry</span>
                    </div>
                    <span className="font-label-caps text-label-caps text-primary px-2 py-0.5 rounded bg-surface-container">120 FPS NATIVE</span>
                  </div>
                </div>
                <div className="lg:col-span-6 flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
                      FLUTTER · OFFLINE CACHING · BILLING &amp; PAYMENT GATEWAY
                    </div>
                    <h2 className="font-headline-md text-headline-md text-primary font-bold">
                      PDAM: Clean Water Public Utility &amp; Billing Platform
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      A comprehensive mobile utility management application for PDAM municipal water services in Indonesia. Engineered to replace manual paper meters with instantaneous digital verification, live bill checking, real-time consumption telemetry (m³ delta curve tracking), direct online payment integration, and transactional push notification alerts.
                    </p>
                    <div className="flex flex-col gap-space-xs mt-space-sm">
                      <div className="font-label-caps text-label-caps text-outline uppercase tracking-wider">ARCHITECTURAL SYSTEM HIGHLIGHTS</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                        <div className="p-space-sm bg-surface-container rounded-lg flex flex-col">
                          <span className="font-label-sub text-label-sub text-primary flex items-center gap-1.5 font-semibold">
                            <span className="material-symbols-outlined text-[16px] text-secondary">database</span> SQLite WAL Syncer
                          </span>
                          <span className="font-body-md text-body-md text-on-surface-variant text-[13px] leading-snug mt-1">
                            Queued local mutation journal guaranteeing seamless offline payment checkout attempts with auto-resolution on handshake.
                          </span>
                        </div>
                        <div className="p-space-sm bg-surface-container rounded-lg flex flex-col">
                          <span className="font-label-sub text-label-sub text-primary flex items-center gap-1.5 font-semibold">
                            <span className="material-symbols-outlined text-[16px] text-secondary">insights</span> Consumption Canvas
                          </span>
                          <span className="font-body-md text-body-md text-on-surface-variant text-[13px] leading-snug mt-1">
                            Custom high-performance Dart CustomPainter bezier paths generating instantaneous cubic curves without GPU pipeline lag.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-sm pt-space-sm">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Flutter 3.x</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Dart</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Bloc Architecture</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Midtrans Gateway</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Local SQLite WAL</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-secondary font-label-caps text-label-caps">FCM Cloud Sync</span>
                    </div>
                    <div className="flex items-center justify-between pt-space-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">DEPLOYED TO REGIONAL MUNICIPALITY</span>
                      </div>
                      <button className="inline-flex items-center gap-1.5 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim transition-transform duration-150 hover:scale-[1.02]" onClick={() => openProjectModal('pdam')}>
                        <span>VIEW ARCHITECTURE</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CASE STUDY 02: GUEST WELLNESS */}
          <section className="w-full px-gutter md:px-margin py-space-xl bg-surface-container-low/30 relative">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-caps text-label-caps text-primary px-2.5 py-1 rounded bg-surface-container-high tracking-widest">CASE STUDY 02</span>
                  <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">CONSUMER PRODUCT · GAMIFIED LOGISTICS</span>
                </div>
                <span className="font-label-caps text-label-caps text-outline hidden sm:inline-block">SCALABLE CONSUMER ECOSYSTEM</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch bg-surface-container-low/70 rounded-xl p-space-md md:p-space-lg backdrop-blur-xl shadow-xl">
                <div className="lg:col-span-6 flex flex-col justify-between gap-space-md order-2 lg:order-1">
                  <div className="flex flex-col gap-space-sm">
                    <div className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
                      MOBILE APP DESIGN · HEALTH &amp; LIFESTYLE · ON-DEMAND LOGISTICS
                    </div>
                    <h2 className="font-headline-md text-headline-md text-primary font-bold">
                      Guest: Premium Wellness &amp; Smart Lifestyle Companion
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      A modern, gamified lifestyle companion application crafted for urban apartment ecosystems and active professionals. Integrates localized on-demand services (express laundry, dry clean, valet requests) coupled with real-time driver dispatch tracking and progressive engagement XP progression ("Warga Baru" tiered loyalty reward dynamics).
                    </p>
                    <div className="p-space-md bg-surface-container rounded-lg flex flex-col gap-space-sm mt-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-label-caps text-label-caps text-outline uppercase">GAMIFICATION &amp; DISPATCH ENGINE</span>
                        <span className="font-label-caps text-label-caps text-primary">TIER 03: WARGA BARU</span>
                      </div>
                      <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                        <div className="bg-primary h-full rounded-full w-[78%] transition-all duration-1000"></div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div>
                          <div className="font-label-caps text-label-caps text-on-surface-variant">EXP POINTS</div>
                          <div className="font-stat-counter text-headline-md text-primary font-semibold">2,450</div>
                        </div>
                        <div>
                          <div className="font-label-caps text-label-caps text-on-surface-variant">COURIER DISPATCH</div>
                          <div className="font-stat-counter text-headline-md text-primary font-semibold">&lt; 14m</div>
                        </div>
                        <div>
                          <div className="font-label-caps text-label-caps text-on-surface-variant">REALTIME SYNC</div>
                          <div className="font-stat-counter text-headline-md text-secondary font-semibold">WebSockets</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-sm pt-space-sm">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Cross-Platform Mobile</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Supabase Realtime</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Gamification Engine</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Interactive UI</span>
                      <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-secondary font-label-caps text-label-caps">Live GPS Telemetry</span>
                    </div>
                    <div className="flex items-center justify-between pt-space-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">LIVE CONSUMER BETA</span>
                      </div>
                      <button className="inline-flex items-center gap-1.5 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim transition-transform duration-150 hover:scale-[1.02]" onClick={() => openProjectModal('guest')}>
                        <span>VIEW INTERACTION DESIGN</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative flex flex-col justify-center rounded-lg overflow-hidden bg-surface-container-lowest order-1 lg:order-2">
                  <div className="relative aspect-square w-full flex items-center justify-center p-space-sm md:p-space-md">
                    <Image fill src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXehy9lLBm3ql8PTuwbLPWbLlb8_Moqw-ehU5jZC_3-0L5jJzcBkrdI8jCEoR1r00LzjyCzyWoxXNFwG1ue_ceMuBdkPi-GDLVq8IFkPOYY2a_phZn8eWjFbQcHmL6NJLINLxW8pyS8MBQDyHDJ_0YTu2v4mbaLrFcYjpfQGz3eIIG4PfWlCTdWBQxXV587AcNrBQpfP03ZyL-cK8zjZGt8ADh3WEcZdJuy4NijWJPecncguOwhmRQV3nUgQyaQYQXcok" alt="Guest Wellness" className="object-contain rounded-lg shadow-2xl transition-transform duration-500 hover:scale-[1.02] cursor-pointer" onClick={() => openProjectModal('guest')} unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                  <div className="absolute bottom-space-md left-space-md right-space-md p-space-sm bg-surface-container-high/90 backdrop-blur-md rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px]">loyalty</span>
                      <span className="font-label-sub text-label-sub text-on-surface">Loyalty XP &amp; Micro-Reward Pipeline</span>
                    </div>
                    <span className="font-label-caps text-label-caps text-primary px-2 py-0.5 rounded bg-surface-container">SUPABASE STREAM</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CASE STUDY 03: ESP32 */}
          <section className="w-full px-gutter md:px-margin py-space-xl bg-surface-container-lowest relative">
            <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-caps text-label-caps text-primary px-2.5 py-1 rounded bg-surface-container-high tracking-widest">CASE STUDY 03</span>
                  <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">HARDWARE-TO-MOBILE BRIDGE</span>
                </div>
                <span className="font-label-caps text-label-caps text-outline hidden sm:inline-block">DART ISOLATE STREAM · ZERO UI JANK</span>
              </div>
              <div className="flex flex-col gap-space-md bg-surface-container-low/80 rounded-xl p-space-md md:p-space-lg backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-space-md">
                  <div className="flex flex-col gap-space-xs max-w-3xl">
                    <div className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
                      EMBEDDED C++ · BLE 5.2 · FLUTTER CLIENT
                    </div>
                    <h2 className="font-headline-md text-headline-md text-primary font-bold">
                      Industrial ESP32 Hardware Telemetry &amp; Sensor Acquisition Suite
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Low-overhead industrial telemetry ingestion stack linking raw physical capacitive sensors to client-side Flutter dashboards. Eliminates serial buffer overflows through chunked binary packet serialization and parallel Dart background isolate workers.
                    </p>
                  </div>
                  <div className="flex flex-wrap md:flex-col gap-space-xs shrink-0">
                    <div className="px-space-sm py-2 rounded-lg bg-surface-container flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="font-label-caps text-label-caps text-primary">ESP32-WROOM-32E ACTIVE</span>
                    </div>
                    <div className="px-space-sm py-2 rounded-lg bg-surface-container flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary">sync_alt</span>
                      <span className="font-label-caps text-label-caps text-on-surface-variant">MTU 512 BYTES / 50MS TICK</span>
                    </div>
                  </div>
                </div>
                <div className="w-full flex flex-col gap-space-sm mt-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">END-TO-END TELEMETRY DATA PATHWAY</span>
                    <span className="font-label-caps text-label-caps text-secondary">PHYSICAL TO REACTIVE DART LAYER</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-sm">
                    <div className="p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label-caps text-label-caps text-secondary font-bold">STAGE 01</span>
                          <span className="material-symbols-outlined text-[20px] text-primary">memory</span>
                        </div>
                        <h3 className="font-label-sub text-label-sub text-primary font-bold uppercase tracking-wider">HARDWARE LAYER</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-[13px]">
                          ESP32 ADC sampling analog capacitive sensor data every 50ms with 12-bit DMA oversampling.
                        </p>
                      </div>
                      <div className="pt-2">
                        <div className="font-label-caps text-label-caps text-outline">FREQUENCY</div>
                        <div className="font-stat-counter text-headline-md text-primary">20 Hz</div>
                      </div>
                    </div>
                    <div className="p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label-caps text-label-caps text-secondary font-bold">STAGE 02</span>
                          <span className="material-symbols-outlined text-[20px] text-primary">bluetooth_searching</span>
                        </div>
                        <h3 className="font-label-sub text-label-sub text-primary font-bold uppercase tracking-wider">COMMUNICATION BUS</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-[13px]">
                          UART / BLE GATT Server with MTU 512 bytes throughput and binary CRC16 checksum verification.
                        </p>
                      </div>
                      <div className="pt-2">
                        <div className="font-label-caps text-label-caps text-outline">THROUGHPUT</div>
                        <div className="font-stat-counter text-headline-md text-primary">512 B/pkt</div>
                      </div>
                    </div>
                    <div className="p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label-caps text-label-caps text-secondary font-bold">STAGE 03</span>
                          <span className="material-symbols-outlined text-[20px] text-primary">fork_right</span>
                        </div>
                        <h3 className="font-label-sub text-label-sub text-primary font-bold uppercase tracking-wider">DART ISOLATE WORKER</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-[13px]">
                          Isolated secondary thread deserializes binary streams into typed telemetry objects, keeping UI thread at 0% blocking.
                        </p>
                      </div>
                      <div className="pt-2">
                        <div className="font-label-caps text-label-caps text-outline">MAIN THREAD LOAD</div>
                        <div className="font-stat-counter text-headline-md text-primary">0.0 %</div>
                      </div>
                    </div>
                    <div className="p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-label-caps text-label-caps text-secondary font-bold">STAGE 04</span>
                          <span className="material-symbols-outlined text-[20px] text-primary">terminal</span>
                        </div>
                        <h3 className="font-label-sub text-label-sub text-primary font-bold uppercase tracking-wider">DYNAMIC FALLBACK BUFFER</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-[13px]">
                          On connection drops, data is routed to SPIFFS flash circular buffer (up to 4MB) with zero dropped frames.
                        </p>
                      </div>
                      <div className="pt-2">
                        <div className="font-label-caps text-label-caps text-outline">PACKET LOSS RATE</div>
                        <div className="font-stat-counter text-headline-md text-emerald-400">0.00 %</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full p-space-md rounded-lg bg-surface-container-lowest flex flex-col gap-space-sm mt-space-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">LIVE HARDWARE OSCILLOSCOPE FEED</span>
                    </div>
                    <div className="flex items-center gap-4 text-on-surface-variant font-label-caps text-label-caps">
                      <span>DUPLEX LATENCY: <strong className="text-primary">38 MS</strong></span>
                      <span>SAMPLING: <strong className="text-primary">50MS CLOCK</strong></span>
                    </div>
                  </div>
                  <div className="w-full h-32 relative flex items-center justify-center overflow-hidden rounded bg-surface-container-low/50">
                    <svg className="w-full h-full text-secondary opacity-75" fill="none" preserveAspectRatio="none" viewBox="0 0 800 120">
                      <path d="M0 20 H800 M0 40 H800 M0 60 H800 M0 80 H800 M0 100 H800" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1"></path>
                      <path d="M100 0 V120 M200 0 V120 M300 0 V120 M400 0 V120 M500 0 V120 M600 0 V120 M700 0 V120" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1"></path>
                      <path d="M 0 60 Q 25 20, 50 60 T 100 60 T 150 25 T 200 60 T 250 95 T 300 60 T 350 15 T 400 60 T 450 105 T 500 60 T 550 30 T 600 60 T 650 90 T 700 60 T 750 35 T 800 60" fill="none" stroke="#ffffff" strokeLinecap="round" strokeWidth="2"></path>
                      <path d="M 0 60 Q 25 20, 50 60 T 100 60 T 150 25 T 200 60 T 250 95 T 300 60 T 350 15 T 400 60 T 450 105 T 500 60 T 550 30 T 600 60 T 650 90 T 700 60 T 750 35 T 800 60 L 800 120 L 0 120 Z" fill="url(#wave-gradient)" opacity="0.15"></path>
                      <defs>
                        <linearGradient id="wave-gradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#ffffff"></stop>
                          <stop offset="100%" stopColor="#ffffff" stopOpacity="0"></stop>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute right-4 bottom-2 font-label-caps text-label-caps text-outline">
                      ISOLATE DISPATCH · STREAM ACTIVE
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">FreeRTOS</span>
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">ESP-IDF</span>
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">C++17</span>
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Flutter BLE GATT</span>
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-label-caps">Dart Isolates</span>
                    <span className="px-space-xs py-1 rounded-full bg-surface-container-highest text-secondary font-label-caps text-label-caps">SPIFFS Circular Queue</span>
                  </div>
                  <button className="inline-flex items-center gap-1.5 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim transition-transform duration-150 hover:scale-[1.02] shrink-0" onClick={() => openProjectModal('esp32')}>
                    <span>READ SYSTEM WHITEPAPER</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM CTA */}
          <section className="w-full px-gutter md:px-margin py-space-xl">
            <div className="max-w-7xl mx-auto rounded-xl bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-high p-space-lg md:p-space-xl shadow-2xl relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-[90px] pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
                <div className="flex flex-col gap-space-xs max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">DIRECT TRANSMISSION · COLLABORATION</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight uppercase">
                    HAVE A COMPLEX MOBILE OR HARDWARE PROJECT IN MIND?
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Available for principal engineering consultations, bespoke mobile development sprints, and embedded system telemetry integrations.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm w-full md:w-auto shrink-0">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-space-lg py-4 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim transition-all duration-200 hover:scale-[1.03] shadow-lg text-center">
                    <span>EXPLORE ARCHITECTURAL DOSSIER</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* PROJECT MODAL */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md transition-opacity duration-300 ${modalOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0" onClick={closeProjectModal}></div>
        {selectedProject && (
          <div className={`relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#14151a] border border-[#2e3038] rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 transform transition-transform duration-300 ${modalOpen ? 'scale-100' : 'scale-95'}`}>
            <div className="flex items-center justify-between border-b border-surface-container-high pb-4">
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-[11px] px-3 py-1 rounded bg-surface-container-high text-primary tracking-widest uppercase">{selectedProject.category}</span>
                <span className="font-label-caps text-[11px] text-secondary tracking-widest uppercase">{selectedProject.subcategory}</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" onClick={closeProjectModal}>
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative w-full rounded-2xl bg-surface-container-lowest overflow-hidden border border-white/5 flex items-center justify-center p-2">
                  {selectedProject.img.startsWith('data:image/svg+xml') ? (
                    <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-auto max-h-[420px] object-contain rounded-xl shadow-2xl" />
                  ) : (
                    <div className="relative w-full h-[300px] md:h-[420px]">
                      <Image fill src={selectedProject.img} alt={selectedProject.title} className="object-contain rounded-xl shadow-2xl" unoptimized />
                    </div>
                  )}
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container flex items-center justify-between border border-surface-container-high">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
                    <span className="font-label-sub text-xs text-on-surface">{selectedProject.badgeText}</span>
                  </div>
                  <span className="font-label-caps text-[10px] text-primary px-2 py-0.5 rounded bg-surface-container-highest">{selectedProject.badgePill}</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4">
                <div>
                  <span className="font-label-caps text-xs text-secondary tracking-widest uppercase">{selectedProject.pretitle}</span>
                  <h2 className="font-headline-md text-2xl md:text-3xl text-primary font-bold mt-1">{selectedProject.title}</h2>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-label-caps text-[11px] text-outline uppercase tracking-wider">PROJECT NARRATIVE &amp; PROBLEM SOLVED</span>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <span className="font-label-caps text-[11px] text-outline uppercase tracking-wider">TECHNICAL SPECIFICATIONS</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                      <span className="font-label-caps text-[10px] text-outline">{selectedProject.spec1.label}</span>
                      <span className="font-headline-md text-base text-primary font-semibold">{selectedProject.spec1.val}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                      <span className="font-label-caps text-[10px] text-outline">{selectedProject.spec2.label}</span>
                      <span className="font-headline-md text-base text-primary font-semibold">{selectedProject.spec2.val}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container flex flex-col">
                      <span className="font-label-caps text-[10px] text-outline">{selectedProject.spec3.label}</span>
                      <span className="font-headline-md text-base text-primary font-semibold">{selectedProject.spec3.val}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <span className="font-label-caps text-[11px] text-outline uppercase tracking-wider">KEY ARCHITECTURAL HIGHLIGHTS</span>
                  <ul className="flex flex-col gap-1.5 text-sm text-on-surface-variant font-body-md">
                    {selectedProject.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0">check_circle</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <span className="font-label-caps text-[11px] text-outline uppercase tracking-wider">COMPONENTS &amp; STACK</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-full bg-surface-container-highest text-primary font-label-caps text-[11px]">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-surface-container-high mt-2">
                  <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-sub text-xs hover:bg-primary-fixed-dim transition-all shadow-md">
                    <span>EXPLORE ARCHITECTURE DOSSIER</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </Link>
                  <button className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-sub text-xs hover:bg-surface-container-high transition-colors" onClick={closeProjectModal}>
                    <span>CLOSE PREVIEW</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="w-full bg-surface-container-lowest py-space-lg">
        <div className="w-full px-gutter md:px-margin flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left">
          <div className="font-label-caps text-label-caps uppercase text-outline">© 2025 NAUVAL FAIZ LUTHF HISYAM. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span>MALANG, ID [UTC+7] · 120 FPS ENGINE · DART 3.4</span>
          </div>
          <div className="flex items-center gap-space-md font-label-caps text-label-caps">
            <a className="text-outline hover:text-primary transition-colors" href="https://linkedin.com" rel="noopener noreferrer" target="_blank">LINKEDIN</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://github.com" rel="noopener noreferrer" target="_blank">GITHUB</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://dribbble.com" rel="noopener noreferrer" target="_blank">DRIBBBLE</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://instagram.com" rel="noopener noreferrer" target="_blank">INSTAGRAM</a>
          </div>
        </div>
      </footer>
    </>
  );
}
