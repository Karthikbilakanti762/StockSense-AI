import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Research() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.push('/login')
    }
  }, [router])

  return (
    <main
      className="min-h-screen bg-[#060816] text-white relative overflow-hidden pl-[110px] pr-6 py-8"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            AI Financial Research
          </div>

          <h1 className="text-5xl font-black tracking-tight leading-tight">
            🔬 Research & Methodology
          </h1>

          <p className="text-gray-400 text-lg mt-4 max-w-3xl leading-relaxed">
            Explore the datasets, neural architectures,
            volatility forecasting systems, and sentiment
            analysis methodologies powering the StockSense AI
           engine.
          </p>
        </div>

        <div className="grid gap-10">
          {/* Dataset */}
          <section className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 overflow-hidden relative">
            <div className="absolute top-0 right-0 h-60 w-60 bg-cyan-400/5 blur-3xl rounded-full" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold mb-3">
                    DATA PIPELINE
                  </p>

                  <h2 className="text-4xl font-black">
                    📊 Dataset Information
                  </h2>
                </div>

                <div className="hidden md:flex px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-sm font-medium">
                  15M+ Data Points
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                  <div className="text-5xl mb-5">📈</div>

                  <h3 className="text-2xl font-bold mb-6">
                    Financial Data
                  </h3>

                  <ul className="space-y-4 text-gray-300">
                    <li>
                      • S&P 500 historical volatility
                    </li>
                    <li>
                      • 5+ years of daily market data
                    </li>
                    <li>
                      • Multiple asset classes
                    </li>
                    <li>
                      • Realtime market feeds
                    </li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                  <div className="text-5xl mb-5">📰</div>

                  <h3 className="text-2xl font-bold mb-6">
                    News Data
                  </h3>

                  <ul className="space-y-4 text-gray-300">
                    <li>
                      • Reuters financial news
                    </li>
                    <li>
                      • 10,000+ labeled articles
                    </li>
                    <li>
                      • Sentiment annotations
                    </li>
                    <li>
                      • Multi-source aggregation
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Architecture */}
          <section className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 overflow-hidden relative">
            <div className="absolute bottom-0 left-0 h-60 w-60 bg-blue-500/5 blur-3xl rounded-full" />

            <div className="relative z-10">
              <div className="mb-10">
                <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold mb-3">
                  MODEL DESIGN
                </p>

                <h2 className="text-4xl font-black">
                  🏗️ Model Architecture
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* LSTM */}
                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold">
                        LSTM Pipeline
                      </h3>

                      <p className="text-gray-400 mt-2">
                        Sequential volatility modeling
                      </p>
                    </div>

                    <div className="text-4xl">🧠</div>
                  </div>

                  <ul className="space-y-4 text-gray-300">
                    <li>
                      • 3-layer bidirectional LSTM
                    </li>
                    <li>
                      • 128 hidden units
                    </li>
                    <li>
                      • Dropout regularization
                    </li>
                    <li>
                      • Sentiment feature integration
                    </li>
                  </ul>
                </div>

                {/* DAN */}
                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold">
                        DAN-3 with FCL
                      </h3>

                      <p className="text-gray-400 mt-2">
                        Transformer sentiment engine
                      </p>
                    </div>

                    <div className="text-4xl">⚡</div>
                  </div>

                  <ul className="space-y-4 text-gray-300">
                    <li>
                      • 12-layer transformer
                    </li>
                    <li>
                      • 768 embedding dimensions
                    </li>
                    <li>
                      • Multi-head attention
                    </li>
                    <li>
                      • Focal Calibration Loss
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Results */}
          <section className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 overflow-hidden relative">
            <div className="absolute top-0 left-0 h-60 w-60 bg-green-500/5 blur-3xl rounded-full" />

            <div className="relative z-10">
              <div className="mb-10">
                <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold mb-3">
                  PERFORMANCE
                </p>

                <h2 className="text-4xl font-black">
                  📈 Experimental Results
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 text-center">
                  <div className="text-5xl font-black text-cyan-400 mb-4">
                    87.3%
                  </div>

                  <div className="text-xl font-bold">
                    Volatility Prediction
                  </div>

                  <div className="text-gray-400 mt-3">
                    LSTM with sentiment
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 text-center">
                  <div className="text-5xl font-black text-green-400 mb-4">
                    91.7%
                  </div>

                  <div className="text-xl font-bold">
                    Sentiment Analysis
                  </div>

                  <div className="text-gray-400 mt-3">
                    DAN-3 with FCL
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 text-center">
                  <div className="text-5xl font-black text-blue-400 mb-4">
                    0.023
                  </div>

                  <div className="text-xl font-bold">
                    RMSE
                  </div>

                  <div className="text-gray-400 mt-3">
                    Combined model
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* References */}
          <section className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 overflow-hidden relative">
            <div className="absolute bottom-0 right-0 h-60 w-60 bg-purple-500/5 blur-3xl rounded-full" />

            <div className="relative z-10">
              <div className="mb-10">
                <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold mb-3">
                  ACADEMIC REFERENCES
                </p>

                <h2 className="text-4xl font-black">
                  📚 Citations & References
                </h2>
              </div>

              <div className="grid gap-6">
                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-6 hover:border-cyan-400/30 transition">
                  <div className="text-xl font-bold text-white">
                    Hochreiter, S., & Schmidhuber,
                    J. (1997)
                  </div>

                  <div className="text-gray-400 mt-3">
                    Long Short-Term Memory.
                    Neural Computation
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-6 hover:border-cyan-400/30 transition">
                  <div className="text-xl font-bold text-white">
                    Vaswani, A., et al. (2017)
                  </div>

                  <div className="text-gray-400 mt-3">
                    Attention Is All You Need.
                    NIPS
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-6 hover:border-cyan-400/30 transition">
                  <div className="text-xl font-bold text-white">
                    Lin, T. Y., et al. (2017)
                  </div>

                  <div className="text-gray-400 mt-3">
                    Focal Loss for Dense Object
                    Detection. ICCV
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}