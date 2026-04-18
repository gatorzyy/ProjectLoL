import Link from "next/link";
import { Search, Zap } from "lucide-react";

const categories = [
  { name: "All", count: 42 },
  { name: "Piano", count: 12 },
  { name: "Guitar", count: 9 },
  { name: "Vocals", count: 7 },
  { name: "Drums", count: 5 },
  { name: "Music Theory", count: 4 },
  { name: "Production", count: 3 },
  { name: "Violin", count: 2 },
];

const months = [
  { label: "April 2026", active: true },
  { label: "March 2026", active: false },
  { label: "February 2026", active: false },
  { label: "January 2026", active: false },
  { label: "December 2025", active: false },
  { label: "November 2025", active: false },
];

const benchmarks = [
  { id: "1", title: "Chopin Nocturne Op.9 No.2 — Hand Position", category: "Piano", duration: "4:12", comparisons: 89, keyPoints: 6, author: "JD", authorName: "JaneDoe", avgScore: 72, source: "YouTube", gradient: "from-emerald-400 to-teal-500" },
  { id: "2", title: "Fingerstyle Basics — Travis Picking", category: "Guitar", duration: "5:30", comparisons: 156, keyPoints: 4, author: "MK", authorName: "MikeK", avgScore: 58, source: "GDrive", gradient: "from-blue-400 to-cyan-500" },
  { id: "3", title: "Breath Control for Belting", category: "Vocals", duration: "3:15", comparisons: 203, keyPoints: 5, author: "FG", authorName: "FitGuru", avgScore: 65, source: "YouTube", gradient: "from-amber-400 to-orange-500" },
  { id: "4", title: "Paradiddle Rudiment — Proper Stick Grip", category: "Drums", duration: "2:45", comparisons: 37, keyPoints: 3, author: "CK", authorName: "ChefKim", avgScore: 68, source: "Link", gradient: "from-purple-400 to-pink-500" },
];

const tags = ["beginner", "technique", "form", "posture", "pro-tips"];

export default function BrowsePage() {
  return (
    <>
      <div className="bg-white border-b border-black/[.04]">
        <div className="max-w-[1280px] mx-auto px-8 py-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 shrink-0">
            <h1 className="font-serif text-2xl text-[#1a1917] whitespace-nowrap">
              Learn by Comparing
            </h1>
            <div className="flex items-center gap-1.5 bg-[rgba(108,99,255,.06)] border border-[rgba(108,99,255,.15)] rounded-full px-2.5 py-1">
              <Zap className="w-3 h-3 text-[#6c63ff]" />
              <span className="text-[11px] font-semibold text-[#6c63ff]">
                AI-Powered
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-1 max-w-md bg-white border-[1.5px] border-black/[.07] rounded-[10px] p-[3px]">
            <Search className="ml-2.5 w-4 h-4 text-[#b5b0a8] shrink-0" />
            <input
              type="text"
              placeholder="Search benchmarks..."
              className="flex-1 bg-transparent text-sm text-[#1a1917] placeholder-[#b5b0a8] py-1.5 px-1 outline-none"
            />
            <button className="bg-[#1a1917] text-white text-[11px] font-semibold px-4 py-1.5 rounded-[7px] hover:bg-[#333] transition-colors">
              SEARCH
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-8 py-8 flex gap-9">
        {/* Left sidebar */}
        <div className="w-[200px] shrink-0">
          <div className="sticky top-[76px]">
            <div className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.12em] uppercase mb-3.5">
              Recent
            </div>
            <div className="flex flex-col gap-px mb-7">
              {months.map((m) => (
                <a
                  key={m.label}
                  href="#"
                  className={`py-[7px] px-4 text-[13px] rounded-r-md border-l-2 transition-colors ${
                    m.active
                      ? "text-[#6c63ff] font-semibold border-[#6c63ff] bg-[rgba(108,99,255,.06)]"
                      : "text-[#8a8680] border-transparent hover:text-[#1a1917]"
                  }`}
                >
                  {m.label}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.12em] uppercase">
                Categories
              </span>
              <span className="text-[10px] text-[#b5b0a8] italic">
                Admin managed
              </span>
            </div>
            <div className="flex flex-col gap-px mb-7">
              {categories.map((c) => (
                <a
                  key={c.name}
                  href="#"
                  className="flex items-center justify-between py-[7px] px-4 text-[13px] text-[#8a8680] border-l-2 border-transparent rounded-r-md hover:text-[#1a1917] hover:bg-[#f5f3ef] transition-colors"
                >
                  {c.name}
                  <span className="text-[11px] text-[#b5b0a8]">{c.count}</span>
                </a>
              ))}
            </div>

            <div className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.12em] uppercase mb-3.5">
              Popular Tags
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] text-[#8a8680] bg-[#f5f3ef] border border-black/[.04] px-2.5 py-1 rounded-full hover:border-[#d8d3ca] cursor-pointer transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-semibold text-[#b5b0a8] tracking-[.08em] uppercase">
              Public Benchmarks
            </span>
            <select className="text-[13px] bg-white border-[1.5px] border-black/[.07] rounded-lg px-3 py-[7px] text-[#4a4843] outline-none cursor-pointer">
              <option>Most Popular</option>
              <option>Newest</option>
              <option>Highest Rated</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {benchmarks.map((b) => (
              <Link
                key={b.id}
                href={`/benchmark/${b.id}`}
                className="group bg-white rounded-2xl border border-black/[.07] overflow-hidden transition-all hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,.08)] hover:-translate-y-[2px]"
              >
                <div className="relative h-[180px] bg-gradient-to-br from-[#e8e4dd] via-[#d8d3ca] to-[#c8c2b8] flex items-center justify-center">
                  <div className="w-[52px] h-[52px] rounded-full bg-white/70 backdrop-blur-lg flex items-center justify-center border border-white/80 shadow-md group-hover:scale-110 transition-transform">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1a1917">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span className="absolute top-3.5 left-3.5 text-[11px] font-semibold bg-white/85 backdrop-blur text-[#4a4843] px-2.5 py-[3px] rounded-full border border-black/[.06]">
                    {b.category}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 text-[10px] font-semibold text-[#8a8680] bg-white/80 px-2 py-[3px] rounded-md tracking-[.03em]">
                    {b.source.toUpperCase()}
                  </span>
                  <span className="absolute bottom-3.5 left-3.5 text-[11px] font-mono text-[#8a8680] bg-white/80 px-[7px] py-[2px] rounded-[5px]">
                    {b.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-semibold text-[#1a1917] leading-snug mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-[13px] text-[#8a8680]">
                    {b.keyPoints} key points
                    <span className="text-[#d8d3ca] mx-1">&middot;</span>
                    {b.comparisons} comparisons
                  </p>
                  <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t border-black/[.04]">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-[26px] h-[26px] bg-gradient-to-br ${b.gradient} rounded-full flex items-center justify-center border-2 border-white shadow-sm`}
                      >
                        <span className="text-[9px] font-bold text-white">
                          {b.author}
                        </span>
                      </div>
                      <span className="text-xs text-[#8a8680]">
                        {b.authorName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-[#6c63ff]">
                        {b.avgScore}
                      </span>
                      <span className="text-[10px] text-[#b5b0a8]">avg</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
