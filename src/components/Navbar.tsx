"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-green/20 to-cyber-blue/20 border border-cyber-green/30 flex items-center justify-center group-hover:border-cyber-green/60 transition-colors">
              <span className="text-xl">🔒</span>
            </div>
            <div>
              <span className="text-lg font-bold text-white">
                Cyber<span className="text-cyber-green">Formation</span>
              </span>
              <p className="text-[10px] text-slate-500 -mt-1">Apprends la cybersécurité</p>
            </div>
          </Link>

          <div className="hidden sm:flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "text-cyber-green"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Accueil
            </Link>
            <Link
              href="/cours"
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith("/cours")
                  ? "text-cyber-green"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Cours
            </Link>
            <Link
              href="/progression"
              className={`text-sm font-medium transition-colors ${
                pathname === "/progression"
                  ? "text-cyber-green"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Ma Progression
            </Link>
          </div>

          {/* Mobile menu */}
          <div className="flex sm:hidden items-center gap-4">
            <Link href="/" className={`text-xs ${pathname === "/" ? "text-cyber-green" : "text-slate-400"}`}>🏠</Link>
            <Link href="/cours" className={`text-xs ${pathname.startsWith("/cours") ? "text-cyber-green" : "text-slate-400"}`}>📚</Link>
            <Link href="/progression" className={`text-xs ${pathname === "/progression" ? "text-cyber-green" : "text-slate-400"}`}>📊</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
