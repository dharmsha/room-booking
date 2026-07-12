"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { 
  doc, getDoc, collection, query, where, getDocs,
  updateDoc, Timestamp 
} from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function OwnerBookingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, pending, confirmed, cancelled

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

      await fetchBookings(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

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
      setError("Failed to load bookings");
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), {
        status: status,
        updatedAt: Timestamp.now()
      });
      setSuccess(`Booking ${status} successfully!`);
      await fetchBookings(user.uid);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating booking:", error);
      setError("Failed to update booking");
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch {
      return date;
    }
  };

  const getFilteredBookings = () => {
    if (filterStatus === "pending") {
      return bookings.filter(b => b.status === "pending");
    } else if (filterStatus === "confirmed") {
      return bookings.filter(b => b.status === "confirmed");
    } else if (filterStatus === "cancelled") {
      return bookings.filter(b => b.status === "cancelled");
    }
    return bookings;
  };

  const filteredBookings = getFilteredBookings();

  const getStatusColor = (status) => {
    switch(status) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      case "pending":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusEmoji = (status) => {
    switch(status) {
      case "confirmed":
        return "✅";
      case "cancelled":
        return "❌";
      case "pending":
        return "⏳";
      default:
        return "📌";
    }
  };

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
          <p className="text-gray-600 font-medium">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">📅 My Bookings</h1>
            <p className="text-sm text-gray-500 mt-1">
              {bookings.length} total bookings • {bookings.filter(b => b.status === "pending").length} pending
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setFilterStatus("pending")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "pending"
                ? "bg-amber-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ⏳ Pending ({bookings.filter(b => b.status === "pending").length})
          </button>
          <button
            onClick={() => setFilterStatus("confirmed")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "confirmed"
                ? "bg-emerald-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ✅ Confirmed ({bookings.filter(b => b.status === "confirmed").length})
          </button>
          <button
            onClick={() => setFilterStatus("cancelled")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "cancelled"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ❌ Cancelled ({bookings.filter(b => b.status === "cancelled").length})
          </button>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 border border-gray-200 rounded-3xl">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-lg font-medium text-gray-900">No bookings found</h3>
            <p className="text-gray-500 mt-2">
              {bookings.length === 0 
                ? "You haven't received any bookings yet. List more rooms to get bookings!"
                : "No bookings match the selected filter."}
            </p>
            {bookings.length === 0 && (
              <Link
                href="/add-room"
                className="inline-block mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
              >
                ➕ List a Room
              </Link>
            )}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {filteredBookings.map((booking) => (
              <motion.div
                key={booking.id}
                variants={itemVariants}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  {/* Left - Booking Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-gray-900 text-lg">
                        {booking.roomName || "Room"}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(booking.status)}`}>
                        {getStatusEmoji(booking.status)} {booking.status || "Pending"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2 text-sm">
                      <p className="text-gray-600">
                        👤 <span className="font-medium">{booking.userName || booking.userEmail || "Guest"}</span>
                      </p>
                      <p className="text-gray-600">
                        📞 {booking.userPhone || "N/A"}
                      </p>
                      <p className="text-gray-600">
                        📅 {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
                      </p>
                      <p className="text-gray-600">
                        📍 {booking.roomLocation || booking.location || "Location"}
                      </p>
                      <p className="text-gray-600">
                        🛏 {booking.bedrooms || 0} bed • 🛁 {booking.bathrooms || 0} bath
                      </p>
                      <p className="text-gray-600">
                        👥 {booking.guests || 1} guest{booking.guests > 1 ? 's' : ''}
                      </p>
                    </div>

                    {booking.specialRequests && (
                      <p className="text-sm text-gray-500 mt-1 bg-gray-50 p-2 rounded-lg border border-gray-100">
                        📝 {booking.specialRequests}
                      </p>
                    )}
                  </div>

                  {/* Right - Price & Actions */}
                  <div className="flex flex-col items-end gap-3 min-w-[120px]">
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">
                        {formatCurrency(booking.totalAmount || booking.amount || 0)}
                      </p>
                      <p className="text-xs text-gray-400">Total Amount</p>
                    </div>

                    {booking.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateBookingStatus(booking.id, "confirmed")}
                          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition"
                        >
                          ✅ Confirm
                        </button>
                        <button
                          onClick={() => updateBookingStatus(booking.id, "cancelled")}
                          className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-xl transition"
                        >
                          ❌ Cancel
                        </button>
                      </div>
                    )}

                    {booking.status === "confirmed" && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, "cancelled")}
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-xl transition"
                      >
                        ❌ Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Stats Summary */}
        {bookings.length > 0 && (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
              <p className="text-xs text-gray-500">Total Bookings</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-amber-600">
                {bookings.filter(b => b.status === "pending").length}
              </p>
              <p className="text-xs text-amber-500">Pending</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">
                {bookings.filter(b => b.status === "confirmed").length}
              </p>
              <p className="text-xs text-emerald-500">Confirmed</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-red-600">
                {bookings.filter(b => b.status === "cancelled").length}
              </p>
              <p className="text-xs text-red-500">Cancelled</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}