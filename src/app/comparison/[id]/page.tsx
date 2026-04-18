import Link from "next/link";

const keyPointScores = [
  { name: "Wrist position", score: 14, max: 20, color: "bg-[#d4a24c]" },
  { name: "Melody legato", score: 18, max: 20, color: "bg-[#4caf82]" },
  { name: "Pedal technique", score: 13, max: 20, color: "bg-[#d4a24c]" },
  { name: "Dynamic contrast", score: 8, max: 20, color: "bg-[#d45c5c]" },
  { name: "Phrasing", score: 20, max: 20, color: "bg-[#4caf82]" },
];

const feedback = [
  { time: "2:35", score: "8/20", severity: "Major", sevColor: "bg-[rgba(212,92,92,.06)] border-l-[3px] border-l-[#d45c5c]", badgeBg: "bg-[rgba(212,92,92,.1)]", badgeText: "text-[#d45c5c]", label: "Dynamic contrast", title: "Dynamic shift too abrupt", desc: "The transition from piano to forte is sudden rather than gradual.", suggestion: "Practice the crescendo over 4 beats, gradually increasing pressure." },
  { time: "1:48", score: "13/20", severity: "Moderate", sevColor: "bg-[rgba(212,162,76,.06)] border-l-[3px] border-l-[#d4a24c]", badgeBg: "bg-[rgba(212,162,76,.1)]", badgeText: "text-[#d4a24c]", label: "Pedal technique", title: "Pedal timing slightly off at phrase boundary", desc: "Half-pedal lift is late by about 200ms, causing brief harmonic blur.", suggestion: "Lift the pedal on the downbeat of the new phrase, not after." },
  { time: "0:28", score: "14/20", severity: "Minor", sevColor: "bg-[rgba(76,175,130,.06)] border-l-[3px] border-l-[#4caf82]", badgeBg: "bg-[rgba(76,175,130,.1)]", badgeText: "text-[#4caf82]", label: "Wrist position", title: "Good wrist curve, slightly tense pinky", desc: "Overall position is correct but the pinky finger is held rigidly.", suggestion: "Consciously relax the pinky — let it hover naturally rather than holding it up." },
];

export default function ComparisonPage() {
  return (
    <div className="max-w-[920px] mx-auto px-8 py-9">
      <div className="flex items-center justify-between mb-9">
        <div>
          <Link href="/benchmark/1" className="text-xs text-[#b5b0a8] hover:text-[#6c63ff] flex items-center gap-1 mb-2 transition-colors">
            ← Chopin Nocturne
          </Link>
          <h1 className="font-serif text-[28px] text-[#1a1917]">Analysis Results</h1>
          <p className="text-[13px] text-[#b5b0a8] mt-1">Attempt #3 · Claude · Apr 17, 2026</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2.5 text-[13px] font-semibold text-[#4a4843] border-[1.5px] border-black/[.07] rounded-[10px] hover:bg-[#f5f3ef] transition-colors">Side-by-Side</button>
          <Link href="/benchmark/1/compare" className="px-4 py-2.5 text-[13px] font-semibold text-white bg-[#1a1917] rounded-[10px] hover:bg-[#333] transition-colors">Try Again</Link>
        </div>
      </div>

      {/* Score card */}
      <div className="bg-white border border-black/[.07] rounded-[20px] p-9 mb-9 shadow-sm">
        <div className="flex items-center gap-11">
          <div className="w-[136px] h-[136px] rounded-full flex items-center justify-center shrink-0" style={{ background: "conic-gradient(#6c63ff 0% 73%, #ebe8e2 73% 100%)" }}>
            <div className="w-[108px] h-[108px] bg-white rounded-full flex flex-col items-center justify-center">
              <span className="text-[40px] font-bold text-[#6c63ff] leading-none tracking-tight">73</span>
              <span className="text-[11px] text-[#b5b0a8] font-medium mt-0.5">/ 100</span>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="font-serif text-xl text-[#1a1917]">Great improvement!</span>
              <span className="text-[11px] font-semibold text-[#4caf82] bg-[rgba(76,175,130,.1)] px-2.5 py-[3px] rounded-full border border-[rgba(76,175,130,.15)]">+5 from last</span>
            </div>
            <p className="text-[13px] text-[#8a8680] mb-6">Pedal technique and phrasing improved. Focus on dynamic contrast next.</p>
            <div className="flex flex-col gap-3">
              {keyPointScores.map((kp) => (
                <div key={kp.name} className="flex items-center gap-3.5">
                  <span className="text-xs text-[#4a4843] w-[100px] font-medium truncate">{kp.name}</span>
                  <div className="flex-1 h-[5px] rounded-[3px] bg-[#ebe8e2] overflow-hidden">
                    <div className={`h-full rounded-[3px] ${kp.color}`} style={{ width: `${(kp.score / kp.max) * 100}%` }} />
                  </div>
                  <span className={`text-xs w-[42px] text-right font-semibold font-mono ${kp.score === kp.max ? "text-[#4caf82]" : "text-[#4a4843]"}`}>{kp.score}/{kp.max}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 text-center pl-9 border-l border-black/[.04]">
            <div className="text-[10px] text-[#b5b0a8] font-semibold uppercase tracking-[.1em] mb-3.5">History</div>
            <div className="flex items-end gap-1.5 h-[68px] mb-2.5">
              {[{ h: "42%", bg: "#ebe8e2" }, { h: "55%", bg: "rgba(108,99,255,.15)" }, { h: "60%", bg: "#6c63ff" }].map((bar, i) => (
                <div key={i} className="w-[26px] rounded-t" style={{ height: bar.h, background: bar.bg, boxShadow: i === 2 ? "0 -2px 8px rgba(108,99,255,.2)" : "none" }} />
              ))}
            </div>
            <div className="text-xs text-[#8a8680]">52 → 68 → <span className="text-[#6c63ff] font-bold">73</span></div>
            <Link href="/progress" className="text-xs text-[#6c63ff] font-semibold mt-1.5 inline-block hover:text-[#8b84ff]">Full progress →</Link>
          </div>
        </div>
      </div>

      <div className="text-[11px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-4">Key Feedback</div>
      <div className="flex flex-col gap-3.5">
        {feedback.map((f) => (
          <div key={f.time} className={`rounded-xl p-[22px] ${f.sevColor}`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-mono bg-[#f5f3ef] text-[#4a4843] px-2.5 py-1 rounded-md font-semibold">{f.time}</span>
              <span className={`text-[11px] font-semibold ${f.badgeBg} ${f.badgeText} px-2.5 py-[3px] rounded-full`}>{f.score} · {f.severity}</span>
              <span className="text-xs text-[#b5b0a8]">{f.label}</span>
            </div>
            <div className="text-[15px] font-semibold text-[#1a1917] mb-2">{f.title}</div>
            <p className="text-[13px] text-[#8a8680] leading-relaxed">{f.desc}</p>
            <div className="mt-4 bg-[rgba(108,99,255,.06)] border border-[rgba(108,99,255,.15)] rounded-[10px] p-4 flex gap-2.5">
              <svg className="w-4 h-4 text-[#6c63ff] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              <p className="text-[13px] text-[#4a4843] leading-relaxed"><strong className="text-[#1a1917]">Suggestion:</strong> {f.suggestion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
