"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const scaleOnHover = {
    hover: {
      scale: 1.03,
      y: -5,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="min-h-screen bg-white pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About <span className="text-blue-600">RoomFinder</span>
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-blue-600 mx-auto mt-3 rounded-full"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Your trusted platform for finding the perfect room, PG, hostel or apartment.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-10 items-start"
        >
          {/* Left - Image */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=400&fit=crop"
              alt="Room"
              className="w-full rounded-xl border border-gray-200 shadow-lg"
            />
          </motion.div>

          {/* Right - Text */}
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              RoomFinder is a platform that connects people with verified room
              listings across India. Whether you're a student, professional, or
              family, we help you find the perfect place to stay.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to make room booking simple, transparent and
              hassle-free for everyone.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-6 space-y-2"
            >
              {[
                "Verified Room Listings",
                "Affordable Prices",
                "24/7 Customer Support",
                "Secure Booking"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-2"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="text-blue-600 font-bold text-lg"
                  >
                    ✓
                  </motion.span>
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { number: "1000+", label: "Rooms Listed" },
            { number: "500+", label: "Happy Customers" },
            { number: "10+", label: "Cities Covered" },
            { number: "98%", label: "Satisfaction Rate" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center transition-all duration-300"
            >
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                className="text-3xl font-bold text-blue-600"
              >
                {stat.number}
              </motion.p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold text-center text-gray-900 mb-8"
          >
            Why Choose Us
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { title: "Verified Listings", desc: "All rooms are verified by our team for quality and safety." },
              { title: "Best Prices", desc: "Get the best rates with no hidden charges or commission." },
              { title: "Easy Booking", desc: "Book your room in just a few clicks. Simple and fast." }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, boxShadow: "0 15px 40px rgba(0,0,0,0.08)" }}
                className="border border-gray-200 rounded-xl p-6 text-center transition-all duration-300 bg-white"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                  className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <span className="text-blue-600 font-bold text-xl">
                    {index === 0 ? "✓" : index === 1 ? "₹" : "★"}
                  </span>
                </motion.div>
                <h3 className="font-bold text-gray-900 text-lg">{feature.title}</h3>
                <p className="text-gray-500 text-sm mt-2">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold text-gray-900 mb-2"
          >
            Ready to Find Your Perfect Room?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 mb-4"
          >
            Start searching today and book your dream stay.
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/rooms"
              className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-md hover:shadow-lg"
            >
              Browse Rooms
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}