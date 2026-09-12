"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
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
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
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
      className="w-full max-w-6xl p-6 md:p-12 py-20 border-t border-zinc-800 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight uppercase">
            {GITHUB_USERNAME}'s Repositories
          </h2>
          <p className="text-zinc-400 mt-2 font-light">
            Project publik terbaru yang berputar otomatis via GitHub API
          </p>
        </div>

        {!loading && !error && repos.length > 0 && (
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={scrollPrev}
              className="flex items-center justify-center w-12 h-12 rounded-none border border-zinc-700 bg-black text-zinc-400 hover:text-white hover:border-white transition-all active:scale-95"
            >
              ←
            </button>
            <button
              onClick={scrollNext}
              className="flex items-center justify-center w-12 h-12 rounded-none border border-zinc-700 bg-black text-zinc-400 hover:text-white hover:border-white transition-all active:scale-95"
            >
              →
            </button>
          </div>
        )}
      </div>

      {loading && (
        <div className="text-center text-zinc-400 text-lg py-12 font-light tracking-widest uppercase">
          Memuat Repositori...
        </div>
      )}
      {error && (
        <div className="text-center text-zinc-400 border border-zinc-700 p-4 rounded-none max-w-md mx-auto uppercase tracking-widest text-sm">
          Error: {error}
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
                <div className="flex flex-col justify-between w-full min-h-80 p-6 bg-zinc-900 border border-zinc-800 rounded-none overflow-hidden hover:border-zinc-500 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3
                        className="text-xl font-bold text-white tracking-wide truncate max-w-[75%]"
                        title={repo.name}
                      >
                        {repo.name}
                      </h3>
                      <div className="flex items-center gap-3 text-zinc-500">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors text-base"
                            title="Live Demo"
                          >
                            🔗
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white transition-colors font-mono font-bold text-sm"
                          title="Lihat Kode"
                        >
                          {"</>"}
                        </a>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-4 font-light">
                      {repo.description ||
                        "Tidak ada deskripsi tertulis untuk project ini."}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-800">
                    {repo.language ? (
                      <span className="inline-block border border-zinc-600 text-zinc-300 text-xs px-3 py-1.5 rounded-none font-medium uppercase tracking-widest">
                        {repo.language}
                      </span>
                    ) : (
                      <span className="inline-block border border-zinc-800 text-zinc-500 text-xs px-3 py-1.5 rounded-none font-medium uppercase tracking-widest">
                        Other / Docs
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
