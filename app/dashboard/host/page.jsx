"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function HostDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push("/login?role=host");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/");
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-28 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                {user.name?.[0] || "H"}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome back, {user.name}!
                </h1>
                <p className="text-gray-500 text-sm">
                  Host Dashboard • Manage your rooms and bookings
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <span>Logout</span>
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { number: "0", label: "Total Rooms", delay: 0 },
            { number: "0", label: "Total Bookings", delay: 0.1 },
            { number: "₹0", label: "Total Earnings", delay: 0.2 },
            { number: "0", label: "Reviews", delay: 0.3 },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={statsVariants}
              whileHover={{ y: -4, boxShadow: "0 8px 25px rgba(0,0,0,0.05)" }}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center transition-all duration-300"
            >
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                className="text-3xl font-bold text-blue-600"
              >
                {stat.number}
              </motion.p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "List New Room",
                desc: "Add a new property",
                link: "/list-room",
                emoji: "➕",
                delay: 0,
              },
              {
                title: "Manage Bookings",
                desc: "View all reservations",
                link: "/host/bookings",
                emoji: "📅",
                delay: 0.1,
              },
              {
                title: "My Properties",
                desc: "Manage your listings",
                link: "/host/rooms",
                emoji: "🏠",
                delay: 0.2,
              },
            ].map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -6, boxShadow: "0 12px 35px rgba(0,0,0,0.06)" }}
              >
                <Link
                  href={action.link}
                  className="block bg-white border border-gray-200 rounded-xl p-6 transition-all duration-300"
                >
                  <div className="text-3xl mb-3">{action.emoji}</div>
                  <h3 className="text-gray-900 font-semibold text-lg">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{action.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity / Empty State */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center"
        >
          <div className="text-4xl mb-3">📊</div>
          <p className="text-gray-900 font-medium">No recent activity</p>
          <p className="text-gray-500 text-sm mt-1">
            Start by listing your first room!
          </p>
          <Link
            href="/list-room"
            className="inline-block mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
          >
            List Your First Room
          </Link>
        </motion.div>

      </div>
    </div>
  );
}