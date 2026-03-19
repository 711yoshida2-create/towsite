/**
 * TOW Navigation Component
 * Design: Editorial Motion — Charcoal × White × Vermillion
 * Transparent on hero, solid on scroll
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { label: "WORKS", href: "/works" },
  { label: "PROMOTION", href: "/promotion" },
  { label: "REAL ENTERTAINMENT", href: "/real-entertainment" },
  { label: "MAGAZINE", href: "/magazine" },
  { label: "NEWS", href: "/news" },
  { label: "COMPANY", href: "/company" },
  { label: "IR", href: "/ir" },
  { label: "RECRUIT", href: "/careers" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isTransparent = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          isTransparent
            ? "bg-transparent"
            : "bg-white/98 backdrop-blur-sm border-b border-[oklch(0.92_0.003_285)]"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/">
              <img src="/tow-logo.png" alt="TOW" className="h-8 lg:h-10 w-auto" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`font-display text-[0.7rem] font-700 tracking-widest transition-colors link-underline ${
                      isTransparent
                        ? "text-white/80 hover:text-white"
                        : location === item.href
                        ? "text-[oklch(0.58_0.22_25)]"
                        : "text-[oklch(0.22_0.008_285)] hover:text-[oklch(0.58_0.22_25)]"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Contact + Mobile Menu */}
            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="hidden lg:inline-flex items-center gap-1.5 text-[0.65rem] font-display font-700 tracking-widest px-4 py-2 bg-[oklch(0.58_0.22_25)] text-white transition-all duration-200 hover:opacity-90"
              >
                お仕事のご依頼はこちら
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden p-2 transition-colors ${
                  isTransparent ? "text-white" : "text-[oklch(0.22_0.008_285)]"
                }`}
                aria-label="メニュー"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[oklch(0.22_0.008_285)] transition-all duration-400 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-center h-full px-8 pt-20">
          {navItems.map((item, i) => (
            <Link key={item.href} href={item.href}>
              <div
                className="flex items-center justify-between py-5 border-b border-white/10 group"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className="font-display text-2xl font-800 text-white tracking-tight">
                  {item.label}
                </span>
                <ChevronRight size={20} className="text-white/40 group-hover:text-[oklch(0.58_0.22_25)] transition-colors" />
              </div>
            </Link>
          ))}
          <a
            href="#contact"
            className="mt-8 inline-flex items-center justify-center gap-2 py-4 bg-[oklch(0.58_0.22_25)] text-white font-display text-sm font-700 tracking-widest hover:opacity-90 transition-opacity"
          >
            お仕事のご依頼はこちら
          </a>
        </div>
      </div>
    </>
  );
}
