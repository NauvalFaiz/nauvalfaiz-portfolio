"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/ui/Navbar";

export default function ContactPage() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hisyamfaiz307@gmail.com").then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    });
  };

  return (
    <>
      <Navbar />

      <main className="w-full pt-20 bg-surface-container-lowest min-h-screen">
        <div className="flex flex-col w-full">
          {/* Top Ambient Luminance Glow */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-gradient-to-b from-primary/10 via-surface-container-high/40 to-transparent blur-3xl pointer-events-none -z-10"></div>
            
            {/* Section Header Block */}
            <section className="w-full px-gutter md:px-margin pt-space-xl pb-space-lg">
              <div className="flex flex-col gap-space-sm max-w-5xl">
                <div className="flex items-center gap-space-xs">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary animate-ping"></span>
                  <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">COLLABORATION & PROTOCOL // 04</span>
                </div>
                <h1 className="font-headline-lg text-headline-lg uppercase text-primary tracking-tight">
                  ENGINEERING PROCESS & DIRECT TRANSMISSION
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
                  A transparent 5-step development cycle designed for predictable, high-impact product launches. Built for uncompromising precision, memory profiling, and 120 FPS frame stability.
                </p>
              </div>
            </section>
            
            {/* 5-Step Process Pipeline */}
            <section className="w-full px-gutter md:px-margin pb-space-xl">
              {/* Section Label / Subhead */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-space-md mb-space-lg">
                <div>
                  <span className="font-label-caps text-label-caps text-outline uppercase tracking-wider block">EXECUTION ARCHITECTURE</span>
                  <h2 className="font-headline-md text-headline-md text-primary">Predictable 5-Phase Lifecycle</h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">100% TYPED NULL-SAFETY</span>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">CI/CD FASTLANE</span>
                </div>
              </div>
              
              {/* Process Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-space-md">
                {/* Step 01 */}
                <div className="group relative flex flex-col justify-between p-space-md rounded-xl bg-surface-container-low/90 backdrop-blur-md transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 shadow-md">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-secondary font-bold px-2 py-0.5 rounded bg-surface-container-highest">01 // PHASE</span>
                      <span className="material-symbols-outlined text-secondary text-[22px] group-hover:rotate-12 transition-transform">travel_explore</span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary tracking-wide mb-space-xs">DISCOVER</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Deconstructing requirements, edge cases, device constraints, API contracts, and user journeys to establish inviolable technical foundations.
                      </p>
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase">INPUT • PRD / SPECS</span>
                    <span className="material-symbols-outlined text-outline text-[16px]">arrow_forward</span>
                  </div>
                </div>
                {/* Step 02 */}
                <div className="group relative flex flex-col justify-between p-space-md rounded-xl bg-surface-container-low/90 backdrop-blur-md transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 shadow-md">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-secondary font-bold px-2 py-0.5 rounded bg-surface-container-highest">02 // PHASE</span>
                      <span className="material-symbols-outlined text-secondary text-[22px] group-hover:rotate-12 transition-transform">account_tree</span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary tracking-wide mb-space-xs">ARCHITECT</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        State management blueprinting, offline caching strategy, BLE/hardware schemas, clean architecture boundaries, and repository patterns.
                      </p>
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase">STACK • BLOC / DIO / BLE</span>
                    <span className="material-symbols-outlined text-outline text-[16px]">arrow_forward</span>
                  </div>
                </div>
                {/* Step 03 */}
                <div className="group relative flex flex-col justify-between p-space-md rounded-xl bg-surface-container-low/90 backdrop-blur-md transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 shadow-md">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-secondary font-bold px-2 py-0.5 rounded bg-surface-container-highest">03 // PHASE</span>
                      <span className="material-symbols-outlined text-secondary text-[22px] group-hover:rotate-12 transition-transform">code_blocks</span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary tracking-wide mb-space-xs">BUILD</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Pixel-perfect UI implementation, 120 FPS animations, clean modular code, typed isolates, comprehensive widget, and unit test suites.
                      </p>
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase">CADENCE • 120 FPS ENGINE</span>
                    <span className="material-symbols-outlined text-outline text-[16px]">arrow_forward</span>
                  </div>
                </div>
                {/* Step 04 */}
                <div className="group relative flex flex-col justify-between p-space-md rounded-xl bg-surface-container-low/90 backdrop-blur-md transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 shadow-md">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-secondary font-bold px-2 py-0.5 rounded bg-surface-container-highest">04 // PHASE</span>
                      <span className="material-symbols-outlined text-secondary text-[22px] group-hover:rotate-12 transition-transform">speed</span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary tracking-wide mb-space-xs">OPTIMIZE</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        DevTools memory profiling, garbage collection audits, zero-jank render loops, GPU memory leak checks, and aggressive battery drain reduction.
                      </p>
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase">AUDIT • DEVTOOLS TRACE</span>
                    <span className="material-symbols-outlined text-outline text-[16px]">arrow_forward</span>
                  </div>
                </div>
                {/* Step 05 */}
                <div className="group relative flex flex-col justify-between p-space-md rounded-xl bg-surface-container-low/90 backdrop-blur-md transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 shadow-md">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-secondary font-bold px-2 py-0.5 rounded bg-surface-container-highest">05 // PHASE</span>
                      <span className="material-symbols-outlined text-secondary text-[22px] group-hover:rotate-12 transition-transform">rocket_launch</span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary tracking-wide mb-space-xs">DELIVER</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Automated beta rollout via TestFlight & Google Play internal tracks with CI/CD fastlane, code signing, and telemetry monitoring hooks.
                      </p>
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-outline uppercase">DEPLOY • TESTFLIGHT / PLAY</span>
                    <span className="material-symbols-outlined text-outline text-[16px]">check_circle</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* Visual Engineering Benchmark / Device Frame Reference Showcase */}
            <section className="w-full px-gutter md:px-margin pb-space-xl">
              <div className="relative w-full rounded-xl bg-surface-container-low p-space-md md:p-space-lg overflow-hidden shadow-xl">
              </div>
            </section>
            
            {/* COMPACT & CONCISE CONTACT OVERVIEW (SINGKAT & ELEGAN) */}
            <section className="w-full px-gutter md:px-margin pb-space-xl" id="contact-section">
              <div className="w-full rounded-2xl bg-surface-container p-space-md md:p-space-lg shadow-2xl relative overflow-hidden border border-outline-variant/30">
                {/* Subtle Ambient Glow Cone */}
                <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-surface-bright/20 blur-3xl pointer-events-none"></div>
                <div className="relative z-10 flex flex-col gap-space-lg">
                  {/* Header & Short Subline */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-sm border-b border-outline-variant/30">
                    <div className="max-w-3xl flex flex-col gap-2">
                      <div className="flex items-center gap-space-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">CONTACT OVERVIEW // DIRECT TRANSMISSION</span>
                      </div>
                      <h2 className="font-headline-lg text-headline-lg uppercase text-primary tracking-tight">
                        LET'S BUILD SOMETHING EXTRAORDINARY TOGETHER.
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Available for mobile software engineering, cross-platform consulting, and bespoke IoT mobile integrations in Malang or globally remote.
                      </p>
                    </div>
                    <div className="shrink-0">
                      <a className="inline-flex items-center gap-2 px-space-md py-3 rounded-full bg-primary hover:bg-primary-fixed-dim text-on-primary font-label-sub text-label-sub font-bold transition-all hover:scale-[1.02] shadow-md" href="mailto:hisyamfaiz307@gmail.com">
                        <span>INITIATE CONTACT ↗</span>
                      </a>
                    </div>
                  </div>
                  
                  {/* 2 Direct Action Cards Grid (Phone removed) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                    {/* Email Card */}
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between border border-outline-variant/20 hover:border-secondary/40 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                        </div>
                        <button onClick={handleCopyEmail} className="px-2.5 py-1 rounded-md bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-caps text-label-caps transition-colors flex items-center gap-1">
                          {emailCopied ? (
                            <>
                              <span className="material-symbols-outlined text-[14px]">done</span>
                              <span>COPIED</span>
                            </>
                          ) : (
                            <>
                              <span className="material-symbols-outlined text-[14px]">content_copy</span>
                              <span>COPY</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div>
                        <span className="font-label-caps text-label-caps text-outline block">SECURE INBOX</span>
                        <span className="font-body-md text-body-md text-primary font-bold block mt-0.5">hisyamfaiz307@gmail.com</span>
                      </div>
                      <div className="mt-4 pt-3 border-t border-outline-variant/20">
                        <a className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-surface-container hover:bg-surface-bright text-primary font-label-sub text-label-sub transition-colors" href="mailto:hisyamfaiz307@gmail.com">
                          <span>Send Email ↗</span>
                        </a>
                      </div>
                    </div>
                    
                    {/* Location & Availability Card */}
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between border border-outline-variant/20 hover:border-secondary/40 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-[20px]">location_on</span>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-label-caps text-label-caps border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          <span>ACTIVE STATUS</span>
                        </span>
                      </div>
                      <div>
                        <span className="font-label-caps text-label-caps text-outline block">LOCATION & CAPACITY</span>
                        <span className="font-body-md text-body-md text-primary font-bold block mt-0.5">Malang, ID • UTC+7</span>
                      </div>
                      <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                        <span className="font-label-caps text-label-caps text-secondary">Open for Q2/Q3 2025 Projects</span>
                        <span className="material-symbols-outlined text-outline text-[16px]">verified</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Clean Quick Bar with Social Anchors & SLA Notice */}
                  <div className="pt-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm text-outline font-label-caps text-label-caps">
                    <div className="flex items-center gap-space-md flex-wrap">
                      <span className="text-on-surface-variant font-bold">PROFILES:</span>
                      <a className="hover:text-primary transition-colors flex items-center gap-1" href="https://github.com/NauvalFaiz" rel="noopener noreferrer" target="_blank">
                        <span>GITHUB // NauvalFaiz ↗</span>
                      </a>
                      <a className="hover:text-primary transition-colors flex items-center gap-1" href="https://linkedin.com/in/nauvalfaizluthfhisyam" rel="noopener noreferrer" target="_blank">
                        <span>LINKEDIN // nauvalfaizluthfhisyam ↗</span>
                      </a>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">lock</span>
                        <span>TLS 1.3 DIRECT ROUTE</span>
                      </span>
                      <span>•</span>
                      <span>SLA &lt; 24H RESPONSE</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
            {/* FOOTER CREDENTIALS & GUARANTEE STRIP */}
            <section className="w-full px-gutter md:px-margin pb-space-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                {/* Credential 1 */}
                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">commit</span>
                  </div>
                  <div>
                    <span className="font-label-caps text-label-caps text-secondary uppercase block mb-1">CLEAN GIT REPOSITORY</span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Atomic commits, conventional commit syntax, rebase workflows, and clean zero-clutter PRs.
                    </p>
                  </div>
                </div>
                {/* Credential 2 */}
                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">verified_user</span>
                  </div>
                  <div>
                    <span className="font-label-caps text-label-caps text-secondary uppercase block mb-1">STRICT NULL-SAFETY</span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Exhaustive pattern matching, immutable data transfer objects, and zero unhandled runtime exceptions.
                    </p>
                  </div>
                </div>
                {/* Credential 3 */}
                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">bolt</span>
                  </div>
                  <div>
                    <span className="font-label-caps text-label-caps text-secondary uppercase block mb-1">SLA RESPONSE GUARANTEE</span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Prompt technical reply within 24 hours guaranteed for all active production retainers and inbound briefs.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <footer className="w-full bg-surface-container-lowest py-space-lg">
        <div className="w-full px-gutter md:px-margin flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left">
          <div className="font-label-caps text-label-caps uppercase text-outline">© 2025 NAUVAL FAIZ LUTHF HISYAM. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span>MALANG, ID [UTC+7] · 120 FPS ENGINE · DART 3.4</span>
          </div>
          <div className="flex items-center gap-space-md font-label-caps text-label-caps">
            <a className="text-outline hover:text-primary transition-colors" href="https://linkedin.com/in/nauvalfaizluthfhisyam" rel="noopener noreferrer" target="_blank">LINKEDIN</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://github.com/NauvalFaiz" rel="noopener noreferrer" target="_blank">GITHUB</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://dribbble.com" rel="noopener noreferrer" target="_blank">DRIBBBLE</a>
            <a className="text-outline hover:text-primary transition-colors" href="https://instagram.com" rel="noopener noreferrer" target="_blank">INSTAGRAM</a>
          </div>
        </div>
      </footer>
    </>
  );
}
