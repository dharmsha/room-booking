"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, ArrowRight, Loader2, Search, Building2, User, CheckCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [selectedRole, setSelectedRole] = useState("guest");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!agreeTerms) {
      setError("Please agree to the Terms & Conditions");
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    // Register logic here
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        window.location.href = `/login?role=${selectedRole}`;
      }, 2000);
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#1c1a24] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#25232d] rounded-3xl p-8 text-center border border-[#312e3b]">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-green-500/20 rounded-full">
              <CheckCircle size={48} className="text-green-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Account Created! 🎉</h2>
          <p className="text-neutral-400">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1c1a24] flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      
      <div className="w-full max-w-5xl bg-[#25232d] rounded-[28px] overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-[#312e3b] grid md:grid-cols-12 min-h-[600px] lg:min-h-[680px]">
        
        {/* LEFT SIDE */}
        <div className="md:col-span-5 relative hidden md:flex flex-col justify-between p-8 overflow-hidden bg-gradient-to-b from-[#3a2f6b] to-[#1a1631]">
          <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800')] bg-cover bg-center grayscale scale-110"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#16141d] via-[#231b44]/70 to-transparent"></div>

          <div className="relative z-10 flex items-center justify-between w-full">
            <span className="text-xl font-black tracking-wider text-white">🏠</span>
            <Link href="/" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-xs text-white/90 font-medium backdrop-blur-md transition-all active:scale-95">
              Back to website
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="relative z-10 space-y-6 mt-auto">
            <div className="space-y-2">
              <h2 className="text-2xl lg:text-3xl font-bold text-white leading-tight tracking-tight">
                {selectedRole === "host" ? "Start Earning," : "Start Your Journey"}
                <br />
                {selectedRole === "host" ? "List Your Room Today" : "Find Your Perfect Room"}
              </h2>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <span className="h-1 w-6 rounded-full bg-neutral-600"></span>
              <span className="h-1 w-6 rounded-full bg-neutral-600"></span>
              <span className="h-1 w-8 rounded-full bg-white"></span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="md:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center bg-[#1e1c25]">
          
          <div className="space-y-2 mb-6">
            <h1 className="text-3xl lg:text-4xl font-semibold text-white tracking-tight">
              Create account
            </h1>
            <p className="text-sm text-neutral-400 font-medium">
              Already have an account?{" "}
              <Link href={`/login?role=${selectedRole}`} className="text-[#9678ff] hover:text-[#b099ff] font-semibold underline underline-offset-4 transition-colors">
                Login
              </Link>
            </p>
          </div>

          {/* ROLE SELECTION */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedRole("guest")}
              className={`p-3 rounded-xl text-center transition-all ${
                selectedRole === "guest" 
                  ? "bg-[#7c5dfa]/20 border-2 border-[#7c5dfa] shadow-lg shadow-[#7c5dfa]/20" 
                  : "bg-[#25232d] border-2 border-[#312e3b] hover:border-[#7c5dfa]/50"
              }`}
            >
              <Search size={20} className={`mx-auto mb-1 ${selectedRole === "guest" ? "text-[#7c5dfa]" : "text-neutral-400"}`} />
              <p className={`text-xs font-medium ${selectedRole === "guest" ? "text-white" : "text-neutral-400"}`}>
                Room Finder
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole("host")}
              className={`p-3 rounded-xl text-center transition-all ${
                selectedRole === "host" 
                  ? "bg-[#7c5dfa]/20 border-2 border-[#7c5dfa] shadow-lg shadow-[#7c5dfa]/20" 
                  : "bg-[#25232d] border-2 border-[#312e3b] hover:border-[#7c5dfa]/50"
              }`}
            >
              <Building2 size={20} className={`mx-auto mb-1 ${selectedRole === "host" ? "text-[#7c5dfa]" : "text-neutral-400"}`} />
              <p className={`text-xs font-medium ${selectedRole === "host" ? "text-white" : "text-neutral-400"}`}>
                Room Owner
              </p>
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  required
                  className="w-full px-4 py-3 bg-[#25232d] border border-[#363342] rounded-xl text-white placeholder:text-neutral-500 focus:border-[#7c5dfa] focus:ring-1 focus:ring-[#7c5dfa] outline-none transition-all text-sm"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  required
                  className="w-full px-4 py-3 bg-[#25232d] border border-[#363342] rounded-xl text-white placeholder:text-neutral-500 focus:border-[#7c5dfa] focus:ring-1 focus:ring-[#7c5dfa] outline-none transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                required
                className="w-full px-4 py-3 bg-[#25232d] border border-[#363342] rounded-xl text-white placeholder:text-neutral-500 focus:border-[#7c5dfa] focus:ring-1 focus:ring-[#7c5dfa] outline-none transition-all text-sm"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-full px-4 pr-12 py-3 bg-[#25232d] border border-[#363342] rounded-xl text-white placeholder:text-neutral-500 focus:border-[#7c5dfa] focus:ring-1 focus:ring-[#7c5dfa] outline-none transition-all text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
                className="w-full px-4 py-3 bg-[#25232d] border border-[#363342] rounded-xl text-white placeholder:text-neutral-500 focus:border-[#7c5dfa] focus:ring-1 focus:ring-[#7c5dfa] outline-none transition-all text-sm"
              />
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#7c5dfa] bg-[#25232d] border-[#363342] rounded focus:ring-[#7c5dfa]"
              />
              <label htmlFor="terms" className="text-sm text-neutral-400">
                I agree to the{" "}
                <Link href="/terms" className="text-[#9678ff] hover:text-[#b099ff] font-medium">
                  Terms & Conditions
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7c5dfa] hover:bg-[#6b4ee3] text-white font-semibold py-3.5 rounded-xl transition-all active:scale-[0.99] shadow-lg shadow-[#7c5dfa]/10 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                `Create ${selectedRole === "host" ? "Room Owner" : "Room Finder"} Account`
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#312e3b]"></div>
            </div>
            <div className="relative flex justify-center text-xs font-medium uppercase tracking-wider">
              <span className="px-4 bg-[#1e1c25] text-neutral-500">Or register with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <button className="flex items-center justify-center gap-2.5 py-3 bg-transparent border border-[#312e3b] hover:bg-[#25232d] rounded-xl text-white font-semibold text-sm transition-all active:scale-[0.98]">
              <FcGoogle size={18} />
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2.5 py-3 bg-transparent border border-[#312e3b] hover:bg-[#25232d] rounded-xl text-white font-semibold text-sm transition-all active:scale-[0.98]">
              <FaApple size={18} className="text-white" />
              <span>Apple</span>
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link href={`/login?role=${selectedRole}`} className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              Already have an account?{" "}
              <span className="text-[#9678ff] hover:text-[#b099ff] font-medium">
                Sign in as {selectedRole === "host" ? "Room Owner" : "Room Finder"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}