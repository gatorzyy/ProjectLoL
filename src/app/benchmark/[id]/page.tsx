import Link from "next/link";

export default function BenchmarkPage() {
  return (
    <div className="max-w-[1120px] mx-auto px-8 py-8">
      {/* Video */}
      <div className="relative rounded-[20px] h-[440px] bg-gradient-to-br from-[#e8e4dd] via-[#d8d3ca] to-[#c8c2b8] flex items-center justify-center overflow-hidden border border-black/[.07] shadow-md">
        <div className="w-[68px] h-[68px] rounded-full bg-white/75 backdrop-blur-xl flex items-center justify-center border border-white/90 cursor-pointer shadow-lg hover:scale-[1.08] transition-transform z-10">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#1a1917"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <span className="absolute top-[18px] left-[18px] text-xs font-semibold bg-white/85 backdrop-blur text-[#4a4843] px-3 py-1 rounded-full border border-black/[.06]">Piano</span>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1a1917]/60 to-transparent pt-12 pb-4 px-5 rounded-b-[19px]">
          <div className="flex items-center gap-3">
            <button className="text-white/70 hover:text-white"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
            <span className="text-[11px] font-mono text-white/50">0:00 / 4:12</span>
            <div className="flex-1 bg-white/20 rounded-full h-1 relative cursor-pointer">
              <div className="bg-white rounded-full h-1 w-0" />
              {[12, 28, 45, 67, 89].map((p) => (
                <div key={p} className="absolute top-[-4px] w-[10px] h-[10px] rounded-full bg-[#4caf82] border-2 border-white shadow-sm hover:scale-150 transition-transform cursor-pointer" style={{ left: `${p}%` }} />
              ))}
            </div>
            <div className="flex gap-0.5">
              {["0.25x", "0.5x", "1x", "2x"].map((s) => (
                <button key={s} className={`text-[10px] px-1.5 py-0.5 rounded ${s === "1x" ? "text-white font-semibold bg-white/15" : "text-white/40 hover:text-white/70"}`}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-7 flex items-start justify-between gap-6">
        <div>
          <h1 className="font-serif text-[22px] text-[#1a1917]">Chopin Nocturne Op.9 No.2 — Hand Position</h1>
          <div className="flex items-center gap-2.5 mt-2.5 text-[13px] text-[#8a8680]">
            <span className="text-[11px] font-semibold bg-[#f5f3ef] text-[#4a4843] px-2.5 py-[3px] rounded-full border border-black/[.04]">Piano</span>
            6 key points<span className="text-[#d8d3ca]">·</span>89 comparisons<span className="text-[#d8d3ca]">·</span>by JaneDoe
          </div>
        </div>
        <Link href="/benchmark/1/compare" className="flex items-center gap-2 bg-[#1a1917] text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#333] shadow-sm whitespace-nowrap transition-colors">
          COMPARE
        </Link>
      </div>

      <div className="grid grid-cols-[5fr_3fr] gap-9 mt-9">
        <div>
          <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3.5">Key Points</div>
          <div className="flex flex-col gap-2">
            {[
              { time: "0:28", title: "Wrist position at opening", desc: "Curved wrist, relaxed fingers hovering over keys." },
              { time: "1:02", title: "Left hand melody legato", desc: "Smooth connection between notes. No gaps." },
              { time: "1:48", title: "Pedal technique at transition", desc: "Half-pedal lift at phrase boundary." },
            ].map((kp) => (
              <div key={kp.time} className="flex gap-3.5 p-4 bg-white border border-black/[.07] rounded-xl cursor-pointer hover:border-[rgba(108,99,255,.15)] hover:bg-[rgba(108,99,255,.03)] transition-colors">
                <span className="text-xs font-mono bg-[rgba(108,99,255,.06)] text-[#6c63ff] px-2.5 py-1 rounded-md font-semibold border border-[rgba(108,99,255,.15)] shrink-0 h-fit">{kp.time}</span>
                <div>
                  <div className="text-sm font-semibold text-[#1a1917] mb-0.5">{kp.title}</div>
                  <div className="text-[13px] text-[#8a8680] leading-relaxed">{kp.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-9 mb-3.5">
            <span className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase">Community Tips</span>
            <button className="text-xs font-semibold text-[#6c63ff] hover:text-[#8b84ff]">+ Add Tip</button>
          </div>
          <div className="bg-white border border-black/[.07] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-mono bg-[rgba(232,160,180,.1)] text-[#c06080] px-2 py-0.5 rounded font-semibold">0:35</span>
              <div className="w-5 h-5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                <span className="text-[7px] font-bold text-white">AC</span>
              </div>
              <span className="text-xs text-[#4a4843] font-medium">AlexC</span>
              <span className="text-[11px] text-[#b5b0a8]">· 3d ago</span>
            </div>
            <p className="text-[13px] text-[#4a4843] leading-relaxed">Keep your wrist angle consistent here — move from the shoulder, not the wrist.</p>
            <button className="mt-2 text-xs text-[#b5b0a8] hover:text-[#6c63ff] flex items-center gap-1 transition-colors">▲ 12</button>
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3.5">Leaderboard</div>
          <div className="bg-white border border-black/[.07] rounded-[14px] overflow-hidden shadow-sm">
            {[
              { rank: 1, name: "KayLee", initials: "KL", attempts: 5, score: 96, gradient: "from-amber-400 to-orange-500", highlight: true },
              { rank: 2, name: "TomM", initials: "TM", attempts: 3, score: 91, gradient: "", highlight: false },
              { rank: 3, name: "JenW", initials: "JW", attempts: 8, score: 87, gradient: "", highlight: false },
              { rank: 7, name: "You", initials: "YZ", attempts: 2, score: 68, gradient: "from-[#e8a0b4] to-[#8b84ff]", highlight: false, isUser: true },
            ].map((l) => (
              <div key={l.rank} className={`px-4 py-3 flex items-center gap-3 border-b border-black/[.04] last:border-0 ${l.highlight ? "bg-amber-50/50" : l.isUser ? "bg-[rgba(108,99,255,.04)] border-l-[3px] border-l-[#6c63ff]" : ""}`}>
                <span className={`text-[13px] font-bold w-[18px] text-center ${l.highlight ? "text-[#d4a24c]" : "text-[#b5b0a8]"}`}>{l.rank}</span>
                <div className={`w-[26px] h-[26px] rounded-full flex items-center justify-center border-2 border-white shadow-sm ${l.gradient ? `bg-gradient-to-br ${l.gradient}` : "bg-[#ebe8e2]"}`}>
                  <span className={`text-[9px] font-bold ${l.gradient ? "text-white" : "text-[#8a8680]"}`}>{l.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-[13px] font-semibold truncate ${l.isUser ? "text-[#6c63ff]" : "text-[#1a1917]"}`}>{l.name}</div>
                  <div className="text-[11px] text-[#b5b0a8]">{l.attempts} attempts</div>
                </div>
                <span className={`text-base font-bold ${l.highlight ? "text-[#d4a24c]" : l.isUser ? "text-[#6c63ff]" : "text-[#4a4843]"}`}>{l.score}</span>
              </div>
            ))}
          </div>

          <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mt-7 mb-2.5">Your Attempts</div>
          <div className="flex flex-col gap-1.5">
            {[{ n: 2, date: "Apr 17", score: 68, delta: "+16" }, { n: 1, date: "Apr 15", score: 52, delta: null }].map((a) => (
              <Link key={a.n} href="/comparison/1" className="p-3.5 bg-white border border-black/[.07] rounded-xl flex items-center justify-between hover:border-[rgba(108,99,255,.15)] transition-colors">
                <div>
                  <div className="text-[13px] font-semibold text-[#1a1917]">Attempt #{a.n}</div>
                  <div className="text-[11px] text-[#b5b0a8] mt-0.5">{a.date} · Score: {a.score}</div>
                </div>
                {a.delta ? (
                  <span className="text-[11px] font-semibold text-[#4caf82] bg-[rgba(76,175,130,.1)] px-2.5 py-[3px] rounded-full border border-[rgba(76,175,130,.15)]">{a.delta}</span>
                ) : (
                  <span className="text-[11px] text-[#b5b0a8]">First</span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
