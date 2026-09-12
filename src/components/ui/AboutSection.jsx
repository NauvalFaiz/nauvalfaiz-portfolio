"use client";
import LogoLoop from "@/components/ui/logo-loop";

export default function AboutSection({ techLogos }) {
  return (
    <section
      id="about"
      className="w-full max-w-6xl p-6 md:p-12 py-20 border-t border-zinc-800 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* KIRI: Narasi & Statistik */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-white rounded-none"></div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">
                About Me
              </h2>
            </div>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-light">
              Perjalanan saya di dunia teknologi dimulai dari rasa penasaran
              yang mendalam tentang bagaimana sebuah aplikasi bekerja di balik
              layar. Saat ini, saya fokus menjembatani celah antara performa
              native aplikasi mobile dengan interaksi web yang mulus dan
              responsif.
            </p>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-light">
              Saya sangat bersemangat dalam membangun ekosistem aplikasi yang
              aksesibel, berpeforma tinggi, dan mampu menyelesaikan masalah
              nyata. Baik itu merancang arsitektur state management yang
              scalable di Flutter maupun memperhalus animasi antarmuka demi
              kenyamanan pengguna.
            </p>
          </div>

          {/* Statistik Minimalis */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-none p-6">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                3+
              </h3>
              <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest">
                Years Experience
              </p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-none p-6">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                50+
              </h3>
              <p className="text-zinc-500 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest">
                Projects Delivered
              </p>
            </div>
          </div>
        </div>

        {/* KANAN: Mockup Frame Mobile + Kode Flutter */}
        <div className="lg:col-span-6 w-full flex flex-col justify-between gap-6 items-center lg:items-end">
          {/* FRAME DEVICE MOBILE */}
          <div className="relative w-full max-w-85 h-130 rounded-none border-4 border-zinc-700 bg-black shadow-2xl p-4 overflow-hidden group flex flex-col">
            {/* Area Layar HP (Scrollable Editor) */}
            <div className="w-full h-full font-mono text-[11px] md:text-xs text-zinc-400 overflow-y-auto pr-1 pt-2 space-y-1 select-none scrollbar-thin scrollbar-thumb-zinc-800">
              <div>
                <span className="text-zinc-300">import</span>{" "}
                <span className="text-zinc-500">
                  'package:flutter/material.dart'
                </span>
                ;
              </div>
              <div className="text-zinc-600">// Identity Widget Profile</div>

              <div className="pt-2">
                <span className="text-zinc-300">class</span>{" "}
                <span className="text-white">NauvalFaiz</span>{" "}
                <span className="text-zinc-300">extends</span>{" "}
                <span className="text-white">StatelessWidget</span> &#123;
              </div>

              <div className="pl-4">
                <span className="text-zinc-300">const</span>{" "}
                <span className="text-white">NauvalFaiz</span>(&#123;
                <span className="text-white">super</span>.key&#125;);
              </div>

              <div className="pl-4 pt-2">
                <span className="text-zinc-500">@override</span>
              </div>

              <div className="pl-4">
                <span className="text-white">Widget</span>{" "}
                <span className="text-zinc-300">build</span>(
                <span className="text-white">BuildContext</span> context)
                &#123;
              </div>

              <div className="pl-8">
                <span className="text-zinc-300">return</span>{" "}
                <span className="text-white">DeveloperProfile</span>(
              </div>

              {/* Properti Data Diri */}
              <div className="pl-12">
                name: <span className="text-zinc-500">'Nauval Faiz'</span>,
              </div>
              <div className="pl-12">
                role:{" "}
                <span className="text-zinc-500">
                  'Mobile & Web Developer'
                </span>
                ,
              </div>

              <div className="pl-12">
                traits: <span className="text-zinc-300">const</span> [
              </div>
              <div className="pl-16 text-zinc-500">
                'Pragmatic', 'Creative', 'Curious'
              </div>
              <div className="pl-12">],</div>

              <div className="pl-12">
                focus:{" "}
                <span className="text-zinc-500">
                  'High Performance Apps'
                </span>
                ,
              </div>

              <div className="pl-12">
                hobbies: <span className="text-zinc-300">const</span> [
              </div>
              <div className="pl-16 text-zinc-500">
                'Open Source', 'UI/UX Exploration'
              </div>
              <div className="pl-12">],</div>

              <div className="pl-12">
                status:{" "}
                <span className="text-zinc-500">
                  'Looking for challenges'
                </span>
                ,
              </div>

              {/* Tombol Aksi Kerja Sama */}
              <div className="pl-12">
                onActionPressed: () <span className="text-zinc-300">=&gt;</span>{" "}
                <span className="text-white">solveProblem</span>(),
              </div>

              <div className="pl-8">);</div>
              <div className="pl-4">&#125;</div>

              {/* Fungsi Logika */}
              <div className="pl-4 pt-3">
                <span className="text-white">void</span>{" "}
                <span className="text-white">solveProblem</span>() &#123;
              </div>
              <div className="pl-8">
                <span className="text-white">final</span> app ={" "}
                <span className="text-white">Flutter</span>.
                <span className="text-white">build</span>();
              </div>
              <div className="pl-8">
                traits.<span className="text-white">forEach</span>((t){" "}
                <span className="text-zinc-300">=&gt;</span> app.
                <span className="text-white">apply</span>(t));
              </div>
              <div className="pl-4">&#125;</div>

              <div>&#125;</div>
            </div>
          </div>

          {/* Logo Loop ditempatkan di bawah agar selaras */}
          <div className="w-full max-w-[340px] lg:max-w-full bg-zinc-900 border border-zinc-800 rounded-none p-4">
            <LogoLoop
              logos={techLogos}
              speed={40}
              direction="left"
              logoHeight={32}
              gap={40}
              fadeOut={true}
              fadeOutColor="#000000"
              scaleOnHover={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
