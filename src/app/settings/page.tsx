export default function SettingsPage() {
  return (
    <div className="max-w-[720px] mx-auto px-8 py-9">
      <h1 className="font-serif text-[28px] text-[#1a1917] mb-8">Settings</h1>
      <div className="bg-white border border-black/[.07] rounded-2xl p-6 mb-4">
        <h2 className="text-sm font-semibold text-[#1a1917] mb-4">AI API Keys</h2>
        <p className="text-[13px] text-[#8a8680] mb-4">Enter your API keys to enable AI-powered analysis. Keys are stored securely and never shared.</p>
        {["Anthropic (Claude)", "OpenAI (GPT-4o)", "Google (Gemini)"].map((p) => (
          <div key={p} className="mb-3">
            <label className="block text-xs font-semibold text-[#4a4843] mb-1.5">{p}</label>
            <input type="password" placeholder="sk-..." className="w-full bg-[#faf9f6] border border-black/[.07] rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#6c63ff] transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
}
