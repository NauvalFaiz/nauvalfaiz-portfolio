"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "01 // OVERVIEW", href: "/" },
    { name: "02 // FEATURED PROJECTS", href: "/projects" },
    { name: "03 // CAPABILITIES & TOOLS", href: "/capabilities" },
    { name: "04 // CONTACT & TRANSMISSION", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      <div className="h-20 w-full px-gutter md:px-margin flex items-center justify-between gap-space-md">
        
        {/* LOGO AREA */}
        <div className="flex items-center gap-space-md shrink-0">
          <Link href="/" className="flex items-center gap-space-sm group">
            <span className="font-headline-md text-headline-md tracking-wider text-primary group-hover:text-primary-fixed-dim transition-colors">
              NF.
            </span>
          </Link>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="hidden xl:flex items-center gap-space-lg">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative group font-label-sub text-label-sub transition-colors py-1 ${
                  isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.name}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300 origin-left ${
                    isActive ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>
            );
          })}
        </nav>

        {/* CTA AREA */}
        <div className="flex items-center gap-space-sm shrink-0">
          <Link
            href="/contact#contact-section"
            className="hidden md:inline-flex items-center justify-center px-space-md py-2.5 rounded-full bg-primary text-on-primary font-label-sub text-label-sub hover:bg-primary-fixed-dim hover:scale-[1.02] transition-all duration-200"
          >
            LET'S TALK ↗
          </Link>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 xl:hidden">
            <span className="material-symbols-outlined text-on-primary text-[18px]">menu</span>
          </div>
        </div>

      </div>
    </header>
  );
}