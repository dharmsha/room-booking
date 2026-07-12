"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  MessageCircle, 
  Send, 
  Mail, 
  MapPin, 
  Home, 
  Heart,
  ChevronRight,
  Sparkles,
  Shield,
  Clock,
  Star,
  Building,
  Users,
  Award
} from "lucide-react";

export default function Footer() {
  const phoneNumber = "9334461083";
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Typing animation text
  const typingText = "Find Your Perfect Room";
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting) {
        if (currentIndex < typingText.length) {
          setDisplayText(typingText.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(typingText.slice(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          setIsDeleting(false);
          setTimeout(() => {}, 500);
        }
      }
    };

    const timer = setTimeout(handleTyping, 100);
    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const floatVariants = {
    float: {
      y: [0, -8, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-400 border-t border-slate-800/50 overflow-hidden">
      
      {/* ─── BACKGROUND EFFECTS ──────────────────────────────────────────────── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute -top-40 right-1/4 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] mix-blend-screen"></div>
        <div className="absolute bottom-0 left-10 w-[500px] h-[400px] bg-indigo-600/10 rounded-full blur-[160px] mix-blend-screen"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-purple-600/5 rounded-full blur-[180px]"></div>
      </div>

      {/* ─── FLOATING ACTION BUTTONS ───────────────────────────────────────── */}
      <motion.div 
        className="fixed bottom-6 right-6 z-50 flex flex-col gap-3.5"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        <motion.a
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="group relative bg-slate-900 border border-emerald-500/30 text-emerald-400 p-4 rounded-2xl shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-emerald-950/40 hover:border-emerald-400"
          aria-label="WhatsApp"
        >
          <MessageCircle size={22} className="relative z-10" />
          <span className="absolute inset-0 rounded-2xl bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </motion.a>
        
        <motion.a
          href={`tel:${phoneNumber}`}
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          className="group relative bg-slate-900 border border-blue-500/30 text-blue-400 p-4 rounded-2xl shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-blue-950/40 hover:border-blue-400"
          aria-label="Call Us"
        >
          <Phone size={22} className="relative z-10" />
          <span className="absolute inset-0 rounded-2xl bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </motion.a>
      </motion.div>

      {/* ─── MAIN FOOTER CONTENT ───────────────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:pt-24 lg:pb-12">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16"
        >
          
          {/* Brand Profile */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-4 space-y-7">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="relative bg-slate-900 border border-slate-800 p-2.5 rounded-xl shadow-inner group-hover:border-blue-500/50 transition-colors duration-300"
              >
                <Home className="text-blue-400" size={22} />
                <div className="absolute inset-0 bg-blue-500/10 blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Room<span className="text-blue-500">Finder</span>
                </h2>
                <motion.p 
                  variants={floatVariants}
                  animate="float"
                  className="text-[10px] font-bold uppercase tracking-widest text-blue-400/60"
                >
                  {displayText}
                  <span className="inline-block w-0.5 h-3 bg-blue-400 ml-0.5 animate-pulse"></span>
                </motion.p>
              </div>
            </Link>
            
            <motion.p 
              variants={itemVariants}
              className="text-sm leading-relaxed text-slate-400 max-w-sm"
            >
              Find the perfect room for your stay. Connect with verified hosts and book with absolute peace of mind.
            </motion.p>

            {/* Quick Contact Micro-Cards */}
            <motion.div variants={itemVariants} className="space-y-3 max-w-sm">
              <motion.a
                whileHover={{ x: 5, borderColor: "#3b82f6" }}
                href={`tel:${phoneNumber}`}
                className="group flex items-center gap-4 bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl transition-all hover:bg-slate-900/30"
              >
                <div className="p-2 rounded-lg bg-slate-900 text-slate-400 group-hover:text-blue-400 transition-colors">
                  <Phone size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Call Us</p>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">+91 {phoneNumber}</span>
                </div>
              </motion.a>
              
              <motion.a
                whileHover={{ x: 5, borderColor: "#3b82f6" }}
                href="mailto:support@roomfinder.com"
                className="group flex items-center gap-4 bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl transition-all hover:bg-slate-900/30"
              >
                <div className="p-2 rounded-lg bg-slate-900 text-slate-400 group-hover:text-blue-400 transition-colors">
                  <Mail size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Email Us</p>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">support@roomfinder.com</span>
                </div>
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex gap-3">
              {[
                { icon: "📱", label: "Instagram", link: "#" },
                { icon: "🐦", label: "Twitter", link: "#" },
                { icon: "📺", label: "YouTube", link: "#" },
                { icon: "💼", label: "LinkedIn", link: "#" },
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.link}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Navigation Link Lists */}
          <motion.div variants={itemVariants} className="lg:col-span-2 lg:pl-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 flex items-center gap-2">
              <motion.span 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
              ></motion.span>
              Explore
            </h3>
            <ul className="space-y-3.5">
              {[
                { name: "Home", path: "/" },
                { name: "Browse Rooms", path: "/rooms" },
                { name: "List Your Room", path: "/list-room" },
                { name: "My Bookings", path: "/bookings" },
                { name: "About Us", path: "/about" },
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.path} 
                    className="group flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ChevronRight size={14} className="text-slate-700 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 flex items-center gap-2">
              <motion.span 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
              ></motion.span>
              Support
            </h3>
            <ul className="space-y-3.5">
              {[
                { name: "FAQs", path: "/faq" },
                { name: "Contact Us", path: "/contact" },
                { name: "Privacy Policy", path: "/privacy" },
                { name: "Terms & Conditions", path: "/terms" },
                { name: "Refund Policy", path: "/refund" },
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.path} 
                    className="group flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ChevronRight size={14} className="text-slate-700 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Premium Newsletter Card */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-4">
            <motion.div 
              whileHover={{ boxShadow: "0 20px 60px rgba(59,130,246,0.1)" }}
              className="relative bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 p-6 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl"></div>
              
              <div className="relative">
                <motion.div 
                  variants={pulseVariants}
                  animate="pulse"
                  className="flex items-center gap-2 mb-3"
                >
                  <Sparkles size={15} className="text-blue-400" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200">Newsletter</h3>
                </motion.div>
                
                <p className="text-sm text-slate-400 mb-5 leading-relaxed">
                  Subscribe to receive curated premium deals and listing updates directly.
                </p>
                
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-900/50 border border-slate-800 text-white text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-600"
                      required
                    />
                    <Mail size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600" />
                  </div>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
                  >
                    Subscribe
                    <Send size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </form>

                <AnimatePresence>
                  {isSubscribed && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-3 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-xs text-center"
                    >
                      ✅ Subscribed successfully!
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Feature/Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-6 border-t border-slate-800/50 flex flex-wrap gap-3 justify-center md:justify-start"
        >
          {[
            { icon: <Shield size={13} />, text: "Verified Hosts" },
            { icon: <Clock size={13} />, text: "24/7 Priority Support" },
            { icon: <Star size={13} />, text: "4.9 Rated Platform" },
            { icon: <Building size={13} />, text: "1000+ Listings" },
            { icon: <Users size={13} />, text: "5000+ Happy Users" },
            { icon: <Award size={13} />, text: "Trusted Since 2024" },
          ].map((badge, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2, borderColor: "#3b82f6" }}
              className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 transition-all duration-300"
            >
              <span className="text-blue-500">{badge.icon}</span>
              <span>{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Sub-bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-8 pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600"
        >
          <p className="flex items-center gap-2">
            © {new Date().getFullYear()} RoomFinder. All Rights Reserved.
            <span className="text-slate-700">|</span>
            <span className="text-slate-500">Developed by <span className="text-blue-400 font-medium">Dharm Kumar</span></span>
          </p>
          
          <div className="flex items-center gap-4">
            <motion.span 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-1.5 text-slate-500"
            >
              <Heart size={11} className="text-red-500 fill-red-500/20" />
              Made with ❤️ in India
            </motion.span>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}