const categories = [
  { name: "Piano", color: "bg-[#6c63ff]", attempts: 3, best: 73, growth: "+10.5", scores: [52, 68, 73] },
  { name: "Guitar", color: "bg-[#e8a0b4]", attempts: 1, best: 45, growth: null, scores: [45] },
  { name: "Vocals", color: "bg-[#d4a24c]", attempts: 1, best: 61, growth: null, scores: [61] },
];

export default function ProgressPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-8 py-9">
      <div className="mb-8">
        <h1 className="font-serif text-[28px] text-[#1a1917]">Your Progress</h1>
        <p className="text-[13px] text-[#8a8680] mt-1">Score trends and improvement across categories</p>
      </div>

      <div className="flex gap-1.5 mb-7">
        {["All Categories", "Piano", "Guitar", "Vocals"].map((c, i) => (
          <button key={c} className={`px-[18px] py-2 rounded-full text-[13px] font-medium border-[1.5px] transition-colors ${i === 0 ? "bg-[#1a1917] text-white border-[#1a1917]" : "border-black/[.07] text-[#8a8680] hover:text-[#1a1917] hover:border-[#d8d3ca]"}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="bg-white border border-black/[.07] rounded-[18px] p-7 mb-7 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-semibold text-[#1a1917]">Score Trends</span>
          <select className="text-xs bg-[#f5f3ef] border border-black/[.04] rounded-md px-2.5 py-1.5 text-[#4a4843] outline-none cursor-pointer">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>All time</option>
          </select>
        </div>
        <div className="relative h-[200px] border-l border-b border-black/[.04] ml-9">
          {[100, 75, 50, 25].map((v, i) => (
            <div key={v}>
              <span className="absolute text-[10px] text-[#b5b0a8] font-mono" style={{ left: -32, top: `${i * 25}%` }}>{v}</span>
              {i > 0 && <div className="absolute left-0 right-0 border-t border-dashed border-black/[.04]" style={{ top: `${i * 25}%` }} />}
            </div>
          ))}
          <div className="absolute inset-0 flex items-end justify-around px-[8%]">
            {[
              { score: 52, color: "#6c63ff", date: "Apr 3", glow: false },
              { score: 45, color: "#e8a0b4", date: "Apr 7", glow: false },
              { score: 68, color: "#6c63ff", date: "Apr 10", glow: false },
              { score: 61, color: "#d4a24c", date: "Apr 15", glow: false },
              { score: 73, color: "#6c63ff", date: "Apr 17", glow: true },
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5" style={{ marginBottom: `calc(${d.score}% - 6px)` }}>
                <div
                  className="w-[10px] h-[10px] rounded-full border-2 border-white shadow-sm"
                  style={{
                    background: d.color,
                    boxShadow: d.glow ? `0 0 0 3px rgba(108,99,255,.1), 0 1px 3px rgba(0,0,0,.06)` : `0 1px 3px rgba(0,0,0,.06)`,
                    width: d.glow ? 12 : 10,
                    height: d.glow ? 12 : 10,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="absolute bottom-[-20px] left-0 right-0 flex justify-around px-[8%]">
            {["Apr 3", "Apr 7", "Apr 10", "Apr 15", "Apr 17"].map((d, i) => (
              <span key={d} className={`text-[9px] font-mono ${i === 4 ? "text-[#6c63ff] font-semibold" : "text-[#b5b0a8]"}`}>{d}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-9 ml-9">
          {categories.map((c) => (
            <div key={c.name} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${c.color}`} />
              <span className="text-[11px] text-[#8a8680] font-medium">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3.5">By Category</div>
      <div className="grid grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.name} className="bg-white border border-black/[.07] rounded-2xl p-[22px] shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-2.5 h-2.5 rounded-[3px] ${c.color}`} />
              <span className="text-sm font-semibold text-[#1a1917]">{c.name}</span>
            </div>
            <div className="flex flex-col gap-2.5 text-[13px]">
              <div className="flex justify-between"><span className="text-[#8a8680]">Attempts</span><span className="font-semibold text-[#1a1917]">{c.attempts}</span></div>
              <div className="flex justify-between"><span className="text-[#8a8680]">Best Score</span><span className="font-semibold" style={{ color: c.color.includes("6c63ff") ? "#6c63ff" : c.color.includes("e8a0b4") ? "#e8a0b4" : "#d4a24c" }}>{c.best}</span></div>
              <div className="flex justify-between"><span className="text-[#8a8680]">Avg Growth</span><span className={`font-semibold ${c.growth ? "text-[#4caf82]" : "text-[#b5b0a8]"}`}>{c.growth || "N/A"}</span></div>
            </div>
            <div className="mt-4 flex items-end gap-1 h-10">
              {c.scores.map((s, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[3px]"
                  style={{
                    height: `${s}%`,
                    background: i === c.scores.length - 1
                      ? (c.color.includes("6c63ff") ? "#6c63ff" : c.color.includes("e8a0b4") ? "#e8a0b4" : "#d4a24c")
                      : "#ebe8e2",
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1.5 text-[10px] text-[#b5b0a8] font-mono">
              {c.scores.map((s, i) => (
                <span key={i} className={i === c.scores.length - 1 ? "text-[#6c63ff] font-semibold" : ""}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
