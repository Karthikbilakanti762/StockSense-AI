import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import api from '../utils/api'

export default function History() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.push('/login')
      return
    }

    api
      .get('/prediction/history', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(({ data }) => setItems(data))
      .catch(err => {
        if (err.response?.status === 401) {
          localStorage.removeItem('token')
          router.push('/login')
        }
      })
      .finally(() => setLoading(false))
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#060816] text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-14 w-14 rounded-full border-4 border-cyan-400/20 border-t-cyan-400 animate-spin" />

          <p className="text-gray-400 text-lg">
            Loading Prediction History...
          </p>
        </div>
      </div>
    )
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
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Historical AI Predictions
          </div>

          <h1 className="text-5xl font-black tracking-tight">
            📈 Prediction History
          </h1>

          <p className="text-gray-400 text-lg mt-4 max-w-3xl">
            Review previous market predictions,
            volatility forecasts, sentiment analysis,
            and download AI-generated reports.
          </p>
        </div>

        {/* Empty State */}
        {items.length === 0 && (
          <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-16 text-center">
            <div className="text-7xl mb-6">📊</div>

            <h2 className="text-3xl font-bold mb-4">
              No Predictions Yet
            </h2>

            <p className="text-gray-400 text-lg">
              Run your first AI market prediction to
              see analytics history here.
            </p>
          </div>
        )}

        {/* History Cards */}
        <div className="grid gap-8">
          {items.map(it => (
            <div
              key={it._id}
              className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 overflow-hidden relative"
            >
              {/* Glow */}
              <div className="absolute top-0 right-0 h-60 w-60 bg-cyan-400/5 blur-3xl rounded-full" />

              <div className="relative z-10">
                {/* Top */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
                  <div>
                    <div className="text-sm text-cyan-400 font-medium tracking-wide uppercase">
                      {new Date(
                        it.createdAt
                      ).toLocaleString()}
                    </div>

                    <h2 className="text-4xl font-black mt-3">
                      {it.ticker}
                    </h2>
                  </div>

                  <button
                    className="h-14 px-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-2xl shadow-blue-500/20 hover:scale-[1.02] transition"
                    onClick={async () => {
                      const token =
                        localStorage.getItem(
                          'token'
                        )

                      try {
                        const response =
                          await api.get(
                            `/prediction/${it._id}/pdf`,
                            {
                              headers: {
                                Authorization: `Bearer ${token}`,
                              },
                              responseType:
                                'blob',
                            }
                          )

                        const url =
                          window.URL.createObjectURL(
                            new Blob([
                              response.data,
                            ])
                          )

                        const link =
                          document.createElement(
                            'a'
                          )

                        link.href = url

                        link.setAttribute(
                          'download',
                          `${it.ticker}_prediction.pdf`
                        )

                        document.body.appendChild(
                          link
                        )

                        link.click()

                        link.parentNode?.removeChild(
                          link
                        )

                        window.URL.revokeObjectURL(
                          url
                        )
                      } catch (err) {
                        alert(
                          'Failed to download PDF'
                        )
                      }
                    }}
                  >
                    📄 Download PDF
                  </button>
                </div>

                {/* Stats */}
                {it.result && (
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Volatility */}
                    <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                      <div className="flex items-center justify-between mb-6">
                        <p className="text-gray-400 text-sm uppercase tracking-widest">
                          Volatility Forecast
                        </p>

                        <div className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 text-xs font-medium">
                          AI Forecast
                        </div>
                      </div>

                      <div className="text-5xl font-black text-cyan-400">
                        {it.result.volatility_pred_next?.toFixed(
                          4
                        )}
                      </div>

                      <p className="text-gray-500 mt-4">
                        Predicted future volatility
                        level
                      </p>
                    </div>

                    {/* Sentiment */}
                    <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                      <div className="flex items-center justify-between mb-6">
                        <p className="text-gray-400 text-sm uppercase tracking-widest">
                          Average Sentiment
                        </p>

                        <div className="px-3 py-1 rounded-full bg-green-400/10 text-green-400 text-xs font-medium">
                          Market Emotion
                        </div>
                      </div>

                      <div className="text-5xl font-black text-green-400">
                        {it.result.avg_sentiment_score?.toFixed(
                          3
                        )}
                      </div>

                      <p className="text-gray-500 mt-4">
                        AI-driven news sentiment
                        analysis
                      </p>
                    </div>
                  </div>
                )}

                {/* Expand */}
                <details className="group">
                  <summary className="cursor-pointer list-none">
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0f172d] px-6 py-5 hover:border-cyan-400/30 transition">
                      <div>
                        <h3 className="font-bold text-lg">
                          View Full Results
                        </h3>

                        <p className="text-gray-400 text-sm mt-1">
                          Expand detailed AI
                          prediction output
                        </p>
                      </div>

                      <div className="text-cyan-400 text-2xl transition-transform group-open:rotate-180">
                        ⌄
                      </div>
                    </div>
                  </summary>

                  <pre className="mt-5 rounded-3xl border border-white/10 bg-[#0f172d] p-6 overflow-auto text-sm text-gray-300">
                    {JSON.stringify(
                      it.result,
                      null,
                      2
                    )}
                  </pre>
                </details>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}