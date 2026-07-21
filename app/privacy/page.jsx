"use client";

import { motion } from "framer-motion";
import { 
  Shield, 
  Lock, 
  Eye, 
  Database, 
  Cookie, 
  Mail, 
  Phone, 
  MapPin,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";

export default function PrivacyPolicy() {
  const sections = [
    {
      id: 1,
      icon: <Info className="text-blue-400" size={20} />,
      title: "Information We Collect",
      content: [
        "Personal identification information (Name, email address, phone number, etc.)",
        "Booking and transaction history",
        "Device and browser information",
        "Location data (with your consent)",
        "Communication preferences and feedback"
      ]
    },
    {
      id: 2,
      icon: <Lock className="text-green-400" size={20} />,
      title: "How We Use Your Information",
      content: [
        "To process and confirm your room bookings",
        "To provide customer support and respond to inquiries",
        "To improve our services and personalize your experience",
        "To send you updates, promotions, and relevant information",
        "To ensure platform security and prevent fraud"
      ]
    },
    {
      id: 3,
      icon: <Database className="text-purple-400" size={20} />,
      title: "Data Storage & Security",
      content: [
        "We use bank-level encryption to protect your data",
        "All information is stored on secure servers",
        "Regular security audits and monitoring",
        "We never share your data with third parties without consent",
        "Data retention policy compliant with applicable laws"
      ]
    },
    {
      id: 4,
      icon: <Cookie className="text-orange-400" size={20} />,
      title: "Cookies & Tracking",
      content: [
        "We use cookies to enhance your browsing experience",
        "Essential cookies for platform functionality",
        "Analytics cookies to improve our services",
        "You can control cookie preferences in your browser",
        "Third-party tracking is limited to essential services"
      ]
    },
    {
      id: 5,
      icon: <Shield className="text-red-400" size={20} />,
      title: "Your Rights",
      content: [
        "Access your personal data at any time",
        "Request corrections to inaccurate information",
        "Request deletion of your data (subject to legal requirements)",
        "Withdraw consent for marketing communications",
        "Opt-out of data collection for analytics"
      ]
    },
    {
      id: 6,
      icon: <Eye className="text-cyan-400" size={20} />,
      title: "Third-Party Services",
      content: [
        "We work with trusted payment processors",
        "Analytics services to improve user experience",
        "Email service providers for communications",
        "All third-party services are GDPR compliant",
        "We never sell your data to advertisers"
      ]
    }
  ];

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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* ─── HERO SECTION ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          <div className="absolute -top-40 right-1/4 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-0 left-10 w-[500px] h-[400px] bg-purple-600/10 rounded-full blur-[160px]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-2 mb-6"
          >
            <div className="flex items-center gap-2 text-blue-400 text-sm font-mono">
              <Shield size={16} />
              <span>Privacy & Policy</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
              Your Privacy Matters
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We are committed to protecting your privacy and ensuring the security 
            of your personal information. Read our policy to understand how we 
            handle your data.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "backOut" }}
            className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 mx-auto rounded-full mt-6 w-48"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-full text-sm text-gray-400">
              <CheckCircle size={16} className="text-green-400" />
              <span>Last Updated: January 2026</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-full text-sm text-gray-400">
              <AlertCircle size={16} className="text-yellow-400" />
              <span>Effective Immediately</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── POLICY SECTIONS ──────────────────────────────────────────── */}
      <section className="relative py-12 px-4">
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-blue-500/10 via-purple-500/5 to-transparent pointer-events-none"></div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-6"
        >
          {sections.map((section) => (
            <motion.div
              key={section.id}
              variants={itemVariants}
              className="group bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500/50 transition-colors">
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      {section.title}
                    </h2>
                    <ul className="space-y-2.5">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                          <ChevronRight size={14} className="text-blue-400 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── CONTACT SECTION ──────────────────────────────────────────── */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl p-8 md:p-10 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-3">
              Have Questions About Our Privacy Policy?
            </h2>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto">
              Our team is here to help. Reach out to us anytime and we&apos;ll 
              be happy to clarify any concerns about your data privacy.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <Mail size={18} className="text-blue-400" />
                <span className="text-sm text-gray-300">privacy@roomfinder.com</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <Phone size={18} className="text-green-400" />
                <span className="text-sm text-gray-300">+91 93344 61083</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <MapPin size={18} className="text-purple-400" />
                <span className="text-sm text-gray-300">India</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-blue-500/25 transition-shadow duration-300"
            >
              Contact Privacy Team
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER NOTE ──────────────────────────────────────────────── */}
      <section className="relative py-8 px-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-gray-600">
            RoomFinder is committed to protecting your privacy. This policy is 
            compliant with applicable data protection laws and regulations.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © {new Date().getFullYear()} RoomFinder. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}