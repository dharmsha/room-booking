"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, ArrowRight, ShieldCheck, Sparkles, Star, Home, DollarSign } from "lucide-react";

export default function Hero() {
  const [city, setCity] = useState("");
  const [type, setType] = useState("all");

  return (
    <section className="relative w-full min-h-screen bg-[#030712] text-slate-300 overflow-hidden pt-32 sm:pt-36 lg:pt-44 pb-20 flex items-center">
      
      {/* Background Cyber Tech Grid Mesh & Premium Radial Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293718_1px,transparent_1px),linear-gradient(to_bottom,#1f293718_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      
      {/* Dynamic Animated Ambient Lights */}
      <div className="absolute top-10 left-1/4 w-[500px] lg:w-[700px] h-[400px] bg-gradient-to-tr from-blue-600/15 to-indigo-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse duration-[8000ms]"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] lg:w-[600px] h-[400px] bg-gradient-to-br from-cyan-500/15 to-purple-500/10 rounded-full blur-[160px] pointer-events-none animate-pulse duration-[6000ms] delay-2000"></div>

      {/* Main Responsive Grid Container */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 xl:px-16 relative z-10">
        <div className="grid lg:grid-cols-12 items-center gap-16 lg:gap-8 xl:gap-12">

          {/* Left Side Console Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">

            {/* Glowing Tech Live Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-950/30 text-blue-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.15)] animate-fade-in">
              <Sparkles size={14} className="text-cyan-400 animate-spin duration-[5000ms]" />
              <span className="tracking-wide">India's Smartest Broker-Free Room Network</span>
            </div>

            {/* Micro-Typography & Headline Staging */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black leading-[1.1] text-white tracking-tight">
              Find Your Next
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 drop-shadow-[0_2px_20px_rgba(34,211,238,0.3)]">
                Luxury Space.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl font-medium">
              Discover handpicked executive rooms, co-living spaces, and premium PGs. 100% verified owners, zero platform brokerage, and seamless instant move-in.
            </p>

            {/* Advanced Modular Search Console */}
            <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-3 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl flex flex-col sm:flex-row gap-3 max-w-3xl group hover:border-blue-500/20 transition-all duration-300">
              
              {/* Locality Input Module */}
              <div className="flex items-center flex-1 gap-2.5 px-3 py-2 sm:py-0 border-b sm:border-b-0 sm:border-r border-neutral-800/60">
                <MapPin className="text-cyan-400 flex-shrink-0" size={18} />
                <input
                  type="text"
                  placeholder="Enter city or locality..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full outline-none text-white bg-transparent text-sm sm:text-base placeholder:text-neutral-600 font-medium"
                />
              </div>

              {/* Room Type Dropdown Selector */}
              <div className="flex items-center gap-2 px-3 py-2 sm:py-0 pointer-events-auto">
                <Home className="text-purple-400 flex-shrink-0" size={18} />
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value)}
                  className="bg-transparent text-slate-300 text-sm focus:outline-none cursor-pointer pr-4 font-semibold native-select-custom appearance-none [&>option]:bg-[#030712] [&>option]:text-white"
                >
                  <option value="all">All Spaces</option>
                  <option value="room">Single Room</option>
                  <option value="pg">Premium PG</option>
                  <option value="flat">Shared Flat</option>
                </select>
              </div>

              {/* Primary Call Action Trigger */}
              <button className="bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] text-white px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] font-bold text-sm sm:text-base flex-shrink-0">
                <Search size={18} />
                Search
              </button>
            </div>

            {/* Trust Footprint Metrics */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-neutral-500 pt-1">
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-400" /> 100% Owner Verified</div>
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 hidden sm:block"></div>
              <div className="flex items-center gap-2"><Star size={16} className="text-yellow-500 fill-yellow-500/20" /> 4.9 Smart Rating</div>
            </div>

            {/* Secondary Utility Controls */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/rooms"
                className="bg-neutral-950 border border-neutral-800 hover:border-blue-500/40 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl flex items-center gap-3 font-bold text-sm sm:text-base transition-all active:scale-[0.98] shadow-md group/btn"
              >
                Browse Interactive Map
                <ArrowRight size={18} className="text-blue-400 group-hover/btn:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/contact"
                className="bg-transparent hover:bg-white/5 border border-neutral-800/60 text-slate-400 hover:text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition text-center flex items-center justify-center"
              >
                Schedule Virtual Tour
              </Link>
            </div>

          </div>

          {/* Right Side Graphics Showcase Grid */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0 pb-16 lg:pb-0 flex justify-center lg:justify-end">
            
            {/* Visual Backplate Mesh Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-cyan-500/5 rounded-3xl blur-2xl transform scale-95 pointer-events-none"></div>

            {/* Main Luxury Frame Showcase */}
            <div className="relative w-full max-w-[400px] lg:max-w-none aspect-[4/3] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_35px_70px_rgba(0,0,0,0.8)] border border-neutral-800 group/img transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
                alt="Curated Room Setup"
                className="w-full h-full object-cover scale-105 group-hover/img:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80"></div>
            </div>

            {/* Floating Overlay Badge 1: Statistics Accent */}
            <div className="absolute -bottom-6 left-4 sm:left-6 bg-neutral-950/95 border border-neutral-800 rounded-2xl shadow-2xl px-6 sm:px-7 py-4 backdrop-blur-md max-w-[220px] sm:max-w-xs transition-all hover:-translate-y-1 duration-300">
              <p className="text-[10px] sm:text-xs font-bold text-neutral-500 uppercase tracking-widest">
                Premium Spaces
              </p>
              <h2 className="text-3xl sm:text-4xl font-black mt-0.5 text-white tracking-tight">
                15,000+
              </h2>
              <p className="text-emerald-400 text-xs font-bold mt-2.5 flex items-center gap-1.5">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Live Availability
              </p>
            </div>

            {/* Floating Overlay Badge 2: Premium Feature Attribute */}
            <div className="absolute -top-5 right-2 sm:-right-4 bg-neutral-950/95 border border-neutral-800 rounded-xl shadow-xl p-3 backdrop-blur-md hidden sm:flex items-center gap-3 transition-all hover:scale-105 duration-300">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <DollarSign size={16} />
              </div>
              <div>
                <p className="text-xs font-black text-white">0% Brokerage</p>
                <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Direct Landlord Communication</p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}