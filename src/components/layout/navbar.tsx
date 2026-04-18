"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Plus } from "lucide-react";

const navLinks = [
  { href: "/", label: "Browse" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/progress", label: "Progress" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-[#faf9f6]/92 backdrop-blur-xl border-b border-black/[.04]">
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between h-[60px]">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-[#1a1917] rounded-[9px] flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-bold text-[#1a1917] tracking-tight">
              Benchmark Coach
            </span>
          </Link>
          <div className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-semibold tracking-[.08em] uppercase py-5 transition-colors ${
                    isActive
                      ? "text-[#1a1917] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[1.5px] after:bg-[#1a1917]"
                      : "text-[#8a8680] hover:text-[#4a4843]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <Link
            href="/benchmark/new"
            className="flex items-center gap-1.5 bg-[#1a1917] hover:bg-[#333] text-white text-xs font-semibold tracking-[.03em] px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            NEW BENCHMARK
          </Link>
          <div className="w-8 h-8 bg-gradient-to-br from-[#e8a0b4] to-[#8b84ff] rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <span className="text-[10px] font-bold text-white">YZ</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
