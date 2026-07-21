"use client";

import React from "react";
import { motion } from "framer-motion";

const missionData = [
  {
    id: 1,
    title: "Innovation First",
    description: "We continuously push boundaries to deliver cutting-edge solutions that transform the hospitality industry.",
    icon: "🚀",
    color: "from-blue-600 to-cyan-500",
    link: "#"
  },
  {
    id: 2,
    title: "Customer Centric",
    description: "Your satisfaction drives every decision we make. We put our guests at the heart of everything we do.",
    icon: "👥",
    color: "from-green-600 to-emerald-500",
    link: "#"
  },
  {
    id: 3,
    title: "Creative Excellence",
    description: "We bring creative vision to life with meticulous attention to detail and uncompromising quality.",
    icon: "💡",
    color: "from-orange-600 to-amber-500",
    link: "#"
  },
  {
    id: 4,
    title: "Global Impact",
    description: "Creating meaningful experiences across borders and cultures, making luxury accessible worldwide.",
    icon: "🌍",
    color: "from-purple-600 to-fuchsia-500",
    link: "#"
  }
];

const OurMission = () => {
  return (
    <section className="bg-black text-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
          Our Mission
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Revolutionizing hospitality through innovation, excellence, and unwavering commitment
        </p>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto mt-8 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {missionData.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: item.id * 0.1 }}
            className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-1 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-default"
          >
            <div className="bg-gray-900 rounded-2xl h-full flex flex-col">
              <div className="relative overflow-hidden rounded-t-2xl p-8 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-700">
                <div className="text-7xl mb-2 transition-transform duration-500 group-hover:scale-110">
                  {item.icon}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-20"></div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <span className={`text-xs bg-gradient-to-r ${item.color} text-white px-2 py-1 rounded-full`}>
                    Value
                  </span>
                </div>
                
                <p className="text-gray-300 mb-6 flex-grow text-sm leading-relaxed">
                  {item.description}
                </p>
                
                <button 
                  className={`w-full py-3 bg-gradient-to-r ${item.color} rounded-xl font-bold hover:opacity-80 transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-500/20 flex items-center justify-center`}
                >
                  Learn More
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="#"
          className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-xl hover:from-purple-700 hover:to-indigo-800 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/30"
        >
          Join Our Mission
        </a>
      </div>
    </section>
  );
};

export default OurMission;