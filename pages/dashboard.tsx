import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import api from '../utils/api'

export default function Dashboard() {
  const [me, setMe] = useState<any>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.push('/login')
      return
    }

    api
      .get('/user/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(({ data }) => setMe(data))
      .catch(err => {
        console.error('Auth error:', err)

        if (err.response?.status === 401) {
          localStorage.removeItem('token')
          router.push('/login')
        } else {
          setError('Failed to load profile')
        }
      })
      .finally(() => setLoading(false))
  }, [router])

  function logout() {
    localStorage.removeItem('token')
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060816] flex items-center justify-center text-white">
        Loading dashboard...
      </div>
    )
  }

  if (!me) {
    return (
      <div className="min-h-screen bg-[#060816] flex items-center justify-center text-white">
        Redirecting to login...
      </div>
    )
  }

  const cards = [
    {
      title: 'New Prediction',
      desc: 'Create AI-powered volatility predictions with sentiment analysis.',
      icon: '📊',
      href: '/new-prediction',
    },
    {
      title: 'Prediction History',
      desc: 'Track and review all previous forecasting sessions.',
      icon: '📈',
      href: '/history',
    },
    {
      title: 'Model Comparison',
      desc: 'Compare LSTM, ARIMA, and DAN-3 model performance.',
      icon: '⚡',
      href: '/compare',
    },
    {
      title: 'Research',
      desc: 'Explore datasets, methodologies, and AI architectures.',
      icon: '🧠',
      href: '/research',
    },
    {
      title: 'Profile',
      desc: 'Manage account settings and personalization.',
      icon: '👤',
      href: '/profile',
    },
  ]

  return (
    <div
      className="min-h-screen bg-[#060816] text-white overflow-hidden relative"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="font-bold text-white">AI</span>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                StockSense AI
              </h1>

              <p className="text-xs text-gray-400 -mt-1">
                AI Financial Intelligence
              </p>
            </div>
          </Link>

          <button
            onClick={logout}
            className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold hover:bg-white/10 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        {/* Top Welcome */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              AI Market Intelligence Active
            </div>

            <h1 className="text-5xl font-black tracking-tight leading-tight">
              Welcome Back,
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {' '}
                {me.name}
              </span>
            </h1>

            <p className="text-gray-400 text-lg mt-4 max-w-2xl">
              Access real-time financial forecasting, sentiment analysis,
              and AI-driven market insights.
            </p>

            {error && (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Market Summary */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-[420px]">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <p className="text-gray-400 text-sm">Market Sentiment</p>

              <h2 className="text-3xl font-bold text-green-400 mt-2">
                Positive
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <p className="text-gray-400 text-sm">Prediction Accuracy</p>

              <h2 className="text-3xl font-bold text-cyan-400 mt-2">
                84%
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <p className="text-gray-400 text-sm">Tracked Assets</p>

              <h2 className="text-3xl font-bold text-white mt-2">
                120+
              </h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <p className="text-gray-400 text-sm">Realtime Signals</p>

              <h2 className="text-3xl font-bold text-cyan-400 mt-2">
                Live
              </h2>
            </div>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <a
              key={index}
              href={card.href}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 hover:border-cyan-400/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Glow */}
              <div className="absolute top-0 right-0 h-40 w-40 bg-cyan-400/5 blur-3xl rounded-full" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center text-3xl mb-6">
                  {card.icon}
                </div>

                <h2 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition">
                  {card.title}
                </h2>

                <p className="text-gray-400 leading-relaxed">
                  {card.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-cyan-400 font-medium">
                  Open Module
                  <span className="group-hover:translate-x-1 transition">
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Analytics */}
        <div className="mt-16 rounded-[40px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 backdrop-blur-2xl p-10 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.15),transparent_40%)]" />

          <div className="relative z-10">
            <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm mb-4">
              AI FORECAST ENGINE
            </p>

            <h2 className="text-4xl lg:text-5xl font-black leading-tight max-w-4xl">
              Real-time Volatility Prediction &
              Sentiment Intelligence
            </h2>

            <p className="mt-6 text-lg text-gray-300 max-w-2xl leading-relaxed">
              Monitor financial markets with advanced LSTM forecasting,
              FinBERT sentiment analysis, and stocksense AI reasoning.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}