export default function AdminPage() {
  return (
    <div className="max-w-[720px] mx-auto px-8 py-9">
      <h1 className="font-serif text-[28px] text-[#1a1917] mb-2">Admin</h1>
      <p className="text-sm text-[#8a8680] mb-8">Manage categories and moderate content.</p>
      <div className="bg-white border border-black/[.07] rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-[#1a1917] mb-4">Categories</h2>
        {["Piano", "Guitar", "Vocals", "Drums", "Music Theory", "Production", "Violin"].map((c) => (
          <div key={c} className="flex items-center justify-between py-3 border-b border-black/[.04] last:border-0">
            <span className="text-sm text-[#1a1917]">{c}</span>
            <div className="flex gap-2">
              <button className="text-xs text-[#6c63ff] hover:text-[#8b84ff]">Rename</button>
              <button className="text-xs text-[#d45c5c] hover:text-red-600">Delete</button>
            </div>
          </div>
        ))}
        <button className="mt-4 text-xs font-semibold text-[#6c63ff] hover:text-[#8b84ff]">+ Add Category</button>
      </div>
    </div>
  );
}
