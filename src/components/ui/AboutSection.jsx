"use client";
import LogoLoop from "@/components/ui/logo-loop";

export default function AboutSection({ techLogos }) {
  return (
    <section
      id="about"
      className="w-full max-w-6xl p-6 md:p-12 py-20 border-t border-zinc-900/60 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* KIRI: Narasi & Statistik */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-sky-500 rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
                About Me
              </h2>
            </div>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              Perjalanan saya di dunia teknologi dimulai dari rasa penasaran
              yang mendalam tentang bagaimana sebuah aplikasi bekerja di balik
              layar. Saat ini, saya fokus menjembatani celah antara performa
              native aplikasi mobile dengan interaksi web yang mulus dan
              responsif.
            </p>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              Saya sangat bersemangat dalam membangun ekosistem aplikasi yang
              aksesibel, berpeforma tinggi, dan mampu menyelesaikan masalah
              nyata. Baik itu merancang arsitektur state management yang
              scalable di Flutter maupun memperhalus animasi antarmuka demi
              kenyamanan pengguna.
            </p>
          </div>

          {/* Statistik Minimalis */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-[#120F17]/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-3xl md:text-4xl font-extrabold bg-linear-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                3+
              </h3>
              <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">
                Years Experience
              </p>
            </div>
            <div className="bg-[#120F17]/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-3xl md:text-4xl font-extrabold bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                50+
              </h3>
              <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1">
                Projects Delivered
              </p>
            </div>
          </div>
        </div>

        {/* KANAN: Mockup Frame Mobile + Kode Flutter */}
        <div className="lg:col-span-6 w-full flex flex-col justify-between gap-6 items-center lg:items-end">
          {/* FRAME DEVICE MOBILE */}
          <div className="relative w-full max-w-85 h-130 rounded-[40px] border-10 border-zinc-800 bg-[#0d0b11] shadow-2xl p-4 overflow-hidden group ring-1 ring-white/10 flex flex-col">
            {/* Kamera / Dynamic Island Notch */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-800 rounded-full z-20"></div>

            {/* Efek Cahaya di dalam Layar HP */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-500 pointer-events-none"></div>

            {/* Area Layar HP (Scrollable Editor) */}
            <div className="w-full h-full font-mono text-[11px] md:text-xs text-zinc-400 overflow-y-auto pr-1 pt-6 space-y-1 select-none scrollbar-thin scrollbar-thumb-zinc-800">
              <div>
                <span className="text-purple-400">import</span>{" "}
                <span className="text-emerald-400">
                  'package:flutter/material.dart'
                </span>
                ;
              </div>
              <div className="text-zinc-600">// Identity Widget Profile</div>

              <div className="pt-2">
                <span className="text-pink-400">class</span>{" "}
                <span className="text-blue-400">NauvalFaiz</span>{" "}
                <span className="text-pink-400">extends</span>{" "}
                <span className="text-blue-400">StatelessWidget</span> &#123;
              </div>

              <div className="pl-4">
                <span className="text-pink-400">const</span>{" "}
                <span className="text-blue-400">NauvalFaiz</span>(&#123;
                <span className="text-blue-400">super</span>.key&#125;);
              </div>

              <div className="pl-4 pt-2">
                <span className="text-cyan-400">@override</span>
              </div>

              <div className="pl-4">
                <span className="text-blue-400">Widget</span>{" "}
                <span className="text-yellow-400">build</span>(
                <span className="text-blue-400">BuildContext</span> context)
                &#123;
              </div>

              <div className="pl-8">
                <span className="text-pink-400">return</span>{" "}
                <span className="text-blue-400">DeveloperProfile</span>(
              </div>

              {/* Properti Data Diri */}
              <div className="pl-12">
                name: <span className="text-emerald-400">'Nauval Faiz'</span>,
              </div>
              <div className="pl-12">
                role:{" "}
                <span className="text-emerald-400">
                  'Mobile & Web Developer'
                </span>
                ,
              </div>

              <div className="pl-12">
                traits: <span className="text-pink-400">const</span> [
              </div>
              <div className="pl-16 text-emerald-400">
                'Pragmatic', 'Creative', 'Curious'
              </div>
              <div className="pl-12">],</div>

              <div className="pl-12">
                focus:{" "}
                <span className="text-emerald-400">
                  'High Performance Apps'
                </span>
                ,
              </div>

              <div className="pl-12">
                hobbies: <span className="text-pink-400">const</span> [
              </div>
              <div className="pl-16 text-emerald-400">
                'Open Source', 'UI/UX Exploration'
              </div>
              <div className="pl-12">],</div>

              <div className="pl-12">
                status:{" "}
                <span className="text-emerald-400">
                  'Looking for challenges'
                </span>
                ,
              </div>

              {/* Tombol Aksi Kerja Sama */}
              <div className="pl-12">
                onActionPressed: () <span className="text-pink-400">=&gt;</span>{" "}
                <span className="text-yellow-400">solveProblem</span>(),
              </div>

              <div className="pl-8">);</div>
              <div className="pl-4">&#125;</div>

              {/* Fungsi Logika */}
              <div className="pl-4 pt-3">
                <span className="text-blue-400">void</span>{" "}
                <span className="text-yellow-400">solveProblem</span>() &#123;
              </div>
              <div className="pl-8">
                <span className="text-blue-400">final</span> app ={" "}
                <span className="text-blue-400">Flutter</span>.
                <span className="text-yellow-400">build</span>();
              </div>
              <div className="pl-8">
                traits.<span className="text-yellow-400">forEach</span>((t){" "}
                <span className="text-pink-400">=&gt;</span> app.
                <span className="text-yellow-400">apply</span>(t));
              </div>
              <div className="pl-4">&#125;</div>

              <div>&#125;</div>
            </div>
          </div>

          {/* Logo Loop ditempatkan di bawah agar selaras */}
          <div className="w-full max-w-[340px] lg:max-w-full bg-[#120F17]/40 border border-zinc-800/50 rounded-2xl p-4 backdrop-blur-sm">
            <LogoLoop
              logos={techLogos}
              speed={40}
              direction="left"
              logoHeight={32}
              gap={40}
              fadeOut={true}
              fadeOutColor="#0d0b11"
              scaleOnHover={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
