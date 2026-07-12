"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RoomDetailPage({ params }) {
  const router = useRouter();
  // Unwrap params using React.use()
  const unwrappedParams = use(params);
  const roomId = unwrappedParams.id;

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const ownerPhone = "9334461083";

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        if (!roomId) {
          setError("Room not found");
          setLoading(false);
          return;
        }

        const roomDoc = await getDoc(doc(db, "rooms", roomId));
        if (roomDoc.exists()) {
          setRoom({ id: roomDoc.id, ...roomDoc.data() });
        } else {
          setError("Room not found");
        }
      } catch (error) {
        console.error("Error fetching room:", error);
        setError("Failed to load room details");
      }
      setLoading(false);
    };

    fetchRoom();
  }, [roomId]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading room details...</p>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h2 className="text-2xl font-bold text-gray-900">Room Not Found</h2>
          <p className="text-gray-500 mt-2">{error || "The room you're looking for doesn't exist"}</p>
          <Link
            href="/rooms"
            className="inline-block mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
          >
            ← Browse Rooms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition"
        >
          ← Back to Rooms
        </Link>

        {/* Room Detail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg"
        >

          {/* Image */}
          <div className="relative h-72 md:h-96 bg-gray-100">
            {room.image ? (
              <img
                src={room.image}
                alt={room.name || room.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100"><span class="text-6xl text-blue-300">🏠</span></div>`;
                }}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                <span className="text-6xl text-blue-300">🏠</span>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-3 py-1 bg-black/80 text-white text-xs font-bold rounded-full uppercase">
                {room.roomType || room.type || "Room"}
              </span>
              {room.isAvailable !== false && (
                <span className="px-3 py-1 bg-emerald-600/90 text-white text-xs font-bold rounded-full">
                  ✓ Available
                </span>
              )}
            </div>

            {/* Price */}
            <div className="absolute bottom-4 right-4 px-5 py-2.5 bg-black/80 backdrop-blur-sm rounded-2xl">
              <p className="text-white font-bold text-2xl">
                {formatCurrency(room.price)}
                <span className="text-sm text-gray-400 font-normal ml-1">/night</span>
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Left - Main Info */}
              <div className="md:col-span-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {room.name || room.title}
                </h1>
                
                <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                  📍 {room.location}, {room.city || "Location"}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-700">
                    🛏 {room.bedrooms || 0} Bedroom{room.bedrooms > 1 ? 's' : ''}
                  </div>
                  <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-700">
                    🛁 {room.bathrooms || 0} Bathroom{room.bathrooms > 1 ? 's' : ''}
                  </div>
                  {room.area && (
                    <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-700">
                      📐 {room.area} sqft
                    </div>
                  )}
                  <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-700 capitalize">
                    🏠 {room.roomType || room.type || "Room"}
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">📝 Description</h2>
                  <p className="text-gray-600 leading-relaxed">
                    {room.description || "A comfortable and well-maintained space perfect for your stay. This room offers all the amenities you need for a relaxing experience."}
                  </p>
                </div>

                {/* Amenities */}
                {(room.amenities || []).length > 0 && (
                  <div className="mt-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">✨ Amenities</h2>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-sm font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Terms */}
                {room.terms && (
                  <div className="mt-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">📋 Terms & Conditions</h2>
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {room.terms}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right - Owner & Actions */}
              <div className="md:col-span-1">
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sticky top-24">
                  {/* Owner Info */}
                  <div className="text-center pb-4 border-b border-gray-200">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-lg">
                      {room.ownerName?.[0] || "O"}
                    </div>
                    <h3 className="font-bold text-gray-900 mt-3">
                      {room.ownerName || "Verified Owner"}
                    </h3>
                    <p className="text-sm text-gray-500">Room Owner</p>
                  </div>

                  {/* Contact */}
                  <div className="py-4 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-700">📞 Contact</p>
                    <p className="font-semibold text-gray-900 text-lg">
                      {room.ownerPhone || ownerPhone}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 space-y-3">
                    <a
                      href={`tel:${room.ownerPhone || ownerPhone}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition"
                    >
                      📞 Call Now
                    </a>
                    <a
                      href={`https://wa.me/${room.ownerPhone || ownerPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition"
                    >
                      💬 WhatsApp
                    </a>
                    <Link
                      href={`/rooms`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
                    >
                      🔍 Browse More Rooms
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}