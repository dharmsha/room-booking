"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { 
  doc, getDoc, collection, query, where, getDocs,
  deleteDoc, updateDoc 
} from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function OwnerRoomsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, available, booked

  const ownerPhone = "9334461083";

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }

      setUser(currentUser);

      const userDoc = await getDoc(doc(db, "users", currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);

        if (data.userType !== "room_owner") {
          router.push("/dashboard/finder");
          return;
        }
      }

      await fetchRooms(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const fetchRooms = async (userId) => {
    try {
      const roomsQuery = query(
        collection(db, "rooms"),
        where("ownerId", "==", userId)
      );
      const roomsSnapshot = await getDocs(roomsQuery);
      const roomsList = [];
      roomsSnapshot.forEach(doc => {
        roomsList.push({ id: doc.id, ...doc.data() });
      });
      setRooms(roomsList);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      setError("Failed to load rooms");
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if (!confirm("Are you sure you want to delete this room?")) return;

    try {
      await deleteDoc(doc(db, "rooms", roomId));
      setSuccess("Room deleted successfully!");
      await fetchRooms(user.uid);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error deleting room:", error);
      setError("Failed to delete room");
    }
  };

  const handleToggleAvailability = async (roomId, currentStatus) => {
    try {
      await updateDoc(doc(db, "rooms", roomId), {
        isAvailable: !currentStatus,
        updatedAt: new Date()
      });
      setSuccess(`Room ${!currentStatus ? "available" : "booked"} successfully!`);
      await fetchRooms(user.uid);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating room:", error);
      setError("Failed to update room status");
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getFilteredRooms = () => {
    if (filterType === "available") {
      return rooms.filter(r => r.isAvailable !== false);
    } else if (filterType === "booked") {
      return rooms.filter(r => r.isAvailable === false);
    }
    return rooms;
  };

  const filteredRooms = getFilteredRooms();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🏠 My Properties</h1>
            <p className="text-sm text-gray-500 mt-1">
              {rooms.length} rooms listed • {rooms.filter(r => r.isAvailable !== false).length} available
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/add-room"
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition shadow-lg shadow-blue-200"
            >
              ➕ Add New Room
            </Link>
            <Link
              href="/dashboard/owner"
              className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-xl transition"
            >
              ← Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Success/Error */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center"
            >
              ✓ {success}
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center"
            >
              ✕ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilterType("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterType === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All ({rooms.length})
          </button>
          <button
            onClick={() => setFilterType("available")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterType === "available"
                ? "bg-emerald-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ✓ Available ({rooms.filter(r => r.isAvailable !== false).length})
          </button>
          <button
            onClick={() => setFilterType("booked")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterType === "booked"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ✕ Booked ({rooms.filter(r => r.isAvailable === false).length})
          </button>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 border border-gray-200 rounded-3xl">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-lg font-medium text-gray-900">No rooms found</h3>
            <p className="text-gray-500 mt-2">
              {rooms.length === 0 
                ? "You haven't listed any rooms yet. Click 'Add New Room' to get started."
                : "No rooms match the selected filter."}
            </p>
            {rooms.length === 0 && (
              <Link
                href="/add-room"
                className="inline-block mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
              >
                ➕ Add Your First Room
              </Link>
            )}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
                  transition: { duration: 0.2 }
                }}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  {room.image ? (
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100"><span class="text-4xl text-blue-300">🏠</span></div>`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                      <span className="text-4xl text-blue-300">🏠</span>
                    </div>
                  )}

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      room.isAvailable !== false
                        ? "bg-emerald-600 text-white"
                        : "bg-red-600 text-white"
                    }`}>
                      {room.isAvailable !== false ? "✓ Available" : "✕ Booked"}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/70 backdrop-blur-sm rounded-xl">
                    <p className="text-white font-bold text-sm">
                      {formatCurrency(room.price)}
                      <span className="text-[10px] text-gray-400 font-normal ml-0.5">/night</span>
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-base line-clamp-1">
                    {room.name}
                  </h3>
                  
                  <p className="text-gray-500 text-xs mt-0.5 flex items-center gap-1">
                    📍 {room.location}
                  </p>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium">
                      🛏 {room.bedrooms || 0}
                    </span>
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium">
                      🛁 {room.bathrooms || 0}
                    </span>
                    {room.area && (
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium">
                        📐 {room.area} sqft
                      </span>
                    )}
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium capitalize">
                      {room.roomType || room.type || "Room"}
                    </span>
                  </div>

                  {/* Amenities */}
                  {(room.amenities || []).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {(room.amenities || []).slice(0, 3).map((amenity, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-[8px] font-medium">
                          {amenity}
                        </span>
                      ))}
                      {(room.amenities || []).length > 3 && (
                        <span className="px-2 py-0.5 bg-gray-50 border border-gray-200 rounded-full text-[8px] text-gray-500">
                          +{(room.amenities || []).length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleToggleAvailability(room.id, room.isAvailable !== false)}
                      className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-xl transition ${
                        room.isAvailable !== false
                          ? "bg-red-100 text-red-700 hover:bg-red-200"
                          : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                      }`}
                    >
                      {room.isAvailable !== false ? "✕ Mark Booked" : "✓ Mark Available"}
                    </button>
                    <Link
                      href={`/add-room?edit=${room.id}`}
                      className="px-3 py-1.5 bg-amber-100 text-amber-700 hover:bg-amber-200 text-xs font-medium rounded-xl transition"
                    >
                      ✏️ Edit
                    </Link>
                    <button
                      onClick={() => handleDeleteRoom(room.id)}
                      className="px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 text-xs font-medium rounded-xl transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>

                  {/* Owner Contact */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                    <span className="text-[10px] text-gray-400">
                      📞 {room.ownerPhone || ownerPhone}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      👤 {room.ownerName || "Owner"}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}