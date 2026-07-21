"use client";

import { motion } from "framer-motion";
import { 
  DollarSign, 
  Clock, 
  Shield, 
  CreditCard, 
  AlertCircle, 
  CheckCircle,
  ChevronRight,
  Calendar,
  Mail,
  Phone,
  MapPin,
  RefreshCw,
  FileText,
  HelpCircle,
  ThumbsUp
} from "lucide-react";

export default function RefundPolicy() {
  const sections = [
    {
      id: 1,
      icon: <Clock className="text-blue-400" size={20} />,
      title: "Cancellation Period",
      content: [
        "Free cancellation within 24 hours of booking",
        "Full refund if canceled at least 7 days before check-in",
        "50% refund if canceled 3-6 days before check-in",
        "No refund if canceled less than 48 hours before check-in",
        "Special rates may have different cancellation policies"
      ]
    },
    {
      id: 2,
      icon: <DollarSign className="text-green-400" size={20} />,
      title: "Refund Process",
      content: [
        "Refunds are processed within 5-7 business days",
        "Refund will be issued to the original payment method",
        "You will receive a confirmation email after processing",
        "International payments may take longer to process",
        "Refund amount will be in the original currency"
      ]
    },
    {
      id: 3,
      icon: <CreditCard className="text-purple-400" size={20} />,
      title: "Payment Methods",
      content: [
        "Credit/Debit cards (Visa, Mastercard, RuPay)",
        "Net Banking (All major banks)",
        "UPI (Google Pay, PhonePe, Paytm)",
        "Wallet (Paytm, Amazon Pay)",
        "Refund to the same payment method used for booking"
      ]
    },
    {
      id: 4,
      icon: <Calendar className="text-orange-400" size={20} />,
      title: "Special Cases",
      content: [
        "Health emergencies: Full refund with valid documentation",
        "Natural disasters: Full refund or rescheduling options",
        "Host cancellation: Full refund + 20% bonus credit",
        "Technical issues: Full refund for platform errors",
        "Government restrictions: Flexible cancellation options"
      ]
    },
    {
      id: 5,
      icon: <Shield className="text-red-400" size={20} />,
      title: "Non-Refundable Items",
      content: [
        "Booking fees and service charges",
        "Cancellation protection fees",
        "Special event bookings (concerts, festivals)",
        "Non-refundable rate plans (clearly marked)",
        "Additional services booked separately"
      ]
    },
    {
      id: 6,
      icon: <RefreshCw className="text-cyan-400" size={20} />,
      title: "Refund Timeline",
      content: [
        "Initial request acknowledgment: Within 24 hours",
        "Processing time: 3-5 business days",
        "Funds reflect in account: 5-7 business days",
        "International transactions: Up to 10 business days",
        "Weekend delays: Processing on next business day"
      ]
    },
    {
      id: 7,
      icon: <HelpCircle className="text-yellow-400" size={20} />,
      title: "Frequently Asked Questions",
      content: [
        "Can I modify my booking instead of canceling? Yes, free modification available",
        "Will I get a full refund if I cancel early? Yes, within the free cancellation period",
        "What if the host cancels my booking? You get a full refund + 20% bonus",
        "How long does the refund take? 5-7 business days on average",
        "Can I get a refund on a non-refundable booking? Only in special cases"
      ]
    },
    {
      id: 8,
      icon: <ThumbsUp className="text-indigo-400" size={20} />,
      title: "Our Commitment",
      content: [
        "Transparent refund policies with no hidden charges",
        "Dedicated support team for refund assistance",
        "Fair treatment for all cancellation cases",
        "Quick processing to minimize wait times",
        "Full compliance with consumer protection laws"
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
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
          <div className="absolute -top-40 left-1/4 w-[600px] h-[350px] bg-green-600/10 rounded-full blur-[140px]"></div>
          <div className="absolute -top-20 right-1/4 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-[160px]"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-purple-600/5 rounded-full blur-[130px]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-green-500/10 border border-green-500/20 rounded-full px-6 py-2 mb-6"
          >
            <div className="flex items-center gap-2 text-green-400 text-sm font-mono">
              <DollarSign size={16} />
              <span>Refund Policy</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
              Our Refund Policy
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We want you to be completely satisfied with your booking. 
            Here's our transparent refund policy for your peace of mind.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "backOut" }}
            className="h-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 mx-auto rounded-full mt-6 w-48"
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
              <FileText size={16} className="text-purple-400" />
              <span>Version 1.5</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── REFUND SECTIONS ──────────────────────────────────────────── */}
      <section className="relative py-12 px-4">
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-green-500/10 via-blue-500/5 to-transparent pointer-events-none"></div>
        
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
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-green-500/50 transition-colors flex-shrink-0">
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors">
                      {section.title}
                    </h2>
                    <ul className="space-y-2.5">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                          <ChevronRight size={14} className="text-green-400 mt-1 flex-shrink-0" />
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

      {/* ─── REFUND PROCESS TIMELINE ──────────────────────────────────── */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900/50 to-black/50 border border-slate-800/50 rounded-2xl p-8 md:p-10"
          >
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-400">
                Refund Process Timeline
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { step: "1", title: "Request", desc: "Submit refund request", icon: <Mail size={20} /> },
                { step: "2", title: "Verify", desc: "Review & verify details", icon: <Shield size={20} /> },
                { step: "3", title: "Process", desc: "Process refund (3-5 days)", icon: <Clock size={20} /> },
                { step: "4", title: "Complete", desc: "Funds in your account", icon: <CheckCircle size={20} /> }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="relative">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-green-500/20">
                      {item.step}
                    </div>
                    {idx < 3 && (
                      <div className="hidden md:block absolute top-8 left-[60%] w-[calc(100%-60px)] h-0.5 bg-gradient-to-r from-green-500 to-blue-500"></div>
                    )}
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-center text-green-400 mb-1">
                      {item.icon}
                    </div>
                    <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                    <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT & SUPPORT ──────────────────────────────────────────── */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-8 md:p-10 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-500/10 rounded-full border border-green-500/20">
                <AlertCircle size={32} className="text-green-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Need Help with Refund?
            </h2>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto">
              Our support team is here to assist you with any refund-related 
              questions or concerns. We're committed to resolving issues quickly.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <Mail size={18} className="text-green-400" />
                <span className="text-sm text-gray-300">refund@roomfinder.com</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <Phone size={18} className="text-blue-400" />
                <span className="text-sm text-gray-300">+91 93344 61083</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-slate-900/50 border border-slate-800 p-3 rounded-xl">
                <MapPin size={18} className="text-purple-400" />
                <span className="text-sm text-gray-300">India</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-green-500/25 transition-shadow duration-300"
              >
                Request a Refund
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-slate-800/50 border border-slate-700 text-gray-400 px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-300"
              >
                View Refund Status
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── QUICK REFUND INFO ────────────────────────────────────────── */}
      <section className="relative py-8 px-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: <Clock className="text-green-400" />, title: "Quick Processing", desc: "5-7 business days" },
              { icon: <Shield className="text-blue-400" />, title: "Secure Refunds", desc: "100% money-back guarantee" },
              { icon: <ThumbsUp className="text-purple-400" />, title: "Satisfaction", desc: "We value your trust" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-slate-900/30 to-black/30 border border-slate-800/30 rounded-xl p-4 text-center"
              >
                <div className="flex justify-center mb-2">{item.icon}</div>
                <h4 className="text-white text-sm font-semibold">{item.title}</h4>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER NOTE ──────────────────────────────────────────────── */}
      <section className="relative py-6 px-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-gray-600">
            Our refund policy is designed to be fair and transparent. 
            We comply with all applicable consumer protection laws.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © {new Date().getFullYear()} RoomFinder. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}