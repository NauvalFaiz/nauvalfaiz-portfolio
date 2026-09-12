"use client";

import Link from "next/link";
import Navbar from "@/components/ui/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="w-full pt-20 bg-surface-container-lowest min-h-screen">
        <div className="flex flex-col w-full">
          {/* SECTION: HERO ASYMMETRIC SPLIT */}
          <section className="relative w-full px-gutter md:px-margin pb-space-xl overflow-hidden">
            {/* Ambient Atmospheric Vignette Background Glow */}
            <div className="absolute -top-40 right-1/4 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-secondary-container/20 to-transparent blur-[120px] pointer-events-none -z-10"></div>
            <div className="absolute top-1/2 -left-32 w-[480px] h-[480px] rounded-full bg-surface-container-high/40 blur-[140px] pointer-events-none -z-10"></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-space-lg lg:gap-x-space-lg items-center pt-space-md">
              
              {/* Left Column: Typographic Monolith (7 Columns) */}
              <div className="lg:col-span-7 flex flex-col justify-center z-10">
                {/* Technical Breadcrumb / Overline */}
                <div className="flex items-center gap-space-xs mb-space-sm">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary animate-ping"></span>
                  <span className="font-label-caps text-label-caps tracking-widest text-on-surface-variant uppercase">
                    01 // MOBILE EXPERIENCES THAT INSPIRE
                  </span>
                </div>
                {/* Hero Primary Monolithic Headline */}
                <h1 className="font-display-hero text-display-hero text-primary tracking-tight uppercase leading-none select-none">
                  MOBILE<br />
                  <span className="text-on-surface-variant/40 hover:text-primary transition-colors duration-500">ENGINEER</span>
                </h1>
                {/* Manifesto Subtext */}
                <p className="font-body-lg text-body-lg text-secondary max-w-xl mt-space-md leading-relaxed">
                  I build elegant, high-performing mobile applications that merge systems architecture, fluid 120 FPS aesthetics, and native performance.
                </p>
                {/* CTAs & Action Pills */}
                <div className="flex flex-wrap items-center gap-space-md mt-space-lg">
                  <Link href="/projects" className="inline-flex items-center justify-center gap-2 px-space-md py-3.5 rounded-full bg-primary text-on-primary font-label-sub text-label-sub uppercase font-bold tracking-wider hover:bg-primary-fixed-dim hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-primary/5">
                    <span>VIEW MY WORK</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </Link>
                  <a href="#telemetry" className="inline-flex items-center justify-center gap-2 px-space-md py-3.5 rounded-full bg-surface-container-high/70 text-on-surface font-label-sub text-label-sub uppercase tracking-wider hover:bg-surface-bright active:scale-[0.98] transition-all duration-200 backdrop-blur-md">
                    <span>DOWNLOAD DOSSIER</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                  </a>
                </div>
                {/* Meta Specification Ribbon */}
                <div className="grid grid-cols-3 gap-space-sm mt-space-xl pt-space-md max-w-lg">
                  <div>
                    <span className="block font-label-caps text-label-caps text-outline uppercase tracking-wider">CORE RUNTIME</span>
                    <span className="font-label-sub text-label-sub text-on-surface mt-1 block">Dart 3.4 • Flutter 3.22</span>
                  </div>
                  <div>
                    <span className="block font-label-caps text-label-caps text-outline uppercase tracking-wider">GRAPHICS PIPELINE</span>
                    <span className="font-label-sub text-label-sub text-on-surface mt-1 block">120 FPS Impeller</span>
                  </div>
                  <div>
                    <span className="block font-label-caps text-label-caps text-outline uppercase tracking-wider">HARDWARE LINK</span>
                    <span className="font-label-sub text-label-sub text-on-surface mt-1 block">BLE 5.2 / MQTT IoT</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Editorial Cut-Out & Floating Layer Cards (5 Columns) */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md lg:max-w-none flex items-center justify-center">
                  <div className="absolute -inset-4 bg-gradient-to-tr from-secondary-container/30 to-surface-container-high/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
                  <div className="relative flex flex-col items-center">
                    <img alt="Lead Mobile Architect Portrait" className="w-full max-w-[360px] lg:max-w-[420px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] filter contrast-105 select-none pointer-events-none" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7uJMmpo3TOVGN92oF7n19KQHo8010ipLDz9hW1_XJaFdjcqEwziQa61-LPoiAwOZL0vk0HGu42WadVGSZjLS_JRMo0fvXt7lD7tLIT7zja8OeQ9lLFREDJ9XPjxGTfGZnwmRc2BIYiq8qcIPj6xQ4aRWDK_I2ibozJ6yPUSJgH6Gj7_9zno6qcwpN7L7ehDxWFCuFJEIQBOwJbiN4MBd22rRNSkPMFCGdpjZYvMWI8-xFaQOAtvT3u2FaPdOFO9fdtkI" />
                    <div className="absolute -bottom-2 right-4 lg:right-6 px-space-sm py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-md border border-outline-variant/40 flex items-center gap-2 shadow-xl">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION: METRICS CLUSTER */}
          <section className="w-full bg-surface-container-low py-space-lg px-gutter md:px-margin">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
              <div className="flex flex-col p-space-md rounded-lg bg-surface-container/60 hover:bg-surface-container transition-all duration-300">
                <div className="flex items-center justify-between text-outline mb-space-sm">
                  <span className="font-label-caps text-label-caps uppercase">EXPERIENCE</span>
                  <span className="material-symbols-outlined text-[18px]">timeline</span>
                </div>
                <div className="font-stat-counter text-stat-counter text-primary tracking-tight font-bold">
                  3+
                </div>
                <div className="font-label-caps text-label-caps text-on-surface-variant mt-1 uppercase tracking-wider">
                  YEARS IN MOBILE SYSTEMS
                </div>
              </div>
              <div className="flex flex-col p-space-md rounded-lg bg-surface-container/60 hover:bg-surface-container transition-all duration-300">
                <div className="flex items-center justify-between text-outline mb-space-sm">
                  <span className="font-label-caps text-label-caps uppercase">DELIVERY</span>
                  <span className="material-symbols-outlined text-[18px]">deployed_code</span>
                </div>
                <div className="font-stat-counter text-stat-counter text-primary tracking-tight font-bold">
                  24+
                </div>
                <div className="font-label-caps text-label-caps text-on-surface-variant mt-1 uppercase tracking-wider">
                  SHIPPED CLIENT SOLUTIONS
                </div>
              </div>
              <div className="flex flex-col p-space-md rounded-lg bg-surface-container/60 hover:bg-surface-container transition-all duration-300">
                <div className="flex items-center justify-between text-outline mb-space-sm">
                  <span className="font-label-caps text-label-caps uppercase">FRAME PIPELINE</span>
                  <span className="material-symbols-outlined text-[18px]">speed</span>
                </div>
                <div className="font-stat-counter text-stat-counter text-primary tracking-tight font-bold">
                  100%
                </div>
                <div className="font-label-caps text-label-caps text-on-surface-variant mt-1 uppercase tracking-wider">
                  ZERO-JANK 120 FPS TARGET
                </div>
              </div>
              <div className="flex flex-col p-space-md rounded-lg bg-surface-container/60 hover:bg-surface-container transition-all duration-300">
                <div className="flex items-center justify-between text-outline mb-space-sm">
                  <span className="font-label-caps text-label-caps uppercase">OPEN SOURCE</span>
                  <span className="material-symbols-outlined text-[18px]">code_blocks</span>
                </div>
                <div className="font-stat-counter text-stat-counter text-primary tracking-tight font-bold">
                  12+
                </div>
                <div className="font-label-caps text-label-caps text-on-surface-variant mt-1 uppercase tracking-wider">
                  PACKAGES • PUB.DEV PLUGINS
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: ESP32 REAL-TIME SENSOR TELEMETRY CARD & PIPELINE ARCHITECTURE */}
          <section className="w-full px-gutter md:px-margin py-space-xl" id="telemetry">
            <div className="flex flex-col mb-space-lg">
              <div className="flex items-center gap-space-xs mb-1">
                <span className="material-symbols-outlined text-primary text-[18px]">memory</span>
                <span className="font-label-caps text-label-caps text-outline uppercase tracking-widest">
                  SYSTEM ARCHITECTURE • HARDWARE INTEGRATION
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary uppercase">
                ESP32 SENSOR TELEMETRY & DATA PIPELINE
              </h2>
              <p className="font-body-md text-body-md text-secondary max-w-2xl mt-1">
                Deterministic hardware acquisition flow translating raw analog resistance readings into high-frequency reactive BLoC streams.
              </p>
            </div>
            {/* Telemetry Master Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
              {/* 4-Step Architecture Flow (8 Cols) */}
              <div className="lg:col-span-8 flex flex-col justify-between p-space-lg rounded-xl bg-surface-container-high/50 backdrop-blur-md">
                <div>
                  <div className="flex items-center justify-between pb-space-sm mb-space-md">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      REAL-TIME STATIC PROCESS STAGES [DMA BUS PROTOCOL]
                    </span>
                    <span className="font-label-caps text-label-caps px-2 py-0.5 rounded-full bg-surface-container text-outline">
                      120 HZ SYNC
                    </span>
                  </div>
                  {/* Step Progression Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-sm">
                    {/* Stage 01 */}
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest/80 flex flex-col justify-between h-44">
                      <div>
                        <span className="font-label-caps text-label-caps text-outline">STAGE // 01</span>
                        <div className="font-label-sub text-label-sub text-primary mt-1 font-bold">Hardware Probe</div>
                        <p className="font-body-md text-body-md text-on-surface-variant text-xs mt-2">
                          Soil & Flow ADC sensor raw impedance differential sampling at 10-bit resolution.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-outline">
                        <span className="material-symbols-outlined text-[16px]">sensors</span>
                        <span className="font-label-caps text-label-caps text-[10px]">ADC1_CH4</span>
                      </div>
                    </div>
                    {/* Stage 02 */}
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest/80 flex flex-col justify-between h-44">
                      <div>
                        <span className="font-label-caps text-label-caps text-outline">STAGE // 02</span>
                        <div className="font-label-sub text-label-sub text-primary mt-1 font-bold">ESP32 Core</div>
                        <p className="font-body-md text-body-md text-on-surface-variant text-xs mt-2">
                          FreeRTOS dual-core task segregation, DMA circular buffer, BLE 5.2 GATT serialization.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-outline">
                        <span className="material-symbols-outlined text-[16px]">developer_board</span>
                        <span className="font-label-caps text-label-caps text-[10px]">FreeRTOS Core 0</span>
                      </div>
                    </div>
                    {/* Stage 03 */}
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest/80 flex flex-col justify-between h-44">
                      <div>
                        <span className="font-label-caps text-label-caps text-outline">STAGE // 03</span>
                        <div className="font-label-sub text-label-sub text-primary mt-1 font-bold">Transport Layer</div>
                        <p className="font-body-md text-body-md text-on-surface-variant text-xs mt-2">
                          Low-latency WebSocket & MQTT Broker with binary payload encoding.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-outline">
                        <span className="material-symbols-outlined text-[16px]">swap_calls</span>
                        <span className="font-label-caps text-label-caps text-[10px]">QoS 1 • 80ms Ping</span>
                      </div>
                    </div>
                    {/* Stage 04 */}
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest/80 flex flex-col justify-between h-44">
                      <div>
                        <span className="font-label-caps text-label-caps text-outline">STAGE // 04</span>
                        <div className="font-label-sub text-label-sub text-primary mt-1 font-bold">Flutter Client</div>
                        <p className="font-body-md text-body-md text-on-surface-variant text-xs mt-2">
                          BLoC Stream Provider feeding high-refresh 120 FPS Impeller canvas curves.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-outline">
                        <span className="material-symbols-outlined text-[16px]">phone_iphone</span>
                        <span className="font-label-caps text-label-caps text-[10px]">Impeller Engine</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Inline Static Waveform Telemetry Visualizer (Vector Data Visualization) */}
                <div className="mt-space-md p-space-sm rounded-lg bg-surface-container-lowest/60">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-label-caps text-label-caps text-outline">DMA BUFFER WAVEFORM READOUT (60S RUNTIME)</span>
                    <span className="font-label-caps text-label-caps text-primary">FLOW RATE FLUCTUATION 4.82 L/M AVG</span>
                  </div>
                  <div className="w-full h-16 relative overflow-hidden">
                    <svg className="w-full h-full text-secondary" fill="none" preserveAspectRatio="none" stroke="currentColor" viewBox="0 0 400 60">
                      <path d="M0,35 Q20,10 40,32 T80,45 T120,20 T160,28 T200,48 T240,15 T280,30 T320,40 T360,22 T400,32" strokeLinecap="round" strokeWidth="1.75" vectorEffect="non-scaling-stroke"></path>
                      <path d="M0,35 Q20,10 40,32 T80,45 T120,20 T160,28 T200,48 T240,15 T280,30 T320,40 T360,22 T400,32 L400,60 L0,60 Z" fill="currentColor" fillOpacity="0.08"></path>
                    </svg>
                  </div>
                </div>
              </div>
              {/* Real-Time Telemetry Readout Console (4 Cols) */}
              <div className="lg:col-span-4 p-space-lg rounded-xl bg-surface-container flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-space-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                      <span className="font-label-sub text-label-sub text-primary font-bold">NODE STATUS // ACTIVE</span>
                    </div>
                    <span className="font-label-caps text-label-caps text-outline">ESP32-WROOM-32D</span>
                  </div>
                  {/* Metric Readouts List */}
                  <div className="space-y-space-sm mt-space-md">
                    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline text-[18px]">water_drop</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">FLOW RATE</span>
                      </div>
                      <span className="font-label-sub text-label-sub font-bold text-primary">4.82 L/min</span>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline text-[18px]">compress</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">PIPE PRESSURE</span>
                      </div>
                      <span className="font-label-sub text-label-sub font-bold text-primary">2.40 BAR</span>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline text-[18px]">timer</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">P99 LATENCY</span>
                      </div>
                      <span className="font-label-sub text-label-sub font-bold text-primary">18 ms</span>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline text-[18px]">wifi_tethering</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">BLE RSSI</span>
                      </div>
                      <span className="font-label-sub text-label-sub font-bold text-primary">-54 dBm</span>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-outline text-[18px]">sync_problem</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">FRAME JANK</span>
                      </div>
                      <span className="font-label-sub text-label-sub font-bold text-primary">0 DROPS / 60 MIN</span>
                    </div>
                  </div>
                </div>
                {/* Terminal Signature Footer */}
                <div className="pt-space-md mt-space-md flex items-center justify-between text-outline font-label-caps text-label-caps">
                  <span>COM PORT: /DEV/TTYUSB0</span>
                  <span>BAUD: 115200 8N1</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: CROSS-NAVIGATION TEASERS */}
          <section className="w-full px-gutter md:px-margin pb-space-xl">
            <div className="flex items-center justify-between mb-space-md">
              <span className="font-label-caps text-label-caps text-outline uppercase tracking-widest">
                SYSTEM COMPONENT INDEX // EXPLORE DOSSIER
              </span>
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                ARCHITECT PORTFOLIO
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              {/* Teaser 01: Featured Projects */}
              <Link href="/projects" className="group relative p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-label-caps text-label-caps text-outline uppercase">INDEX // 02</span>
                    <h3 className="font-headline-md text-headline-md text-primary mt-1 group-hover:text-primary-fixed-dim transition-colors">
                      FEATURED PROJECTS
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-high group-hover:bg-primary group-hover:text-on-primary text-primary flex items-center justify-center transition-all duration-200">
                    <span className="material-symbols-outlined text-[20px]">arrow_outward</span>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-secondary mt-space-md max-w-md">
                  Deep-dive case studies into the PDAM Municipal Water Telemetry Suite, Smart Irrigation Gateway, and Bio-Sensing Wellness Mobile Client.
                </p>
                <div className="flex flex-wrap gap-2 mt-space-lg">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    IOT TELEMETRY
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    MUNICIPAL WATER
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    HEALTH SYSTEMS
                  </span>
                </div>
              </Link>
              {/* Teaser 02: Capabilities & Tools */}
              <Link href="/capabilities" className="group relative p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-label-caps text-label-caps text-outline uppercase">INDEX // 03</span>
                    <h3 className="font-headline-md text-headline-md text-primary mt-1 group-hover:text-primary-fixed-dim transition-colors">
                      CAPABILITIES & TOOLS
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-high group-hover:bg-primary group-hover:text-on-primary text-primary flex items-center justify-center transition-all duration-200">
                    <span className="material-symbols-outlined text-[20px]">arrow_outward</span>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-secondary mt-space-md max-w-md">
                  Microcontroller protocols, custom hardware HAL, multi-isolate state machines, Impeller graphics shaders, and enterprise cloud broker stacks.
                </p>
                <div className="flex flex-wrap gap-2 mt-space-lg">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    FREERTOS / C++
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    FLUTTER / DART
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase">
                    MQTT / REST / WEBSOCKET
                  </span>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* CUSTOM GRAND FOOTER FOR HOMEPAGE */}
      <footer className="w-full bg-surface-container-lowest pt-space-md pb-space-xl px-gutter md:px-margin">
        <div className="w-full rounded-2xl md:rounded-3xl bg-surface-container-low border border-outline-variant/40 p-space-md md:p-space-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-space-lg lg:gap-x-space-lg items-start">
            <div className="lg:col-span-8">
              <h2 className="font-headline-lg md:text-[68px] lg:text-[76px] md:leading-[1.0] text-primary uppercase tracking-tight select-none">
                LET'S CREATE<br />
                SOMETHING <span className="text-primary font-normal align-middle inline-block text-[32px] md:text-[44px]">✦</span><br />
                EXTRAORDINARY
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-center space-y-space-sm pt-2 lg:pt-3 lg:border-l border-outline-variant/30 lg:pl-space-lg">
              <a className="flex items-center gap-2.5 text-on-surface-variant hover:text-primary transition-colors text-[13px] md:text-body-md font-label-sub" href="mailto:hisyamfaiz307@gmail.com">
                <span className="material-symbols-outlined text-[18px] text-outline">mail</span>
                <span>hisyamfaiz307@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-on-surface-variant text-[13px] md:text-body-md font-label-sub">
                <span className="material-symbols-outlined text-[18px] text-outline">location_on</span>
                <span>Malang, East Java, Indonesia (GMT+7)</span>
              </div>
              <a className="flex items-center gap-2.5 text-on-surface-variant hover:text-primary transition-colors text-[13px] md:text-body-md font-label-sub" href="https://nauvalfaiz-portfolio.vercel.app" rel="noopener noreferrer" target="_blank">
                <span className="material-symbols-outlined text-[18px] text-outline">language</span>
                <span>https://nauvalfaiz-portfolio.vercel.app</span>
              </a>
            </div>
          </div>
          <div className="mt-space-xl pt-space-md flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <p className="text-on-surface-variant text-body-md max-w-lg leading-relaxed font-body-md">
              I'm currently available for freelance mobile engineering, native SDK development, and contract architecture.
            </p>
            <div className="shrink-0">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-space-lg py-3.5 rounded-full bg-primary text-on-primary font-label-sub text-label-sub uppercase font-bold tracking-wider hover:bg-primary-fixed-dim hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-primary/10">
                <span>LET'S WORK TOGETHER</span>
                <span className="material-symbols-outlined text-[18px]">north_east</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-space-lg pt-space-sm flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left text-outline font-label-caps text-label-caps">
          <div className="uppercase">© 2025 NAUVAL FAIZ LUTHF HISYAM. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-space-md">
            <a className="hover:text-primary transition-colors" href="https://linkedin.com/in/nauvalfaizluthfhisyam" rel="noopener noreferrer" target="_blank">LINKEDIN</a>
            <a className="hover:text-primary transition-colors" href="https://github.com/NauvalFaiz" rel="noopener noreferrer" target="_blank">GITHUB</a>
            <a className="hover:text-primary transition-colors" href="https://dribbble.com" rel="noopener noreferrer" target="_blank">DRIBBBLE</a>
            <a className="hover:text-primary transition-colors" href="https://instagram.com" rel="noopener noreferrer" target="_blank">INSTAGRAM</a>
          </div>
        </div>
      </footer>
    </>
  );
}