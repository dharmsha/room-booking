"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Scale, 
  Users, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle,
  ChevronRight,
  Shield,
  Clock,
  Gift,
  Home,
  BookOpen,
  Lock,
  Globe,
  MessageCircle
} from "lucide-react";

export default function TermsConditions() {
  const sections = [
    {
      id: 1,
      icon: <FileText className="text-blue-400" size={20} />,
      title: "Acceptance of Terms",
      content: [
        "By using RoomFinder, you agree to these Terms & Conditions",
        "If you do not agree, please do not use our services",
        "We reserve the right to update terms at any time",
        "Continued use constitutes acceptance of changes",
        "These terms apply to all users of the platform"
      ]
    },
    {
      id: 2,
      icon: <Users className="text-green-400" size={20} />,
      title: "User Accounts & Registration",
      content: [
        "You must be 18+ years old to create an account",
        "Provide accurate and complete registration information",
        "You are responsible for maintaining account security",
        "Notify us immediately of any unauthorized use",
        "We reserve the right to suspend accounts for violations"
      ]
    },
    {
      id: 3,
      icon: <Home className="text-purple-400" size={20} />,
      title: "Room Listings & Bookings",
      content: [
        "Hosts must provide accurate room descriptions and photos",
        "All prices are listed in the local currency",
        "Bookings are confirmed upon payment completion",
        "Cancellation policies are clearly stated before booking",
        "We verify all listings for quality and accuracy"
      ]
    },
    {
      id: 4,
      icon: <CreditCard className="text-orange-400" size={20} />,
      title: "Payments & Refunds",
      content: [
        "Payments are processed through secure payment gateways",
        "Full refund available if cancellation is within policy",
        "Partial refunds may apply based on timing",
        "Security deposits may be required for some listings",
        "All transactions are encrypted and secure"
      ]
    },
    {
      id: 5,
      icon: <Scale className="text-red-400" size={20} />,
      title: "User Responsibilities",
      content: [
        "Treat hosts and properties with respect",
        "Follow house rules provided by the host",
        "Report any issues or damages immediately",
        "Do not use the platform for illegal activities",
        "Maintain honest and transparent communication"
      ]
    },
    {
      id: 6,
      icon: <Shield className="text-cyan-400" size={20} />,
      title: "Liability & Disclaimers",
      content: [
        "We act as a platform connecting hosts and guests",
        "We are not responsible for host-guest disputes",
        "We do not guarantee the accuracy of all listings",
        "We are not liable for any damages or losses",
        "Use the platform at your own risk"
      ]
    },
    {
      id: 7,
      icon: <Lock className="text-yellow-400" size={20} />,
      title: "Privacy & Data Protection",
      content: [
        "We collect minimal data required for bookings",
        "Your data is never sold to third parties",
        "We use industry-standard security measures",
        "You can request data deletion at any time",
        "Full privacy policy available on the site"
      ]
    },
    {
      id: 8,
      icon: <Globe className="text-indigo-400" size={20} />,
      title: "International Use",
      content: [
        "Service available in multiple countries",
        "Local laws apply to each booking",
        "Taxes and fees vary by location",
        "Currency conversion rates apply",
        "Support available in multiple languages"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
          <div className="absolute -top-40 left-1/4 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[140px]"></div>
          <div className="absolute -top-20 right-1/4 w-[500px] h-[400px] bg-purple-600/10 rounded-full blur-[160px]"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-cyan-600/5 rounded-full blur-[130px]"></div>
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
              <FileText size={16} />
              <span>Terms & Conditions</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
              Our Terms & Conditions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Please read these terms carefully before using our platform. 
            By using RoomFinder, you agree to be bound by these conditions.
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
              <Clock size={16} className="text-blue-400" />
              <span>Effective Immediately</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-full text-sm text-gray-400">
              <Gift size={16} className="text-orange-400" />
              <span>Version 2.0</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TERMS SECTIONS ──────────────────────────────────────────── */}
      <section className="relative py-12 px-4">
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-blue-500/10 via-purple-500/5 to-transparent pointer-events-none"></div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-5"
        >
          {sections.map((section) => (
            <motion.div
              key={section.id}
              variants={itemVariants}
              className="group bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500/50 transition-colors flex-shrink-0">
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

      {/* ─── AGREEMENT SECTION ────────────────────────────────────────── */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8 md:p-10 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-blue-500/10 rounded-full border border-blue-500/20">
                <BookOpen size={32} className="text-blue-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Agreement to Terms
            </h2>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto">
              By creating an account or using our platform, you acknowledge 
              that you have read, understood, and agree to be bound by these 
              Terms & Conditions. If you do not agree, please refrain from 
              using our services.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-blue-500/25 transition-shadow duration-300"
              >
                I Agree to the Terms
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-slate-800/50 border border-slate-700 text-gray-400 px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-300"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT SECTION ──────────────────────────────────────────── */}
      <section className="relative py-12 px-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl p-6 text-center"
            >
              <MessageCircle size={24} className="text-blue-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Questions About Terms?</h3>
              <p className="text-gray-400 text-sm mb-4">
                Our legal team is available to clarify any concerns
              </p>
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                Contact Legal Team →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl p-6 text-center"
            >
              <AlertTriangle size={24} className="text-yellow-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Report a Violation</h3>
              <p className="text-gray-400 text-sm mb-4">
                Found a violation of our terms? Let us know
              </p>
              <button className="text-yellow-400 hover:text-yellow-300 text-sm font-medium transition-colors">
                Report Now →
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER NOTE ──────────────────────────────────────────────── */}
      <section className="relative py-8 px-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-gray-600">
            These Terms & Conditions are legally binding. By using RoomFinder, 
            you agree to comply with all applicable laws and regulations.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © {new Date().getFullYear()} RoomFinder. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}