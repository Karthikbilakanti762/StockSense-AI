import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'
import api from '../utils/api'
import MarketCharts from '../components/MarketCharts'

export default function NewPrediction() {
  const router = useRouter()

  const [ticker, setTicker] = useState('^GSPC')
  const [historical, setHistorical] = useState(
    '0.1,0.2,0.15,0.18'
  )

  const [news, setNews] = useState(
    'S&P 500 shows mixed signals amid market volatility and economic uncertainty.'
  )

  const [newsArticles, setNewsArticles] = useState<any[]>([])
  const [selectedNews, setSelectedNews] = useState<string[]>([])

  const [loading, setLoading] = useState(false)

  const [result, setResult] = useState<any>(null)

  const [volatilityData, setVolatilityData] =
    useState<any>(null)

  const [fetchingVolatility, setFetchingVolatility] =
    useState(false)

  const [volatilityError, setVolatilityError] =
    useState<string | null>(null)

  const [useAutoVolatility, setUseAutoVolatility] =
    useState(true)

  const getFallbackNews = (ticker: string) => {
    const currentDate = new Date().toISOString()

    if (ticker === '^GSPC') {
      return [
        {
          title:
            'S&P 500 shows mixed signals amid market volatility',
          description:
            'The S&P 500 index reflects ongoing market uncertainty with mixed economic indicators...',
          publishedAt: currentDate,
        },
        {
          title:
            'Market analysts predict continued volatility in S&P 500',
          description:
            'Financial experts suggest the S&P 500 may experience continued fluctuations...',
          publishedAt: currentDate,
        },
      ]
    }

    return [
      {
        title: `${ticker} shows market volatility`,
        description: `${ticker} reflects ongoing market uncertainty and economic indicators...`,
        publishedAt: currentDate,
      },
    ]
  }

  const getNewsQuery = (ticker: string) => {
    if (ticker === '^GSPC') {
      return 'S&P 500 OR "S&P500" OR "Standard & Poor\'s 500"'
    }
    return ticker
  }

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.push('/login')
    } else {
      fetchTickerData()
    }
  }, [router])

  async function fetchVolatilityData() {
    if (!ticker) return

    setFetchingVolatility(true)
    setVolatilityError(null)

    try {
      const token = localStorage.getItem('token')

      const response = await api.get(
        `/prediction/volatility/${ticker}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setVolatilityData(response.data)

      if (
        response.data.volatility_sequence &&
        response.data.volatility_sequence.length > 0
      ) {
        setHistorical(
          response.data.volatility_sequence
            .map((v: number) => v.toFixed(4))
            .join(',')
        )
      }
    } catch (error: any) {
      console.error(error)

      setVolatilityError(
        error.response?.data?.message ||
          'Failed to fetch volatility data'
      )
    }

    setFetchingVolatility(false)
  }

  async function fetchNews() {
    if (!ticker) return

    setLoading(true)

    try {
      const newsApiKey =
        process.env.NEXT_PUBLIC_NEWS_API_KEY

      if (
        !newsApiKey ||
        newsApiKey === 'your_newsapi_key'
      ) {
        setNewsArticles(getFallbackNews(ticker))
        setLoading(false)
        return
      }

      const response = await axios.get(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(
          getNewsQuery(ticker)
        )}&sortBy=publishedAt&pageSize=10&apiKey=${newsApiKey}`
      )

      const articles = response.data.articles || []
      setNewsArticles(
        articles.length > 0
          ? articles
          : getFallbackNews(ticker)
      )
    } catch (error) {
      console.error(error)
      setNewsArticles(getFallbackNews(ticker))
    }

    setLoading(false)
  }

  async function fetchTickerData() {
    await Promise.all([
      fetchVolatilityData(),
      fetchNews(),
    ])
  }

  function toggleNewsSelection(articleText: string) {
    setSelectedNews(prev =>
      prev.includes(articleText)
        ? prev.filter(text => text !== articleText)
        : [...prev, articleText]
    )
  }

  async function submit() {
    const token = localStorage.getItem('token')

    let historical_vol_seq

    if (
      useAutoVolatility &&
      volatilityData?.volatility_sequence?.length > 0
    ) {
      historical_vol_seq =
        volatilityData.volatility_sequence
    } else {
      historical_vol_seq = historical
        .split(',')
        .map(s => parseFloat(s.trim()))
        .filter(n => !Number.isNaN(n))
    }

    const news_texts =
      selectedNews.length > 0
        ? selectedNews
        : [news]

    const dan3_token_ids = [[1, 2, 3, 4, 5]]

    const { data } = await api.post(
      '/prediction/new',
      {
        ticker,
        historical_vol_seq,
        news_texts,
        dan3_token_ids,
        horizon: 1,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    setResult(data)
  }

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
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            AI Volatility Forecast Engine
          </div>

          <h1 className="text-5xl font-black tracking-tight leading-tight">
            New Market Prediction
          </h1>

          <p className="text-gray-400 text-lg mt-4 max-w-3xl">
            Generate realtime financial forecasts using
            volatility modeling, FinBERT sentiment
            analysis, and AI-driven market intelligence.
          </p>
        </div>

        <div className="grid gap-8">
          {/* Market Input */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8">
            <label className="text-white font-semibold text-lg mb-4 block">
              Market Index
            </label>

            <div className="flex flex-col lg:flex-row gap-4">
              <input
                className="flex-1 h-14 rounded-2xl bg-[#0f172d] border border-white/10 px-5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={ticker}
                onChange={e => setTicker(e.target.value)}
                placeholder="Enter market index"
              />

              <button
                className="h-14 px-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition disabled:opacity-50"
                onClick={fetchTickerData}
                disabled={
                  loading || fetchingVolatility
                }
              >
                {(loading || fetchingVolatility)
                  ? 'Fetching...'
                  : 'Get Market Data'}
              </button>
            </div>

            {volatilityError && (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-400">
                ⚠️ {volatilityError}
              </div>
            )}
          </div>

          {/* Volatility */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8">
            <div className="flex items-center justify-between mb-5">
              <label className="text-white font-semibold text-lg">
                Market Volatility Sequence
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={useAutoVolatility}
                  onChange={e =>
                    setUseAutoVolatility(
                      e.target.checked
                    )
                  }
                  className="accent-cyan-400"
                />

                <span className="text-sm text-gray-400">
                  Use Market Data
                </span>
              </label>
            </div>

            {useAutoVolatility &&
            volatilityData?.volatility_sequence ? (
              <div className="rounded-2xl bg-[#0f172d] border border-white/10 p-5">
                <div className="text-cyan-400 text-sm mb-3">
                  📊 Live volatility sequence loaded
                </div>

                <div className="text-xs text-gray-300 font-mono break-all leading-relaxed">
                  {volatilityData.volatility_sequence
                    .map((v: number) =>
                      v.toFixed(4)
                    )
                    .join(', ')}
                </div>
              </div>
            ) : (
              <textarea
                className="w-full rounded-2xl bg-[#0f172d] border border-white/10 p-5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                value={historical}
                onChange={e =>
                  setHistorical(e.target.value)
                }
                rows={4}
              />
            )}
          </div>

          {/* News */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8">
            <label className="text-white font-semibold text-lg mb-5 block">
              Market News Articles
            </label>

            {newsArticles.length > 0 ? (
              <div className="grid gap-4 max-h-[500px] overflow-y-auto pr-2">
                {newsArticles.map(
                  (article, index) => {
                    const articleText = `${article.title || ''} ${
                      article.description || ''
                    }`.trim()

                    return (
                      <div
                        key={index}
                        className="rounded-2xl bg-[#0f172d] border border-white/10 p-5 hover:border-cyan-400/30 transition"
                      >
                        <label className="flex items-start gap-4 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedNews.includes(
                              articleText
                            )}
                            onChange={() =>
                              toggleNewsSelection(
                                articleText
                              )
                            }
                            className="mt-1 accent-cyan-400"
                          />

                          <div className="flex-1">
                            <h3 className="font-semibold text-white">
                              {article.title}
                            </h3>

                            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                              {article.description}
                            </p>
                          </div>
                        </label>
                      </div>
                    )
                  }
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#0f172d] border border-white/10 p-5 text-gray-400">
                Click “Get Market Data” to fetch
                recent news.
              </div>
            )}
          </div>

          {/* Custom News */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8">
            <label className="text-white font-semibold text-lg mb-5 block">
              Custom Market News
            </label>

            <textarea
              className="w-full rounded-2xl bg-[#0f172d] border border-white/10 p-5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              value={news}
              onChange={e =>
                setNews(e.target.value)
              }
              rows={5}
            />
          </div>

          {/* Submit */}
          <button
            className="h-16 rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-lg font-bold shadow-2xl shadow-blue-500/20 hover:scale-[1.01] transition"
            onClick={submit}
          >
            🚀 Run Market Prediction
          </button>
        </div>

        {/* Charts */}
        <div className="mt-10">
          <MarketCharts
            volatilityData={volatilityData}
            predictionResult={result}
            ticker={ticker}
          />
        </div>

        {/* Results */}
        {result && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8">
            <h2 className="text-3xl font-black mb-8">
              🎯 Market Prediction Results
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-[#0f172d] border border-white/10 p-8">
                <p className="text-gray-400 mb-3">
                  Market Volatility Forecast
                </p>

                <h3 className="text-5xl font-black text-cyan-400">
                  {(
                    result.volatility_pred_next *
                    100
                  )?.toFixed(2)}
                  %
                </h3>
              </div>

              <div className="rounded-3xl bg-[#0f172d] border border-white/10 p-8">
                <p className="text-gray-400 mb-3">
                  Average Sentiment Score
                </p>

                <h3 className="text-5xl font-black text-green-400">
                  {result.avg_sentiment_score?.toFixed(
                    3
                  )}
                </h3>
              </div>
            </div>

            <details className="mt-8">
              <summary className="cursor-pointer text-cyan-400 font-semibold text-lg">
                View Full Analysis
              </summary>

              <pre className="mt-5 rounded-2xl bg-[#0f172d] border border-white/10 p-5 overflow-auto text-sm text-gray-300">
                {JSON.stringify(result, null, 2)}
              </pre>
            </details>
          </div>
        )}
      </div>
    </main>
  )
}