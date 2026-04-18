"use client";
import { useState } from "react";
import Link from "next/link";
import { Link2, FolderOpen, CheckCircle, Zap } from "lucide-react";

export default function NewBenchmarkPage() {
  const [source, setSource] = useState<"link" | "gdrive">("link");

  return (
    <div className="max-w-[720px] mx-auto px-8 py-9">
      <Link href="/" className="text-xs text-[#b5b0a8] hover:text-[#6c63ff] flex items-center gap-1 mb-4 transition-colors">
        ← Back to browse
      </Link>
      <h1 className="font-serif text-[28px] text-[#1a1917] mb-1">New Benchmark</h1>
      <p className="text-sm text-[#8a8680] mb-8">Add a reference video that others can learn from and compare against.</p>

      <div className="flex flex-col gap-6">
        {/* Source tabs */}
        <div>
          <label className="block text-xs font-semibold text-[#4a4843] tracking-[.04em] uppercase mb-2.5">Video Source</label>
          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => setSource("link")} className={`bg-white border-[1.5px] rounded-xl p-4 text-center transition-colors ${source === "link" ? "border-[rgba(108,99,255,.3)]" : "border-black/[.07] hover:border-[#d8d3ca]"}`}>
              <Link2 className="w-6 h-6 mx-auto mb-1 text-[#8a8680]" />
              <div className="text-[13px] font-semibold text-[#1a1917]">Paste Link</div>
              <div className="text-[11px] text-[#b5b0a8] mt-0.5">YouTube, Vimeo, direct URL</div>
            </button>
            <button onClick={() => setSource("gdrive")} className={`bg-white border-[1.5px] rounded-xl p-4 text-center transition-colors ${source === "gdrive" ? "border-[rgba(108,99,255,.3)]" : "border-black/[.07] hover:border-[#d8d3ca]"}`}>
              <FolderOpen className="w-6 h-6 mx-auto mb-1 text-[#8a8680]" />
              <div className="text-[13px] font-semibold text-[#1a1917]">Google Drive</div>
              <div className="text-[11px] text-[#b5b0a8] mt-0.5">Browse your files</div>
            </button>
          </div>
        </div>

        {source === "link" ? (
          <div>
            <label className="block text-xs font-semibold text-[#4a4843] tracking-[.04em] uppercase mb-2">Video URL</label>
            <div className="flex gap-2">
              <input type="url" placeholder="https://youtube.com/watch?v=..." className="flex-1 bg-white border-[1.5px] border-black/[.07] rounded-[10px] px-3.5 py-[11px] text-[13px] text-[#1a1917] outline-none focus:border-[#6c63ff] transition-colors" />
              <button className="px-[18px] py-[10px] text-[13px] font-semibold text-[#4a4843] border-[1.5px] border-black/[.07] rounded-[10px] hover:bg-[#f5f3ef] transition-colors">Verify</button>
            </div>
            <p className="text-[11px] text-[#b5b0a8] mt-1.5">Supports YouTube, Google Drive (shared), Vimeo, and direct video URLs</p>
            <div className="mt-3 bg-white border border-black/[.07] rounded-xl p-3 flex items-center gap-3.5">
              <div className="w-24 h-[60px] bg-gradient-to-br from-[#e8e4dd] to-[#d8d3ca] rounded-lg flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#8a8680" opacity=".4"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold text-[#1a1917] truncate">Chopin Nocturne Op.9 No.2 — Full Performance</div>
                <div className="text-[11px] text-[#b5b0a8] mt-0.5">4:12 · YouTube · 1080p</div>
                <div className="text-[11px] text-[#4caf82] font-semibold mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Video verified and accessible
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border-[1.5px] dashed border-black/[.07] rounded-[14px] p-10 text-center">
            <FolderOpen className="w-7 h-7 mx-auto mb-2 text-[#8a8680]" />
            <div className="text-sm font-semibold text-[#1a1917] mb-1">Connect Google Drive</div>
            <p className="text-[13px] text-[#8a8680] mb-4">Browse and select a video from your Drive</p>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#4a4843] border-[1.5px] border-black/[.07] rounded-[10px] hover:bg-[#f5f3ef] transition-colors">
              Sign in with Google
            </button>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#4a4843] tracking-[.04em] uppercase mb-2">Title</label>
          <input type="text" defaultValue="Chopin Nocturne Op.9 No.2 — Hand Position" className="w-full bg-white border-[1.5px] border-black/[.07] rounded-[10px] px-3.5 py-[11px] text-sm text-[#1a1917] outline-none focus:border-[#6c63ff] transition-colors" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#4a4843] tracking-[.04em] uppercase mb-2">Category</label>
          <select className="w-full bg-white border-[1.5px] border-black/[.07] rounded-[10px] px-3.5 py-[11px] text-sm text-[#1a1917] outline-none focus:border-[#6c63ff] cursor-pointer transition-colors">
            <option value="">Select a category...</option>
            <option selected>Piano</option><option>Guitar</option><option>Vocals</option>
            <option>Drums</option><option>Music Theory</option><option>Production</option><option>Violin</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#4a4843] tracking-[.04em] uppercase mb-2">Description</label>
          <textarea rows={3} placeholder="Describe what this benchmark demonstrates..." className="w-full bg-white border-[1.5px] border-black/[.07] rounded-[10px] px-3.5 py-[11px] text-sm text-[#1a1917] placeholder-[#b5b0a8] outline-none focus:border-[#6c63ff] resize-y transition-colors" />
        </div>

        <div className="flex items-center justify-between bg-white border border-black/[.07] rounded-xl px-5 py-4">
          <div>
            <div className="text-sm font-semibold text-[#1a1917]">Public benchmark</div>
            <div className="text-xs text-[#8a8680] mt-0.5">Anyone can view and compare against this</div>
          </div>
          <div className="w-11 h-6 bg-[#6c63ff] rounded-xl relative cursor-pointer">
            <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
          </div>
        </div>

        <Link href="/benchmark/1" className="flex items-center justify-center gap-2 w-full bg-[#1a1917] text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-[#333] transition-colors tracking-[.02em]">
          <Zap className="w-4 h-4" />
          UPLOAD & ANALYZE
        </Link>
      </div>
    </div>
  );
}
