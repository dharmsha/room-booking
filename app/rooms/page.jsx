"use client";

import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, getDocs, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [savedRooms, setSavedRooms] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  const ownerPhone = "9334461083";
  const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata"];
  const roomTypes = ["pg", "flat", "hostel", "room", "shared", "hotel", "villa", "apartment"];
  const amenitiesList = ["WiFi", "AC", "TV", "Fridge", "Parking", "Gym", "Security", "Kitchen", "Pool", "Garden"];

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const q = query(collection(db, "rooms"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        const roomsData = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setRooms(roomsData);
        setFilteredRooms(roomsData);

        const saved = JSON.parse(localStorage.getItem("savedRooms") || "[]");
        setSavedRooms(saved);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, selectedCity, selectedType, priceRange, selectedAmenities, showWishlistOnly, rooms]);

  const applyFilters = () => {
    let filtered = [...rooms];

    if (search) {
      const term = search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name?.toLowerCase().includes(term) ||
          r.title?.toLowerCase().includes(term) ||
          r.city?.toLowerCase().includes(term) ||
          r.location?.toLowerCase().includes(term) ||
          r.roomType?.toLowerCase().includes(term)
      );
    }

    if (selectedCity !== "all") {
      filtered = filtered.filter((r) => r.city === selectedCity || r.location?.includes(selectedCity));
    }

    if (selectedType !== "all") {
      filtered = filtered.filter((r) => r.roomType === selectedType || r.type === selectedType);
    }

    filtered = filtered.filter((r) => {
      const price = Number(r.price);
      return price >= priceRange[0] && price <= priceRange[1];
    });

    if (selectedAmenities.length > 0) {
      filtered = filtered.filter((r) => {
        const roomAmenities = r.amenities || [];
        return selectedAmenities.every((a) => roomAmenities.includes(a));
      });
    }

    if (showWishlistOnly) {
      filtered = filtered.filter((r) => savedRooms.includes(r.id));
    }

    setFilteredRooms(filtered);
  };

  const toggleSaveRoom = (roomId) => {
    let newSaved;
    if (savedRooms.includes(roomId)) {
      newSaved = savedRooms.filter((id) => id !== roomId);
    } else {
      newSaved = [...savedRooms, roomId];
    }
    setSavedRooms(newSaved);
    localStorage.setItem("savedRooms", JSON.stringify(newSaved));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading rooms...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-16 px-3">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-5"
        >
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900">🏠 Rooms</h1>
            <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
              {filteredRooms.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-36 md:w-44 px-3 py-1.5 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition ${
                showFilters
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              ⚙️
            </button>

            <button
              onClick={() => setShowWishlistOnly(!showWishlistOnly)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition ${
                showWishlistOnly
                  ? "bg-rose-600 text-white border-rose-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              ♥ {savedRooms.length > 0 && `(${savedRooms.length})`}
            </button>

            <div className="flex border border-gray-300 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-2 py-1.5 text-xs transition ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                ▦
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-2 py-1.5 text-xs transition ${
                  viewMode === "list"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                ☰
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mb-4"
            >
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 grid grid-cols-2 md:grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] font-medium text-gray-700 mb-0.5">City</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="all">All</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-medium text-gray-700 mb-0.5">Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="all">All</option>
                    {roomTypes.map((type) => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-medium text-gray-700 mb-0.5">Budget</label>
                  <div className="flex items-center gap-0.5">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      placeholder="Min"
                      className="w-1/2 px-1.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <span className="text-[10px] text-gray-400">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      placeholder="Max"
                      className="w-1/2 px-1.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-medium text-gray-700 mb-0.5">Amenities</label>
                  <div className="flex flex-wrap gap-0.5">
                    {amenitiesList.slice(0, 4).map((amenity) => {
                      const isSelected = selectedAmenities.includes(amenity);
                      return (
                        <button
                          key={amenity}
                          onClick={() => {
                            setSelectedAmenities((prev) =>
                              prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
                            );
                          }}
                          className={`px-1.5 py-0.5 rounded-lg text-[8px] font-medium transition border ${
                            isSelected
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {amenity}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reset */}
        {(search || selectedCity !== "all" || selectedType !== "all" || priceRange[0] > 0 || priceRange[1] < 50000 || selectedAmenities.length > 0 || showWishlistOnly) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end mb-3">
            <button
              onClick={() => {
                setSearch("");
                setSelectedCity("all");
                setSelectedType("all");
                setPriceRange([0, 50000]);
                setSelectedAmenities([]);
                setShowWishlistOnly(false);
              }}
              className="text-[10px] text-blue-600 hover:text-blue-700 font-medium"
            >
              ↻ Reset
            </button>
          </motion.div>
        )}

        {/* Room Grid - FIXED: No Link around card, only on View button */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          {filteredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              variants={itemVariants}
              whileHover={{ 
                y: -4,
                boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                transition: { duration: 0.2 }
              }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => window.location.href = `/room/${room.id}`}
            >
              {/* Image */}
              <div className="relative h-40 bg-gray-100 overflow-hidden">
                {room.image ? (
                  <img
                    src={room.image}
                    alt={room.name || room.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100"><span class="text-3xl text-blue-300">🏠</span></div>`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                    <span className="text-3xl text-blue-300">🏠</span>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-0.5">
                  <span className="px-2 py-0.5 bg-black/70 text-white text-[8px] font-bold rounded-full uppercase">
                    {room.roomType || room.type || "Room"}
                  </span>
                  {room.isAvailable !== false && (
                    <span className="px-2 py-0.5 bg-emerald-600/90 text-white text-[8px] font-bold rounded-full">
                      ✓
                    </span>
                  )}
                </div>

                {/* Wishlist */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveRoom(room.id);
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-white/95 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition"
                >
                  <span className={savedRooms.includes(room.id) ? "text-rose-600 text-sm" : "text-gray-400 text-sm"}>
                    {savedRooms.includes(room.id) ? "♥" : "♡"}
                  </span>
                </button>

                {/* Price */}
                <div className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/70 backdrop-blur-sm rounded-full">
                  <p className="text-white font-bold text-xs">
                    {formatCurrency(room.price)}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-2.5">
                <h3 className="font-bold text-gray-900 text-sm line-clamp-1">
                  {room.name || room.title}
                </h3>
                
                <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">
                  📍 {room.location || room.city}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap gap-1 mt-1.5">
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[9px] font-medium">
                    🛏 {room.bedrooms || 0}
                  </span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[9px] font-medium">
                    🛁 {room.bathrooms || 0}
                  </span>
                  {room.area && (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[9px] font-medium">
                      📐 {room.area}
                    </span>
                  )}
                </div>

                {/* Amenities */}
                {(room.amenities || []).length > 0 && (
                  <div className="flex flex-wrap gap-0.5 mt-1">
                    {(room.amenities || []).slice(0, 2).map((amenity, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-[7px] font-medium">
                        {amenity}
                      </span>
                    ))}
                    {(room.amenities || []).length > 2 && (
                      <span className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded-full text-[7px] text-gray-500">
                        +{(room.amenities || []).length - 2}
                      </span>
                    )}
                  </div>
                )}

                {/* Footer - FIXED: No Link inside Link */}
                <div className="flex items-center justify-between pt-1.5 mt-1.5 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-[8px]">
                      {room.ownerName?.[0] || "O"}
                    </div>
                    <span className="text-[8px] text-gray-600 font-medium truncate max-w-[30px]">
                      {room.ownerName || "Owner"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {/* Phone - <a> tag in div (not inside Link) */}
                    <a
                      href={`tel:${room.ownerPhone || ownerPhone}`}
                      className="w-6 h-6 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white text-[9px] rounded-full transition"
                      onClick={(e) => e.stopPropagation()}
                    >
                      📞
                    </a>
                    {/* View - Link */}
                    <Link
                      href={`/room/${room.id}`}
                      className="px-2.5 py-0.5 bg-blue-600 hover:bg-blue-700 text-white text-[8px] font-medium rounded-full transition"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredRooms.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 bg-gray-50 border border-gray-200 rounded-3xl"
          >
            <div className="text-4xl mb-3">🏠</div>
            <p className="text-gray-900 font-bold text-lg">No rooms found</p>
            <p className="text-gray-500 text-sm mt-1">Try adjusting your filters</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCity("all");
                setSelectedType("all");
                setPriceRange([0, 50000]);
                setSelectedAmenities([]);
                setShowWishlistOnly(false);
              }}
              className="mt-3 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}