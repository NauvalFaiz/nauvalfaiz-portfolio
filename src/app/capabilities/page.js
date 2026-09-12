import Link from "next/link";
import Image from "next/image";
import { SiHtml5, SiPhp, SiKotlin, SiLaravel, SiDart, SiFlutter, SiSwift, SiFigma, SiJira, SiNotion, SiGithub, SiVercel, SiFirebase, SiSupabase } from "react-icons/si";
import { FaJava, FaFrog, FaGithubSquare } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { GITHUB_USERNAME } from "@/data/portfolioData";
import Navbar from "@/components/ui/Navbar";

export const metadata = {
  title: "Capabilities & Tools - Nauval Faiz",
  description: "Capabilities, languages, tools, and active repositories.",
};

export default async function CapabilitiesPage() {
  let repos = [];
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=3`, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    if (res.ok) {
      repos = await res.json();
    }
  } catch (error) {
    console.error("Error fetching github repos:", error);
  }

  return (
    <>
      <Navbar />

      <main className="w-full pt-20 bg-surface-container-lowest min-h-screen">
        <div className="flex flex-col w-full">
          {/* ATMOSPHERIC GLOW CONES & OVERLAYS */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-secondary/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>
            <div className="absolute top-[420px] left-[-100px] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none -z-10"></div>
            
            {/* SECTION 1: EDITORIAL PAGE HEADER */}
            <section className="w-full px-gutter md:px-margin pt-10 pb-space-lg">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b-0 pb-space-md">
                <div className="max-w-4xl">
                  <div className="flex items-center gap-space-xs mb-space-sm">
                    <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                    <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.25em]">SYSTEM EXPERTISE // 03</span>
                    <span className="text-outline text-label-caps font-label-caps px-1">/</span>
                    <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">ENGINEERING INDEX</span>
                  </div>
                  <h1 className="font-display-hero text-headline-lg md:text-display-hero tracking-normal text-primary uppercase leading-none">
                    CORE CAPABILITIES<br/>& TOOLS
                  </h1>
                </div>
                <div className="max-w-md pb-2">
                  <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
                    A disciplined engineering methodology spanning cross-platform mobile frameworks, design systems, and embedded hardware telemetry.
                  </p>
                  <div className="flex items-center gap-space-md mt-space-md">
                    <div className="flex items-center gap-1.5 font-label-caps text-label-caps text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] text-primary">terminal</span>
                      <span>120 FPS SPEC</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-label-caps text-label-caps text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] text-primary">memory</span>
                      <span>BLE 5.2 VERIFIED</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-label-caps text-label-caps text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                      <span>DART 3.4 READY</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: CODED CAPABILITIES LAYOUT (From Image) */}
            <section className="w-full px-gutter md:px-margin mb-space-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
                
                {/* LEFT COLUMN: CORE CAPABILITIES */}
                <div>
                  <div className="border-b border-surface-container-highest pb-3 mb-6">
                    <h2 className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                      CORE CAPABILITIES
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                    {/* Capability 1 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">draw</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">UI/UX DESIGN</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Crafting intuitive, user-centered interfaces that drive engagement and delight.
                        </p>
                      </div>
                    </div>
                    {/* Capability 2 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">desktop_windows</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">WEB DESIGN</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Designing responsive, modern websites that communicate brand and purpose.
                        </p>
                      </div>
                    </div>
                    {/* Capability 3 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">auto_awesome</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">BRANDING</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Building visual identities that connect, inspire, and leave a lasting impression.
                        </p>
                      </div>
                    </div>
                    {/* Capability 4 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">touch_app</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">INTERACTION DESIGN</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Creating smooth, meaningful interactions that enhance the user experience.
                        </p>
                      </div>
                    </div>
                    {/* Capability 5 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">layers</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">DESIGN SYSTEMS</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Building scalable design systems that ensure consistency and efficiency.
                        </p>
                      </div>
                    </div>
                    {/* Capability 6 */}
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-[28px] text-outline font-light shrink-0">deployed_code</span>
                      <div>
                        <h3 className="font-label-sub text-label-sub text-primary uppercase font-bold mb-1.5">PROTOTYPING</h3>
                        <p className="font-body-md text-[13px] leading-relaxed text-on-surface-variant">
                          Turning ideas into interactive prototypes to validate and accelerate solutions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: TOOLS & CERTIFICATIONS */}
                <div className="flex flex-col gap-6">
                  
                  {/* Languages Box */}
                  <div>
                    <h2 className="font-label-caps text-[12px] uppercase text-secondary tracking-widest mb-3 ml-1">
                      LANGUAGES & FRAMEWORKS
                    </h2>
                    <div className="bg-surface-container-high/40 rounded-xl p-6 border border-surface-container-highest">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiHtml5 className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">HTML</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiPhp className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">PHP</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><FaJava className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Java</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiKotlin className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Kotlin</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiLaravel className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Laravel</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiDart className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Dart</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiFlutter className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Flutter</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><FaFrog className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Dart Frog</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiSwift className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Swift UI</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tools Box */}
                  <div>
                    <h2 className="font-label-caps text-[12px] uppercase text-secondary tracking-widest mb-3 ml-1">
                      TOOLS & PLATFORMS
                    </h2>
                    <div className="bg-surface-container-high/40 rounded-xl p-6 border border-surface-container-highest">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiFigma className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Figma</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><VscVscode className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">VS Code</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiJira className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Jira</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiNotion className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Notion</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiGithub className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">GitHub</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><FaGithubSquare className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">GitHub Desktop</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiVercel className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Vercel</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiFirebase className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Firebase</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center font-bold text-[12px] text-primary"><SiSupabase className="text-[16px]" /></div>
                          <span className="font-body-md text-[13px] text-on-surface-variant">Supabase</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Certifications Box */}
                  <div>
                    <h2 className="font-label-caps text-[12px] uppercase text-secondary tracking-widest mb-3 ml-1">
                      CERTIFICATIONS & EDUCATION
                    </h2>
                    <div className="bg-surface-container-high/40 rounded-xl p-5 border border-surface-container-highest flex flex-col gap-4">
                      {/* Cert 1 */}
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[20px] text-primary">verified</span>
                        </div>
                        <div className="flex flex-col pt-0.5">
                          <span className="font-label-sub text-sm text-primary mb-0.5">Google UX Design Professional Certificate</span>
                          <span className="font-body-md text-[12px] text-outline">Coursera • 2022</span>
                        </div>
                      </div>
                      <div className="h-px w-full bg-surface-container-highest"></div>
                      {/* Cert 2 */}
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[20px] text-primary">school</span>
                        </div>
                        <div className="flex flex-col pt-0.5">
                          <span className="font-label-sub text-sm text-primary mb-0.5">Bachelor of Design / Software Engineering</span>
                          <span className="font-body-md text-[12px] text-outline">SMK Telkom Malang • 2024 - 2027</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION 5: CODE & REPOSITORIES REPERTOIRE */}
            <section className="w-full px-gutter md:px-margin pb-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-space-sm mb-space-md">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="font-label-caps text-label-caps uppercase text-secondary">SOURCE PIPELINE // OPEN ECOSYSTEM</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-primary uppercase">CODE & REPOSITORIES</h2>
                </div>
                <div className="flex items-center gap-space-sm">
                  <a className="inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors font-label-sub text-label-sub text-on-surface" href="https://github.com" rel="noopener noreferrer" target="_blank">
                    <span>VIEW GITHUB ORGANIZATIONS</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                
                {repos.length > 0 ? repos.map((repo) => (
                  <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="p-space-lg rounded-xl bg-surface-container hover:bg-surface-container-high transition-all duration-300 flex flex-col justify-between group shadow-lg">
                    <div>
                      <div className="flex items-center justify-between pb-space-sm">
                        <div className="flex items-center gap-2 font-label-caps text-label-caps text-outline">
                          <span className="material-symbols-outlined text-[18px]">folder_open</span>
                          <span>{repo.language ? repo.language.toUpperCase() : "PUBLIC REPO"}</span>
                        </div>
                        <div className="flex items-center gap-1 font-label-caps text-label-caps text-primary bg-surface-container-highest px-2 py-0.5 rounded-full">
                          <span className="material-symbols-outlined text-[14px]">star</span>
                          <span>{repo.stargazers_count || 0}</span>
                        </div>
                      </div>
                      <h5 className="font-headline-md text-[20px] text-primary mt-2 font-bold group-hover:text-primary-fixed-dim transition-colors break-words line-clamp-1">
                        {repo.name}
                      </h5>
                      <p className="font-body-md text-[13px] text-on-surface-variant mt-2 leading-relaxed line-clamp-3">
                        {repo.description || "Tidak ada deskripsi untuk repositori ini."}
                      </p>
                    </div>
                    <div className="pt-space-md mt-space-md border-t border-surface-container-highest">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-secondary"></span>
                          <span className="font-label-caps text-[11px] uppercase text-secondary">{repo.language || "Other"}</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                          <span className="material-symbols-outlined text-[16px]">terminal</span>
                        </div>
                      </div>
                    </div>
                  </a>
                )) : (
                  <div className="col-span-3 py-10 text-center font-label-caps text-label-caps text-outline border border-surface-container-highest border-dashed rounded-xl">
                    MENGAMBIL DATA REPOSITORI...
                  </div>
                )}

              </div>
            </section>

            {/* SECTION 6: TRANSMISSION CALLOUT DUAL-COLUMN CARD */}
            <section className="w-full px-gutter md:px-margin pb-space-xl">
              <div className="p-space-lg md:p-space-xl rounded-xl bg-surface-container flex flex-col md:flex-row items-center justify-between gap-space-lg shadow-2xl relative overflow-hidden">
                <div className="absolute -right-16 -top-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="max-w-xl">
                  <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">NEXT HORIZON</span>
                  <h3 className="font-headline-lg text-headline-lg text-primary uppercase mt-1 leading-none">
                    READY TO ENGINEER REMARKABLE INTERFACES?
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-3">
                    Open for architectural consulting, contract cross-platform mobile leadership, and bespoke design engineering engagements worldwide.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-space-sm shrink-0 w-full md:w-auto">
                  <Link href="/contact" className="w-full sm:w-auto inline-flex items-center justify-center px-space-lg py-3.5 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim hover:scale-[1.02] transition-all">
                    <span>INITIATE TRANSMISSION</span>
                    <span className="material-symbols-outlined text-[16px] ml-2">north_east</span>
                  </Link>
                  <a className="w-full sm:w-auto inline-flex items-center justify-center px-space-md py-3.5 rounded-full bg-surface-container-high text-on-surface font-label-sub text-label-sub hover:bg-surface-bright transition-all" href="https://github.com" rel="noopener noreferrer" target="_blank">
                    <span>EXPLORE GITHUB</span>
                  </a>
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
