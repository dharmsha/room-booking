"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import {
  doc, getDoc, collection, query, where, getDocs,
  deleteDoc, updateDoc
} from "firebase/firestore";
import { motion } from "framer-motion";
import Link from "next/link";

export default function OwnerDashboard() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("rooms");
  const [bookings, setBookings] = useState([]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: "",
    phone: "",
    email: ""
  });
  const [roomLoading, setRoomLoading] = useState(false);

  const router = useRouter();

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
        setProfileData({
          fullName: data.fullName || "",
          phone: data.phone || "",
          email: data.email || ""
        });

        if (data.userType !== "room_owner") {
          router.push("/dashboard/finder");
          return;
        }
      }

      await fetchRooms(currentUser.uid);
      await fetchBookings(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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
    }
  };

  const fetchBookings = async (userId) => {
    try {
      const bookingsQuery = query(
        collection(db, "bookings"),
        where("ownerId", "==", userId)
      );
      const bookingsSnapshot = await getDocs(bookingsQuery);
      const bookingsList = [];
      bookingsSnapshot.forEach(doc => {
        bookingsList.push({ id: doc.id, ...doc.data() });
      });
      setBookings(bookingsList);
    } catch (error) {
      console.error("Error fetching bookings:", error);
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

  const handleEditRoom = (room) => {
    router.push(`/add-room?edit=${room.id}`);
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), {
        status: status,
        updatedAt: new Date()
      });
      setSuccess(`Booking ${status} successfully!`);
      await fetchBookings(user.uid);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating booking:", error);
      setError("Failed to update booking");
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setRoomLoading(true);

    try {
      await updateDoc(doc(db, "users", user.uid), {
        fullName: profileData.fullName,
        phone: profileData.phone,
        updatedAt: new Date()
      });
      setSuccess("Profile updated successfully!");
      setShowProfileModal(false);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      setError("Failed to update profile");
    } finally {
      setRoomLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  if (loading) {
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
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-6 mb-8 shadow-xl"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl font-bold text-white">
                {userData?.fullName?.[0] || "O"}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {userData?.fullName || "Owner"}
                </h1>
                <p className="text-blue-200 text-sm">{userData?.email || user?.email}</p>
                <span className="inline-block mt-1 px-3 py-0.5 bg-yellow-400/20 text-yellow-200 text-xs font-bold rounded-full border border-yellow-400/30">
                  ROOM OWNER
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowProfileModal(true)}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg transition text-sm backdrop-blur-sm"
              >
                ⚙️ Profile
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 font-medium rounded-lg transition text-sm backdrop-blur-sm border border-red-500/20"
              >
                Sign Out
              </button>
            </div>
          </div>
        </motion.div>

        {/* Success/Error */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center">
            ✓ {success}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center">
            ✕ {error}
          </div>
        )}

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total Rooms", value: rooms.length, color: "from-blue-600 to-blue-700" },
            { label: "Total Bookings", value: bookings.length, color: "from-indigo-600 to-indigo-700" },
            { label: "Active Rooms", value: rooms.filter(r => r.isAvailable !== false).length, color: "from-emerald-600 to-emerald-700" },
            { label: "Rating", value: `${userData?.rating || 0} ★`, color: "from-amber-600 to-amber-700" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6, boxShadow: "0 15px 35px rgba(0,0,0,0.12)" }}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 shadow-lg`}
            >
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/70 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("rooms")}
            className={`px-6 py-3 font-medium transition ${
              activeTab === "rooms"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            🏠 My Rooms
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-6 py-3 font-medium transition ${
              activeTab === "bookings"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📅 Bookings
          </button>
        </div>

        {/* Rooms Tab */}
        {activeTab === "rooms" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">My Rooms</h2>
              <Link
                href="/add-room"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition shadow-lg shadow-blue-200"
              >
                ➕ Add Room
              </Link>
            </div>

            {rooms.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-lg font-medium text-gray-900">No rooms yet</h3>
                <p className="text-gray-500 mt-2">Click "Add Room" to list your first room</p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {rooms.map((room) => (
                  <motion.div
                    key={room.id}
                    variants={itemVariants}
                    whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
                    className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300"
                  >
                    <div className="h-52 bg-gradient-to-r from-blue-100 to-indigo-100 relative">
                      {room.image ? (
                        <img
                          src={room.image}
                          alt={room.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = '';
                            e.target.parentElement.innerHTML = '<span className="text-6xl text-blue-300">🏠</span>';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-6xl text-blue-300">🏠</span>
                        </div>
                      )}
                      <div className="absolute top-3 right-3">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                          room.isAvailable !== false
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}>
                          {room.isAvailable !== false ? "Available" : "Booked"}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2.5 py-1 bg-black/70 text-white text-xs font-bold rounded-full">
                          {room.roomType || "Room"}
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{room.name}</h3>
                      <p className="text-gray-500 text-sm flex items-center mt-1">
                        📍 {room.location || "Location"}
                      </p>
                      <p className="text-2xl font-bold text-blue-600 mt-2">
                        ₹{room.price}
                        <span className="text-sm text-gray-400 font-normal">/night</span>
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                        <span>🛏 {room.bedrooms || 0}</span>
                        <span>🛁 {room.bathrooms || 0}</span>
                        {room.area && <span>📐 {room.area} sqft</span>}
                      </div>
                      {room.amenities && room.amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {room.amenities.slice(0, 3).map((amenity, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                              {amenity}
                            </span>
                          ))}
                          {room.amenities.length > 3 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{room.amenities.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                      {room.terms && (
                        <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                          📋 {room.terms}
                        </p>
                      )}
                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => handleEditRoom(room)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition text-sm font-medium"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteRoom(room.id)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm font-medium"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-md border border-gray-100 p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Requests</h2>
            {bookings.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-3">📅</div>
                <p>No bookings yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="font-bold text-gray-900">{booking.roomName}</h4>
                        <p className="text-sm text-gray-600">👤 {booking.userName || booking.userEmail}</p>
                        <p className="text-sm text-gray-600">📅 {booking.startDate} to {booking.endDate}</p>
                        <p className="text-lg font-bold text-blue-600 mt-1">₹{booking.totalAmount}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 text-sm font-bold rounded-full ${
                          booking.status === "confirmed"
                            ? "bg-emerald-100 text-emerald-700"
                            : booking.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                        }`}>
                          {booking.status || "pending"}
                        </span>
                        {booking.status === "pending" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateBookingStatus(booking.id, "confirmed")}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition"
                            >
                              ✅ Confirm
                            </button>
                            <button
                              onClick={() => updateBookingStatus(booking.id, "cancelled")}
                              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
                            >
                              ❌ Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">⚙️ Edit Profile</h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.fullName}
                  onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  disabled
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-gray-100 text-gray-500"
                />
              </div>

              <button
                type="submit"
                disabled={roomLoading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-50"
              >
                {roomLoading ? "⏳ Saving..." : "💾 Update Profile"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}