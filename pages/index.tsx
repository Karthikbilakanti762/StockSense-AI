import Link from 'next/link'

export default function Home() {
  return (
    <div
      className="min-h-screen bg-[#060816] text-white overflow-x-hidden"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 256 256"
              >
                <path d="M224,56v144a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56ZM80,152a8,8,0,0,0,8,8h80a8,8,0,0,0,0-16H88A8,8,0,0,0,80,152Zm0-32a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H88A8,8,0,0,0,80,120Zm0-32a8,8,0,0,0,8,8h80a8,8,0,0,0,0-16H88A8,8,0,0,0,80,88Z" />
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                StockSense AI
              </h1>
              <p className="text-xs text-gray-400 -mt-1">
                AI Financial Intelligence
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm text-gray-300">
            <a href="#features" className="hover:text-cyan-400 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition">
              Workflow
            </a>
            <a href="#questions" className="hover:text-cyan-400 transition">
              FAQ's
            </a>
            <Link href="/login" className="hover:text-cyan-400 transition">
              Login
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-lg shadow-blue-500/30 hover:scale-105 transition"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Real-time AI Forecast Engine
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              Predict Market
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {' '}
                Volatility
              </span>
              <br />
              Before It Happens
            </h1>

            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
              StockSense AI combines LSTM forecasting, FinBERT sentiment analysis,
              and causal AI modeling to generate calibrated market predictions
              with confidence scoring.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-xl shadow-blue-500/30 hover:scale-105 transition"
              >
                Get Predictions
              </Link>

              <button className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition text-white font-medium">
                View Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-14">
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h2 className="text-3xl font-bold text-cyan-400">84%</h2>
                <p className="text-sm text-gray-400 mt-1">Forecast Accuracy</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h2 className="text-3xl font-bold text-cyan-400">24/7</h2>
                <p className="text-sm text-gray-400 mt-1">Market Tracking</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h2 className="text-3xl font-bold text-cyan-400">1.2M+</h2>
                <p className="text-sm text-gray-400 mt-1">News Signals</p>
              </div>
            </div>
          </div>

          {/* Right Dashboard Mockup */}
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-2xl shadow-blue-900/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-semibold text-lg">Market Dashboard</h2>
                  <p className="text-sm text-gray-400">Live AI predictions</p>
                </div>

                <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm border border-green-500/20">
                  Live
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-[#0f172d] border border-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">AAPL</h3>
                      <p className="text-gray-400 text-sm">Bullish sentiment</p>
                    </div>

                    <div className="text-right">
                      <h2 className="text-2xl font-bold text-green-400">
                        +1.8%
                      </h2>
                      <p className="text-sm text-gray-400">84% confidence</p>
                    </div>
                  </div>

                  <div className="mt-5 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-[84%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0f172d] border border-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">TSLA</h3>
                      <p className="text-gray-400 text-sm">High volatility</p>
                    </div>

                    <div className="text-right">
                      <h2 className="text-2xl font-bold text-red-400">
                        -0.9%
                      </h2>
                      <p className="text-sm text-gray-400">71% confidence</p>
                    </div>
                  </div>

                  <div className="mt-5 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-[71%] bg-gradient-to-r from-red-400 to-orange-500 rounded-full" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0f172d] border border-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">NVDA</h3>
                      <p className="text-gray-400 text-sm">AI sector momentum</p>
                    </div>

                    <div className="text-right">
                      <h2 className="text-2xl font-bold text-green-400">
                        +3.2%
                      </h2>
                      <p className="text-sm text-gray-400">91% confidence</p>
                    </div>
                  </div>

                  <div className="mt-5 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-[91%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm">
            Features
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            AI-Driven Financial Intelligence
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Accurate Forecasts',
              desc: 'Deep learning models trained on volatility and sentiment signals.',
            },
            {
              title: 'Confidence Calibration',
              desc: 'Every prediction includes calibrated confidence estimation.',
            },
            {
              title: 'Global Market Coverage',
              desc: 'Track major global equities and financial news in real-time.',
            },
            {
              title: 'FinBERT Sentiment',
              desc: 'Analyze financial news sentiment with transformer models.',
            },
            {
              title: 'Realtime News Streams',
              desc: 'Continuous ingestion of financial news and social signals.',
            },
            {
              title: 'Explainable AI',
              desc: 'Transparent predictions powered by causal modeling.',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-cyan-400/30 transition hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center mb-6">
                <div className="w-6 h-6 rounded-full bg-cyan-400" />
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-24"
      >
        <div className="text-center mb-20">
          <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm">
            Workflow
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            How StockSense AI Works
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Data Ingestion',
              desc: 'Collecting market prices, financial news, and social sentiment signals.',
            },
            {
              step: '02',
              title: 'AI Modeling',
              desc: 'LSTM + FinBERT + DAN-3 models analyze volatility and market behavior.',
            },
            {
              step: '03',
              title: 'Insight Delivery',
              desc: 'Delivering calibrated predictions with explainable confidence metrics.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
            >
              <div className="text-6xl font-black text-white/10 absolute top-4 right-6">
                {item.step}
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-xl font-bold mb-8 shadow-lg shadow-blue-500/20">
                  {item.step}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-24">
        <div id="questions" className="text-center mb-16">
          <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm">
            FAQ
          </p>

          <h2 className="text-4xl font-bold mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-5">
          {[
            {
              q: 'What is StockSense AI?',
              a: 'StockSense AI is an AI-powered financial forecasting platform combining LSTM forecasting, FinBERT sentiment analysis, and DAN-3 sentiment classification for accurate market predictions.',
            },
            {
              q: 'How accurate are the forecasts?',
              a: 'Our models provide calibrated confidence levels alongside each prediction to improve reliability and transparency.',
            },
            {
              q: 'What markets are covered?',
              a: 'We provide real-time forecasting and sentiment analysis across major global stock markets.',
            },
          ].map((faq, index) => (
            <details
              key={index}
              className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-6">
                <span className="text-lg font-medium">{faq.q}</span>

                <span className="transition group-open:rotate-45 text-2xl">
                  +
                </span>
              </summary>

              <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 backdrop-blur-2xl p-12 lg:p-20 text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.15),transparent_40%)]" />

          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black leading-tight max-w-4xl mx-auto">
              Build Smarter Financial Decisions with AI
            </h2>

            <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
              Start leveraging causal AI forecasting and sentiment intelligence
              today.
            </p>

            <div className="mt-10 flex justify-center">
              <Link
                href="/signup"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-xl shadow-blue-500/30 hover:scale-105 transition"
              >
                Get Predictions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">StockSense AI</h2>
            <p className="text-gray-500 text-sm mt-1">
              AI Financial Forecasting Platform
            </p>
          </div>

          <div className="flex items-center gap-8 text-gray-400 text-sm">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>

          <p className="text-sm text-gray-500">
            © 2026 StockSense AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
