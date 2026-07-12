"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  Menu, X, Home, Search, PlusCircle, User, LogIn,
  LogOut, ChevronDown, Heart, Calendar, 
  HelpCircle, Info, Phone, LayoutDashboard, UserCircle, DoorOpen
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  // Scroll effect handler
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await fetchUserData(currentUser.uid);
      } else {
        setUser(null);
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const fetchUserData = async (uid) => {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        setUserData(userDoc.data());
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setDropdownOpen(false);
    setIsOpen(false);
    router.push("/");
  };

  const handleNavigation = (role) => {
    setIsOpen(false);
    router.push(`/login?role=${role}`);
  };

  // Nav links
  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Phone },
    { name: "Browse Rooms", path: "/rooms", icon: Search },
  ];

  const isActive = (path) => pathname === path;

  const getInitials = () => {
    if (userData?.fullName) {
      return userData.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    }
    return user?.email?.[0]?.toUpperCase() || "U";
  };

  const getDisplayName = () => {
    return userData?.fullName || user?.displayName || user?.email?.split("@")[0] || "User";
  };

  const getUserRole = () => {
    return userData?.userType || userData?.role || "guest";
  };

  const getDashboardPath = () => {
    const role = getUserRole();
    if (role === "room_owner") return "/dashboard/owner";
    if (role === "room_finder") return "/dashboard/finder";
    return "/dashboard";
  };

  // Owner menu items
  const ownerMenuItems = [
    { name: "Dashboard", path: "/dashboard/owner", icon: LayoutDashboard, color: "text-blue-500" },
    { name: "My Properties", path: "/owner/rooms", icon: Home, color: "text-emerald-500" },
    { name: "My Bookings", path: "/owner/bookings", icon: Calendar, color: "text-indigo-500" },
    { name: "Interests", path: "/owner/interests", icon: Heart, color: "text-rose-500" },
    { name: "Profile Settings", path: "/profile", icon: UserCircle, color: "text-amber-500" },
  ];

  // Finder menu items
  const finderMenuItems = [
    { name: "Dashboard", path: "/dashboard/finder", icon: LayoutDashboard, color: "text-blue-500" },
    { name: "Browse Rooms", path: "/rooms", icon: Search, color: "text-cyan-500" },
    { name: "My Bookings", path: "/finder/bookings", icon: Calendar, color: "text-indigo-500" },
    { name: "Saved Rooms", path: "/rooms/saved", icon: Heart, color: "text-rose-500" },
    { name: "Profile Settings", path: "/profile", icon: UserCircle, color: "text-amber-500" },
  ];

  // Get menu items based on user role
  const getMenuItems = () => {
    const role = getUserRole();
    if (role === "room_owner") return ownerMenuItems;
    if (role === "room_finder") return finderMenuItems;
    return [];
  };

  const menuItems = getMenuItems();

  return (
    <nav
      className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl py-3 shadow-lg border-b border-slate-200/40"
          : "bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className={`p-2.5 rounded-xl transition-all duration-300 ${
            scrolled ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md text-white" : "bg-white/20 text-white"
          } group-hover:scale-105 group-hover:rotate-[-3deg]`}>
            <DoorOpen size={22} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`text-xl font-black tracking-tight transition-colors ${
              scrolled ? "text-slate-900" : "text-white"
            }`}>
              Room<span className={scrolled ? "text-blue-600" : "text-blue-300"}>Finder</span>
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
              scrolled ? "text-slate-400" : "text-blue-100/80"
            }`}>
              Book Your Stay
            </span>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center space-x-1 font-semibold">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`px-4 py-2 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 ${
                  isActive(link.path)
                    ? scrolled 
                      ? "bg-blue-50 text-blue-600 shadow-sm" 
                      : "bg-white/20 text-white shadow-md backdrop-blur-sm"
                    : scrolled 
                      ? "text-slate-600 hover:text-blue-600 hover:bg-slate-50/80" 
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon size={16} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* DESKTOP AUTH / USER PROFILE */}
        <div className="hidden lg:flex items-center gap-3">
          {loading ? (
            <div className="h-9 w-28 bg-slate-200/60 rounded-full animate-pulse"></div>
          ) : user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-2.5 p-1.5 pr-3.5 rounded-full border transition-all duration-300 hover:shadow-md ${
                  scrolled
                    ? "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800"
                    : "bg-white/10 border-white/10 hover:bg-white/20 text-white"
                }`}
              >
                <div className="relative">
                  {userData?.photoURL ? (
                    <img
                      src={userData.photoURL}
                      alt={getDisplayName()}
                      className="w-8 h-8 rounded-full object-cover border border-white/40 shadow-sm"
                    />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-inner ${
                      scrolled ? "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white" : "bg-white/20 text-white"
                    }`}>
                      {getInitials()}
                    </div>
                  )}
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-sm font-bold max-w-[90px] truncate">
                  {getDisplayName()}
                </span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu - Role Based */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fadeInDown origin-top-right">
                  <div className="px-5 py-4 bg-gradient-to-br from-blue-50/60 to-indigo-50/60 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                        {getInitials()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-800 truncate leading-tight">{getDisplayName()}</p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{user?.email}</p>
                        <span className="inline-block mt-1.5 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-[9px] font-bold uppercase tracking-wider">
                          {getUserRole() === "room_owner" ? "🏠 Room Owner" : "🔍 Room Finder"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="py-2 px-1.5 space-y-0.5">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          href={item.path}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-600 font-medium text-sm hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
                        >
                          <Icon size={16} className={item.color} />
                          {item.name}
                        </Link>
                      );
                    })}

                    <div className="border-t border-slate-100 my-1 mx-2"></div>

                    <Link
                      href="/help"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-600 font-medium text-sm hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
                    >
                      <HelpCircle size={16} className="text-slate-400" />
                      Help & Support
                    </Link>
                  </div>

                  <div className="px-3 py-2.5 border-t border-slate-100 bg-slate-50/50">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-xl font-bold text-sm hover:bg-rose-100 transition-colors"
                    >
                      <LogOut size={15} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => handleNavigation("guest")}
              className={`text-sm font-bold px-5 py-2.5 rounded-full transition-all flex items-center gap-2 active:scale-95 ${
                scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
              }`}
            >
              <LogIn size={16} />
              Sign In
            </button>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-xl transition-all ${
              scrolled ? "text-slate-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE RESPONSIVE DRAWER */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-b border-slate-100 shadow-2xl ${
        isOpen ? "max-h-[850px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
      }`}>
        <div className="px-5 py-6 space-y-3.5">
          {user && (
            <div className="flex items-center gap-3.5 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl mb-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-base shadow-md">
                {getInitials()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-800 text-base truncate leading-tight">{getDisplayName()}</p>
                <p className="text-xs text-slate-500 truncate mt-0.5">{user?.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-[9px] font-bold uppercase tracking-wider">
                  {getUserRole() === "room_owner" ? "🏠 Owner" : "🔍 Finder"}
                </span>
              </div>
            </div>
          )}

          {/* Nav links */}
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 text-base font-bold px-4 py-2.5 rounded-xl transition ${
                  isActive(link.path) 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon size={20} />
                {link.name}
              </Link>
            );
          })}

          {user ? (
            <>
              <div className="border-t border-slate-100 my-2 pt-2"></div>
              {/* Mobile menu - role based */}
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-base font-bold px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 transition"
                  >
                    <Icon size={20} className={item.color} />
                    {item.name}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 text-base font-bold px-4 py-2.5 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 transition text-left mt-2"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </>
          ) : (
            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={() => handleNavigation("guest")}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center gap-2 hover:opacity-95 transition text-sm shadow-md"
              >
                <LogIn size={18} />
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </nav>
  );
}