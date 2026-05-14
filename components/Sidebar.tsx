import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Sidebar() {
  const router = useRouter()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/new-prediction', label: 'New Prediction', icon: '🔮' },
    { href: '/history', label: 'History', icon: '📈' },
    { href: '/research', label: 'Research', icon: '🔬' },
    { href: '/profile', label: 'Profile', icon: '👤' },
  ]

  return (
    <aside className="group fixed left-0 top-0 z-50 h-screen w-[90px] hover:w-[280px] transition-all duration-300 ease-in-out">
      {/* Background */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-2xl border-r border-white/10" />

      {/* Glow */}
      <div className="absolute -right-10 top-20 h-60 w-60 bg-cyan-400/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-500" />

      <div className="relative h-full flex flex-col px-4 py-6 overflow-hidden">
        {/* Logo */}
        <div className="flex items-center gap-4 px-3 mb-10 min-h-[60px]">
          <div className="min-w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <span className="text-white font-black text-xl">AI</span>
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
            <h1 className="text-xl font-bold text-white tracking-tight">
              StockSense AI
            </h1>

            <p className="text-xs text-gray-400 -mt-1">
              AI Financial Intelligence
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-3">
          {navItems.map(item => {
            const active = router.pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-4 px-4 h-16 rounded-2xl transition-all duration-300 overflow-hidden group/item ${
                  active
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {/* Hover Glow */}
                {!active && (
                  <div className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition bg-gradient-to-r from-cyan-400/10 to-blue-500/10" />
                )}

                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center min-w-[28px] text-2xl">
                  {item.icon}
                </div>

                {/* Label */}
                <span className="relative z-10 text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition duration-200">
                  {item.label}
                </span>

                {/* Active Dot */}
                {active && (
                  <div className="absolute right-4 w-2 h-2 rounded-full bg-white" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Card */}
        <div className="mt-auto opacity-0 group-hover:opacity-100 transition duration-300">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 overflow-hidden relative">
            <div className="absolute top-0 right-0 h-24 w-24 bg-cyan-400/10 blur-2xl rounded-full" />

            <div className="relative z-10">
              <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2">
                AI STATUS
              </p>

              <h3 className="text-white font-bold text-lg leading-tight">
                Market Intelligence Active
              </h3>

              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                Realtime forecasting and sentiment tracking enabled.
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                <span className="text-green-400 text-sm font-medium">
                  System Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}