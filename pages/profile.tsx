import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import api from '../utils/api'

export default function Profile() {
  const [me, setMe] = useState<any>(null)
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
            Loading Profile...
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

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            User Profile
          </div>

          <h1 className="text-5xl font-black tracking-tight">
            👤 Profile
          </h1>

          <p className="text-gray-400 text-lg mt-4 max-w-3xl">
            Manage your AI financial analytics
            account, user information, and platform
            access details.
          </p>
        </div>

        {me && (
          <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 overflow-hidden relative">
            {/* Glow */}
            <div className="absolute top-0 right-0 h-60 w-60 bg-cyan-400/5 blur-3xl rounded-full" />

            <div className="relative z-10">
              {/* Top Profile */}
              <div className="flex flex-col md:flex-row md:items-center gap-8 mb-12">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-28 h-28 rounded-[32px] bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-2xl shadow-blue-500/20">
                    <span className="text-5xl font-black text-white">
                      {me.name
                        ?.charAt(0)
                        ?.toUpperCase()}
                    </span>
                  </div>

                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-green-400 border-4 border-[#060816]" />
                </div>

                {/* User Info */}
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-sm font-medium mb-4">
                    AI Investor Account
                  </div>

                  <h2 className="text-5xl font-black leading-tight">
                    {me.name}
                  </h2>

                  <p className="text-xl text-gray-400 mt-3">
                    {me.email}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

              {/* Account Information */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold mb-3">
                      ACCOUNT DETAILS
                    </p>

                    <h3 className="text-3xl font-black">
                      Account Information
                    </h3>
                  </div>

                  <div className="hidden md:flex px-4 py-2 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-sm font-medium">
                    Verified User
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {/* Name */}
                  <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 hover:border-cyan-400/30 transition">
                    <div className="text-4xl mb-5">
                      👤
                    </div>

                    <div className="text-sm text-gray-400 uppercase tracking-widest mb-3">
                      Full Name
                    </div>

                    <div className="text-2xl font-bold text-white">
                      {me.name}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 hover:border-cyan-400/30 transition">
                    <div className="text-4xl mb-5">
                      ✉️
                    </div>

                    <div className="text-sm text-gray-400 uppercase tracking-widest mb-3">
                      Email Address
                    </div>

                    <div className="text-xl font-bold text-white break-all">
                      {me.email}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="rounded-3xl border border-white/10 bg-[#0f172d] p-8 hover:border-cyan-400/30 transition">
                    <div className="text-4xl mb-5">
                      📅
                    </div>

                    <div className="text-sm text-gray-400 uppercase tracking-widest mb-3">
                      Member Since
                    </div>

                    <div className="text-2xl font-bold text-white">
                      {new Date(
                        me.createdAt ||
                          Date.now()
                      ).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Stats */}
              <div className="mt-10 rounded-3xl border border-white/10 bg-[#0f172d] p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <div className="text-gray-400 text-sm uppercase tracking-widest mb-3">
                      Account Status
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />

                      <span className="text-2xl font-bold text-green-400">
                        Active
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-400 text-sm uppercase tracking-widest mb-3">
                      Platform
                    </div>

                    <div className="text-2xl font-bold text-cyan-400">
                      StockSense AI
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-400 text-sm uppercase tracking-widest mb-3">
                      Access Level
                    </div>

                    <div className="text-2xl font-bold text-blue-400">
                      Premium
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}