import Link from "next/link";

const stats = [
  { label: "Attempts", value: "7", color: "text-[#1a1917]" },
  { label: "Best Score", value: "73", color: "text-[#6c63ff]" },
  { label: "Avg Growth", value: "+11", color: "text-[#4caf82]" },
  { label: "Streak", value: "3", suffix: "days", color: "text-[#d4a24c]" },
];

const activity = [
  { title: "Chopin Nocturne · Attempt #3", date: "Apr 17", category: "Piano", score: 73, delta: "+5", mode: "Analysis" },
  { title: "Breath Control · Attempt #1", date: "Apr 15", category: "Vocals", score: 61, delta: null, mode: "Analysis" },
  { title: "Chopin Nocturne · Attempt #2", date: "Apr 10", category: "Piano", score: 68, delta: "+16", mode: "Analysis" },
  { title: "Travis Picking · Attempt #1", date: "Apr 7", category: "Guitar", score: null, delta: null, mode: "Manual" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-8 py-9">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-[28px] text-[#1a1917]">Dashboard</h1>
          <p className="text-[13px] text-[#8a8680] mt-1">Your benchmarks, comparisons, and activity</p>
        </div>
        <Link href="/benchmark/new" className="flex items-center gap-1.5 bg-[#1a1917] text-white text-xs font-semibold tracking-[.03em] px-5 py-2.5 rounded-[10px] hover:bg-[#333] transition-colors">
          NEW BENCHMARK
        </Link>
      </div>

      <div className="grid grid-cols-[5fr_3fr] gap-9">
        <div>
          <div className="grid grid-cols-4 gap-3 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-black/[.07] rounded-[14px] p-[18px_20px]">
                <div className="text-[11px] text-[#b5b0a8] font-semibold tracking-[.08em] uppercase mb-1.5">{s.label}</div>
                <div className={`text-[28px] font-bold tracking-tight ${s.color}`}>
                  {s.value}
                  {s.suffix && <span className="text-[13px] font-medium text-[#b5b0a8] ml-0.5">{s.suffix}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3.5">Recent Activity</div>
          <div className="flex flex-col gap-2">
            {activity.map((a, i) => (
              <div key={i} className="bg-white border border-black/[.07] rounded-[14px] p-4 px-5 flex items-center gap-4 hover:border-[rgba(108,99,255,.15)] transition-colors cursor-pointer">
                <div className="w-[72px] h-12 bg-gradient-to-br from-[#e8e4dd] to-[#d8d3ca] rounded-lg flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#8a8680" opacity=".5"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#1a1917]">{a.title}</div>
                  <div className="text-xs text-[#b5b0a8] mt-0.5">{a.date} · {a.mode} · {a.category}</div>
                </div>
                <div className="text-right shrink-0">
                  {a.score ? (
                    <>
                      <div className="text-xl font-bold text-[#6c63ff]">{a.score}</div>
                      {a.delta && <div className="text-[11px] font-semibold text-[#4caf82]">{a.delta}</div>}
                      {!a.delta && <div className="text-[11px] text-[#b5b0a8]">First</div>}
                    </>
                  ) : (
                    <div className="text-[13px] text-[#b5b0a8]">No score</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="bg-white border border-black/[.07] rounded-2xl p-[22px] shadow-sm mb-5">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[13px] font-semibold text-[#1a1917]">April 2026</span>
              <div className="flex gap-1">
                <button className="w-7 h-7 rounded-lg bg-[#f5f3ef] border border-black/[.04] flex items-center justify-center text-[#8a8680] hover:bg-[#ebe8e2] transition-colors">&larr;</button>
                <button className="w-7 h-7 rounded-lg bg-[#f5f3ef] border border-black/[.04] flex items-center justify-center text-[#8a8680] hover:bg-[#ebe8e2] transition-colors">&rarr;</button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] text-[#b5b0a8] font-semibold mb-1">
              {["M","T","W","T","F","S","S"].map((d,i) => <span key={i} className="py-1">{d}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center">
              {[30,31,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,1,2,3].map((d,i) => {
                const dim = i < 2 || i > 31;
                const hasAct = [4,8,11,16,18].includes(i);
                const today = i === 19;
                return (
                  <div key={i} className={`w-9 h-9 flex items-center justify-center rounded-[10px] text-[13px] cursor-pointer transition-colors ${dim ? "text-[#d8d3ca]" : hasAct ? "bg-[rgba(108,99,255,.06)] text-[#6c63ff] font-semibold" : today ? "shadow-[inset_0_0_0_1.5px_#6c63ff] text-[#6c63ff] font-semibold" : "text-[#8a8680] hover:bg-[#f5f3ef]"}`}>
                    {d}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-2.5">Your Benchmarks</div>
          <div className="bg-white border border-black/[.07] rounded-[14px] overflow-hidden">
            {[{title:"Scales in C Major",cat:"Piano",kp:4},{title:"Vibrato Technique",cat:"Violin",kp:3}].map((b,i) => (
              <div key={i} className={`p-3.5 px-4 flex items-center gap-3 cursor-pointer hover:bg-[#f5f3ef] transition-colors ${i>0?"border-t border-black/[.04]":""}`}>
                <div className="w-12 h-[34px] bg-gradient-to-br from-[#e8e4dd] to-[#d8d3ca] rounded-md flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#8a8680" opacity=".4"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-[#1a1917] truncate">{b.title}</div>
                  <div className="text-[11px] text-[#b5b0a8]">{b.cat} · {b.kp} key points</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
