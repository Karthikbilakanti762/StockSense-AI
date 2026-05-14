import { useState } from 'react'

const GUIDE_FAQ: Record<string, string> = {
  'upload csv':
    'Use the New Prediction page and paste values; CSV upload can be added similarly.',

  'api url':
    'Set NEXT_PUBLIC_API_URL in .env.local to your backend URL.',

  news:
    'Click "Get News" to fetch recent articles for any stock ticker.',

  prediction:
    'Enter ticker, historical volatility, and news data to get AI predictions.',
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)

  const [q, setQ] = useState('')

  const [a, setA] = useState('')

  function ask() {
    const key = Object.keys(GUIDE_FAQ).find(k =>
      q.toLowerCase().includes(k)
    )

    setA(
      GUIDE_FAQ[key || ''] ||
        'This is a simple AI assistant. Try: "news", "prediction", or "upload csv".'
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {open && (
        <div className="w-[360px] rounded-[32px] border border-white/10 bg-[#0b1020]/90 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] overflow-hidden mb-4 animate-[fadeIn_.25s_ease]">
          {/* Header */}
          <div className="relative px-6 py-5 border-b border-white/10">
            {/* Glow */}
            <div className="absolute top-0 right-0 h-32 w-32 bg-cyan-400/10 blur-3xl rounded-full" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xl shadow-lg shadow-cyan-500/20">
                    🤖
                  </div>

                  <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-green-400 border-2 border-[#0b1020]" />
                </div>

                <div>
                  <h3 className="text-white font-bold text-lg">
                    CausalCast AI
                  </h3>

                  <p className="text-cyan-300 text-xs">
                    Financial Assistant
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="h-9 w-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-5">
            {/* Suggestions */}
            <div className="flex flex-wrap gap-2 mb-5">
              {['prediction', 'news', 'upload csv'].map(
                item => (
                  <button
                    key={item}
                    onClick={() => {
                      setQ(item)
                    }}
                    className="px-3 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs hover:bg-cyan-400/20 transition"
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            {/* Input */}
            <div className="relative">
              <input
                className="w-full rounded-2xl border border-white/10 bg-[#111827] text-white placeholder-gray-500 px-5 py-4 pr-16 focus:outline-none focus:border-cyan-400/50 transition"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Ask about predictions, news..."
                onKeyPress={e =>
                  e.key === 'Enter' && ask()
                }
              />

              <button
                onClick={ask}
                className="absolute top-1/2 -translate-y-1/2 right-2 h-11 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:scale-105 transition"
              >
                ➜
              </button>
            </div>

            {/* Answer */}
            {a && (
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#111827] p-5 animate-[fadeIn_.25s_ease]">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white">
                    ✨
                  </div>

                  <div className="flex-1">
                    <div className="text-cyan-300 text-sm font-semibold mb-2">
                      AI Response
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {a}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between text-xs text-gray-500">
              <span>
                Powered by CausalCast AI
              </span>

              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Online
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        className="group relative h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_10px_40px_rgba(34,211,238,0.35)] hover:scale-105 transition-all duration-300"
        onClick={() => setOpen(!open)}
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl bg-cyan-400 blur-xl opacity-30 group-hover:opacity-50 transition" />

        <div className="relative z-10 text-2xl">
          {open ? '✕' : '💬'}
        </div>
      </button>
    </div>
  )
}