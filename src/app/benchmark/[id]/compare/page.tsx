import Link from "next/link";

export default function ComparePage() {
  return (
    <div className="max-w-[960px] mx-auto px-8 py-9">
      <Link href="/benchmark/1" className="text-xs text-[#b5b0a8] hover:text-[#6c63ff] flex items-center gap-1 mb-4">← Back to benchmark</Link>
      <h1 className="font-serif text-[28px] text-[#1a1917] mb-1">Compare Your Attempt</h1>
      <p className="text-sm text-[#8a8680] mb-8">This will be attempt #3 for &quot;Chopin Nocturne Op.9 No.2&quot;</p>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <div className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3">Reference Benchmark</div>
          <div className="bg-white border border-black/[.07] rounded-xl overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-[#e8e4dd] to-[#d8d3ca] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#8a8680" opacity=".5"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <div className="p-4">
              <div className="text-sm font-semibold text-[#1a1917]">Chopin Nocturne Op.9 No.2</div>
              <div className="text-xs text-[#8a8680] mt-1">6 key points · 4:12 · Your best: 68/100</div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3">Your Attempt #3</div>
          <div className="bg-white border-[1.5px] border-dashed border-black/[.07] rounded-xl p-3">
            <input type="url" placeholder="Paste your video link (YouTube, GDrive)..." className="w-full bg-transparent text-sm text-[#1a1917] placeholder-[#b5b0a8] py-2 px-1 outline-none" />
          </div>
          <p className="text-[11px] text-[#b5b0a8] mt-1.5">YouTube, Google Drive, Vimeo, or direct video URL</p>
        </div>
      </div>

      <div className="text-[10px] font-semibold text-[#b5b0a8] tracking-[.1em] uppercase mb-3">Analysis Mode</div>
      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="bg-white border-[1.5px] border-[rgba(108,99,255,.3)] rounded-xl p-5 cursor-pointer">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">🤖</span>
            <span className="text-sm font-semibold text-[#1a1917]">AI Analysis + Score</span>
          </div>
          <p className="text-[13px] text-[#8a8680] leading-relaxed mb-3">Scores your attempt 0-100 with per-key-point feedback and suggestions.</p>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#b5b0a8]">Provider:</span>
            <select className="text-xs border border-black/[.07] rounded px-2 py-1 text-[#4a4843] outline-none cursor-pointer">
              <option>Claude (Anthropic)</option><option>GPT-4o (OpenAI)</option><option>Gemini (Google)</option>
            </select>
          </div>
        </div>
        <div className="bg-white border-[1.5px] border-black/[.07] rounded-xl p-5 cursor-pointer hover:border-[#d8d3ca] transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">👁</span>
            <span className="text-sm font-semibold text-[#1a1917]">Human Review</span>
          </div>
          <p className="text-[13px] text-[#8a8680] leading-relaxed">Side-by-side playback. Score yourself manually against each key point.</p>
        </div>
      </div>

      <Link href="/comparison/1" className="flex items-center justify-center w-full bg-[#1a1917] text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-[#333] transition-colors">
        START COMPARISON
      </Link>
    </div>
  );
}
