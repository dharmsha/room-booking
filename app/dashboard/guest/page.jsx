"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Home, 
  Calendar, 
  Heart, 
  Settings, 
  LogOut, 
  User,
  Search,
  Star,
  Clock
} from "lucide-react"

export default function GuestDashboard() {
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push("/login?role=guest")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl">
                <User size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, {user.name}!</h1>
                <p className="text-slate-400">Guest • Find your perfect room to stay</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white px-4 py-2 bg-white/5 rounded-xl transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-sm text-slate-400">Total Bookings</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-sm text-slate-400">Upcoming Stays</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-sm text-slate-400">Favorite Rooms</p>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/rooms" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
            <Search size={24} className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-semibold">Browse Rooms</h3>
            <p className="text-sm text-slate-400">Find your perfect stay</p>
          </Link>
          <Link href="/bookings" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
            <Calendar size={24} className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-semibold">My Bookings</h3>
            <p className="text-sm text-slate-400">View your reservations</p>
          </Link>
          <Link href="/favorites" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
            <Heart size={24} className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-semibold">Favorites</h3>
            <p className="text-sm text-slate-400">Saved properties</p>
          </Link>
        </div>
      </div>
    </div>
  )
}