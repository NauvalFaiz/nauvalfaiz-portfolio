"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import BorderGlow from "@/components/ui/border-glow";
import { GITHUB_USERNAME } from "@/data/portfolioData";

export default function ProjectSection() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [
      Autoplay({
        delay: 2500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);
  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
        );
        if (!response.ok) throw new Error("Gagal terhubung ke API GitHub.");
        const data = await response.json();
        setRepos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchGitHubRepos();
  }, []);

  return (
    <section
      id="project"
      className="w-full max-w-6xl p-6 md:p-12 py-20 border-t border-zinc-900/60 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 tracking-tight">
            {GITHUB_USERNAME}'s Repositories
          </h2>
          <p className="text-zinc-400 mt-2">
            Project publik terbaru yang berputar otomatis via GitHub API
          </p>
        </div>

        {!loading && !error && repos.length > 0 && (
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={scrollPrev}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-zinc-800 bg-[#120F17]/60 text-zinc-400 hover:text-zinc-50 hover:border-zinc-600 hover:bg-[#120F17] transition-all active:scale-95"
            >
              ←
            </button>
            <button
              onClick={scrollNext}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-zinc-800 bg-[#120F17]/60 text-zinc-400 hover:text-zinc-50 hover:border-zinc-600 hover:bg-[#120F17] transition-all active:scale-95"
            >
              →
            </button>
          </div>
        )}
      </div>

      {loading && (
        <div className="text-center text-zinc-400 text-lg animate-pulse py-12">
          Sedang memuat komidi putar repositori...
        </div>
      )}
      {error && (
        <div className="text-center text-red-400 bg-red-950/20 border border-red-900/50 p-4 rounded-xl max-w-md mx-auto">
          🛑 {error}
        </div>
      )}

      {!loading && !error && (
        <div
          className="embla overflow-hidden cursor-grab active:cursor-grabbing"
          ref={emblaRef}
        >
          <div className="embla__container flex gap-6">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
              >
                {/* Perbaikan: Menambahkan overflow-hidden dan isolate pada className BorderGlow */}
                <BorderGlow
                  animated={true}
                  glowColor="270 100 60"
                  glowIntensity={1.2}
                  borderRadius={20}
                  backgroundColor="transparent"
                  colors={["#38bdf8", "#a855f7", "#ec4899"]}
                  className="w-full h-full flex overflow-hidden isolate"
                >
                  {/* Perbaikan: Mengganti rounded-[inherit] ke rounded-[20px] untuk pemotongan presisi */}
                  <div className="flex flex-col justify-between w-full min-h-80 p-6 bg-[#120F17]/90 backdrop-blur-md rounded-[20px] overflow-hidden">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <h3
                          className="text-xl font-bold text-zinc-50 tracking-wide truncate max-w-[75%]"
                          title={repo.name}
                        >
                          {repo.name}
                        </h3>
                        <div className="flex items-center gap-3 text-zinc-400">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-sky-400 transition-colors text-base"
                              title="Live Demo"
                            >
                              🔗
                            </a>
                          )}
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-purple-400 transition-colors font-mono font-bold text-sm"
                            title="Lihat Kode"
                          >
                            {"</>"}
                          </a>
                        </div>
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed line-clamp-4">
                        {repo.description ||
                          "Tidak ada deskripsi tertulis untuk project ini. Buka repositori untuk info selengkapnya."}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-zinc-800/60">
                      {repo.language ? (
                        <span className="inline-block bg-sky-950/40 text-sky-400 border border-sky-900/60 text-xs px-3 py-1.5 rounded-md font-medium">
                          {repo.language}
                        </span>
                      ) : (
                        <span className="inline-block bg-zinc-900 text-zinc-500 text-xs px-3 py-1.5 rounded-md font-medium">
                          Other / Docs
                        </span>
                      )}
                    </div>
                  </div>
                </BorderGlow>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
