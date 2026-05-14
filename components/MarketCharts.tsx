import React, { useMemo } from 'react'

const SENTIMENT_THRESHOLD = 0.05

interface MarketChartsProps {
  volatilityData: any
  predictionResult: any
  ticker: string
}

export default function MarketCharts({
  volatilityData,
  predictionResult,
  ticker,
}: MarketChartsProps) {
  const SimpleLineChart = ({
    data,
    title,
    color = '#22d3ee',
    unit = '%',
  }: any) => {
    if (!data || data.length === 0) return null

    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    const width = 700
    const height = 260
    const padding = 50

    const points = data
      .map((value: number, index: number) => {
        const x =
          padding +
          (index / (data.length - 1)) *
            (width - 2 * padding)

        const y =
          padding +
          ((max - value) / range) *
            (height - 2 * padding)

        return `${x},${y}`
      })
      .join(' ')

    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-white">
            {title}
          </h4>

          <div className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-medium">
            Live Analytics
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            width={width}
            height={height}
            className="rounded-2xl bg-[#0f172d] border border-white/10"
          >
            {/* Grid */}
            {[0, 0.25, 0.5, 0.75, 1].map(
              (ratio, i) => (
                <g key={i}>
                  <line
                    x1={padding}
                    y1={
                      padding +
                      ratio *
                        (height - 2 * padding)
                    }
                    x2={width - padding}
                    y2={
                      padding +
                      ratio *
                        (height - 2 * padding)
                    }
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />

                  <text
                    x={padding - 10}
                    y={
                      padding +
                      ratio *
                        (height - 2 * padding) +
                      4
                    }
                    fill="#94a3b8"
                    fontSize="11"
                    textAnchor="end"
                  >
                    {(
                      max -
                      ratio * range
                    ).toFixed(2)}
                    {unit}
                  </text>
                </g>
              )
            )}

            {/* Gradient */}
            <defs>
              <linearGradient
                id={`gradient-${title}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="#22d3ee"
                />

                <stop
                  offset="100%"
                  stopColor="#3b82f6"
                />
              </linearGradient>
            </defs>

            {/* Line */}
            <polyline
              fill="none"
              stroke={`url(#gradient-${title})`}
              strokeWidth="4"
              strokeLinecap="round"
              points={points}
            />

            {/* Points */}
            {data.map(
              (value: number, index: number) => {
                const x =
                  padding +
                  (index / (data.length - 1)) *
                    (width - 2 * padding)

                const y =
                  padding +
                  ((max - value) / range) *
                    (height - 2 * padding)

                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="5"
                    fill={color}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                )
              }
            )}
          </svg>
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-gray-400">
          <span>
            {data.length} data points
          </span>

          <span>
            Range: {min.toFixed(2)} -{' '}
            {max.toFixed(2)}
            {unit}
          </span>
        </div>
      </div>
    )
  }

  const SimpleBarChart = ({
    data,
    labels,
    title,
    colors,
  }: any) => {
    if (!data || data.length === 0) return null

    const max = Math.max(...data)

    const width = 700
    const height = 260
    const padding = 50

    const barWidth =
      (width - 2 * padding) / data.length - 30

    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-white">
            {title}
          </h4>

          <div className="px-3 py-1 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-medium">
            AI Sentiment
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            width={width}
            height={height}
            className="rounded-2xl bg-[#0f172d] border border-white/10"
          >
            {[0, 0.25, 0.5, 0.75, 1].map(
              (ratio, i) => (
                <g key={i}>
                  <line
                    x1={padding}
                    y1={
                      padding +
                      ratio *
                        (height - 2 * padding)
                    }
                    x2={width - padding}
                    y2={
                      padding +
                      ratio *
                        (height - 2 * padding)
                    }
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                </g>
              )
            )}

            {data.map(
              (value: number, index: number) => {
                const x =
                  padding +
                  index * (barWidth + 30)

                const barHeight =
                  (value / max) *
                  (height - 2 * padding)

                const y =
                  padding +
                  (height - 2 * padding) -
                  barHeight

                return (
                  <g key={index}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="10"
                      fill={
                        colors[index] ||
                        '#22d3ee'
                      }
                    />

                    <text
                      x={x + barWidth / 2}
                      y={height - 15}
                      fill="#94a3b8"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {labels[index]}
                    </text>

                    <text
                      x={x + barWidth / 2}
                      y={y - 10}
                      fill="#ffffff"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {value.toFixed(1)}%
                    </text>
                  </g>
                )
              }
            )}
          </svg>
        </div>
      </div>
    )
  }

  const volatilityDataForChart =
    useMemo(() => {
      if (
        !volatilityData?.volatility_sequence
      )
        return null

      return volatilityData.volatility_sequence.map(
        (v: number) => v * 100
      )
    }, [volatilityData])

  const priceDataForChart = useMemo(() => {
    if (!volatilityData?.price_history)
      return null

    return volatilityData.price_history
  }, [volatilityData])

  const sentimentDataForChart =
    useMemo(() => {
      if (!predictionResult?.dan3_probs_avg)
        return null

      return {
        data: predictionResult.dan3_probs_avg.map(
          (v: number) => v * 100
        ),

        labels: [
          'Negative',
          'Neutral',
          'Positive',
        ],

        colors: [
          '#ef4444',
          '#6b7280',
          '#10b981',
        ],
      }
    }, [predictionResult])

  if (!volatilityData) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-10 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">
          📊 Market Charts
        </h3>

        <p className="text-gray-400">
          Click “Get Market Data” to load
          realtime analytics charts.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 overflow-hidden relative">
      {/* Glow */}
      <div className="absolute top-0 right-0 h-60 w-60 bg-cyan-400/5 blur-3xl rounded-full" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3">
              AI MARKET ANALYTICS
            </p>

            <h3 className="text-4xl font-black text-white">
              Market Analysis Charts
            </h3>
          </div>

          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-green-400/10 border border-green-400/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

            <span className="text-green-400 text-sm font-medium">
              Live Tracking
            </span>
          </div>
        </div>

        <div className="grid gap-8">
          {volatilityDataForChart && (
            <SimpleLineChart
              data={volatilityDataForChart}
              title="📈 Volatility Trend"
              color="#22d3ee"
              unit="%"
            />
          )}

          {priceDataForChart && (
            <SimpleLineChart
              data={priceDataForChart}
              title={`💰 ${ticker} Price Movement`}
              color="#3b82f6"
              unit=""
            />
          )}

          {sentimentDataForChart && (
            <SimpleBarChart
              data={
                sentimentDataForChart.data
              }
              labels={
                sentimentDataForChart.labels
              }
              title="💭 Market Sentiment"
              colors={
                sentimentDataForChart.colors
              }
            />
          )}

          {predictionResult && (
            <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8">
              <h4 className="text-2xl font-bold text-white mb-8">
                🔮 Prediction Summary
              </h4>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
                  <div className="text-5xl font-black text-cyan-400">
                    {(
                      predictionResult.volatility_pred_next *
                      100
                    ).toFixed(2)}
                    %
                  </div>

                  <div className="text-gray-400 mt-3">
                    Predicted Volatility
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
                  <div className="text-5xl font-black text-green-400">
                    {predictionResult.avg_sentiment_score >
                    SENTIMENT_THRESHOLD
                      ? 'Positive'
                      : predictionResult.avg_sentiment_score <
                        -SENTIMENT_THRESHOLD
                      ? 'Negative'
                      : 'Neutral'}
                  </div>

                  <div className="text-gray-400 mt-3">
                    Market Sentiment
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#0f172d] p-8">
          <h4 className="text-2xl font-bold text-white mb-6">
            📋 Analytics Summary
          </h4>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-400 text-sm">
                Avg Volatility
              </p>

              <h3 className="text-2xl font-bold text-cyan-400 mt-2">
                {volatilityData.volatility_stats
                  ? `${(
                      volatilityData
                        .volatility_stats.mean *
                      100
                    ).toFixed(2)}%`
                  : 'N/A'}
              </h3>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Current Level
              </p>

              <h3 className="text-2xl font-bold text-white mt-2">
                {volatilityData.current_price
                  ? `$${volatilityData.current_price.toFixed(
                      2
                    )}`
                  : 'N/A'}
              </h3>
            </div>

            {predictionResult && (
              <>
                <div>
                  <p className="text-gray-400 text-sm">
                    Predicted Volatility
                  </p>

                  <h3 className="text-2xl font-bold text-green-400 mt-2">
                    {(
                      predictionResult.volatility_pred_next *
                      100
                    ).toFixed(2)}
                    %
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Market Sentiment
                  </p>

                  <h3 className="text-2xl font-bold text-cyan-400 mt-2">
                    {predictionResult.avg_sentiment_score >
                    SENTIMENT_THRESHOLD
                      ? 'Positive'
                      : predictionResult.avg_sentiment_score <
                        -SENTIMENT_THRESHOLD
                      ? 'Negative'
                      : 'Neutral'}
                  </h3>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}