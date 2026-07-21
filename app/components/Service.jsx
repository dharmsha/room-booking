"use client";

import { 
  FaBed, 
  FaWifi, 
  FaParking, 
  FaUtensils, 
  FaDumbbell, 
  FaSwimmingPool, 
  FaSpa, 
  FaConciergeBell 
} from "react-icons/fa";
import { motion } from "framer-motion";

const RoomFeatures = () => {
  const features = [
    {
      icon: <FaBed className="text-3xl" />,
      title: "LUXURY BEDDING",
      description: "Premium memory foam mattresses with 100% Egyptian cotton sheets",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: <FaWifi className="text-3xl" />,
      title: "HIGH-SPEED WIFI",
      description: "Gigabit fiber optic internet with dedicated workspace",
      color: "from-green-500 to-emerald-400",
    },
    {
      icon: <FaParking className="text-3xl" />,
      title: "FREE PARKING",
      description: "Secure underground parking with 24/7 surveillance",
      color: "from-orange-500 to-amber-400",
    },
    {
      icon: <FaUtensils className="text-3xl" />,
      title: "COMPLIMENTARY BREAKFAST",
      description: "Fresh continental breakfast served daily 6:30-10:30 AM",
      color: "from-red-500 to-rose-400",
    },
    {
      icon: <FaDumbbell className="text-3xl" />,
      title: "FULLY EQUIPPED GYM",
      description: "State-of-the-art fitness center with personal trainer on request",
      color: "from-yellow-500 to-amber-400",
    },
    {
      icon: <FaSwimmingPool className="text-3xl" />,
      title: "INFINITY POOL",
      description: "Heated infinity pool with panoramic city views",
      color: "from-teal-500 to-cyan-400",
    },
    {
      icon: <FaSpa className="text-3xl" />,
      title: "LUXURY SPA",
      description: "Full-service spa with massage, sauna, and steam room",
      color: "from-purple-500 to-fuchsia-400",
    },
    {
      icon: <FaConciergeBell className="text-3xl" />,
      title: "24/7 CONCIERGE",
      description: "Dedicated concierge service for all your needs",
      color: "from-pink-500 to-rose-400",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-gray-900 to-black py-20 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          animate={{
            x: ["0%", "100%", "0%"],
            y: ["0%", "50%", "0%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["0%", "-100%", "0%"],
            y: ["0%", "-50%", "0%"],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-500 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: ["0%", "50%", "0%"],
            y: ["0%", "100%", "0%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 w-56 h-56 bg-cyan-500 rounded-full blur-[90px]"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
          >
            Your Perfect Stay Awaits
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Experience luxury and comfort with our premium amenities designed for an unforgettable stay
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: "backOut" }}
            className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 mx-auto rounded-full mt-6 w-48"
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 h-full flex flex-col items-center text-center hover:border-gray-500 transition-all duration-300">
                {/* Icon */}
                <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-xl mb-4 shadow-lg`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-sm font-bold tracking-wider text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom line - appears on hover */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "40px" }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className={`h-0.5 bg-gradient-to-r ${feature.color} rounded-full mt-4 group-hover:w-16 transition-all duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-3xl">
            <h3 className="text-2xl font-bold mb-3 text-white">
              Book Your Dream Room Today
            </h3>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto">
              Experience unparalleled luxury and comfort. From premium amenities to 
              exceptional service, every detail is crafted for your perfect stay.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full text-sm font-semibold shadow-lg hover:shadow-purple-500/25 transition-shadow duration-300"
            >
              Check Availability
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RoomFeatures;