"use client";

import React from "react";
import Image from "next/image";

// Dummy Data for Room Booking Testimonials
const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Stayed in Luxury Suite",
    image: "https://i.pravatar.cc/150?img=11",
    rating: 5,
    text: "Ekdum jabardast experience! The room was exactly as shown in the pictures. The glassic view from the balcony was amazing, and the booking process was super smooth.",
  },
  {
    id: 2,
    name: "Priya Singh",
    role: "Stayed in Ocean View Room",
    image: "https://i.pravatar.cc/150?img=9",
    rating: 5,
    text: "Loved the UI of the booking site, and the actual stay was even better. The room service was prompt, and the overall vibe of the place was very relaxing.",
  },
  {
    id: 3,
    name: "Amit Verma",
    role: "Stayed in Standard Deluxe",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 4,
    text: "Great value for money. The ambiance was perfect for a weekend getaway. Will definitely book again using this platform!",
  },
];

// Star SVG Component for ratings
const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default function Testimonials() {
  return (
    // Main Container with dark gradient background
    <section className="relative py-24 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900 overflow-hidden min-h-screen flex items-center">
      
      {/* Decorative Background Blur Orbs for extra premium feel */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-screen filter blur-[100px]"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full mix-blend-screen filter blur-[100px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 tracking-tight mb-4">
            Guest Experiences
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Dekhiye humare guests ka kya kehna hai. Real reviews from our verified room bookings.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_32px_0_rgba(139,92,246,0.3)]
                         bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden group"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-200 text-base leading-relaxed mb-8">
                  "{testimonial.text}"
                </p>

                {/* User Info Container */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-purple-400/50 p-1">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-purple-300 text-sm font-medium">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}