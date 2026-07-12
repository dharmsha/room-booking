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

export default function OwnerInterestsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, new, contacted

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

      await fetchInterests(currentUser.uid);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const fetchInterests = async (userId) => {
    try {
      const interestsQuery = query(
        collection(db, "interests"),
        where("ownerId", "==", userId)
      );
      const interestsSnapshot = await getDocs(interestsQuery);
      const interestsList = [];
      interestsSnapshot.forEach(doc => {
        interestsList.push({ id: doc.id, ...doc.data() });
      });
      setInterests(interestsList);
    } catch (error) {
      console.error("Error fetching interests:", error);
      setError("Failed to load interests");
    }
  };

  const updateInterestStatus = async (interestId, status) => {
    try {
      await updateDoc(doc(db, "interests", interestId), {
        status: status,
        updatedAt: Timestamp.now()
      });
      setSuccess(`Interest marked as ${status}!`);
      await fetchInterests(user.uid);
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating interest:", error);
      setError("Failed to update interest");
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return date;
    }
  };

  const getFilteredInterests = () => {
    if (filterStatus === "new") {
      return interests.filter(i => i.status === "new");
    } else if (filterStatus === "contacted") {
      return interests.filter(i => i.status === "contacted");
    }
    return interests;
  };

  const filteredInterests = getFilteredInterests();

  const getStatusColor = (status) => {
    switch(status) {
      case "contacted":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "new":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusEmoji = (status) => {
    switch(status) {
      case "contacted":
        return "✅";
      case "new":
        return "🆕";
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
          <p className="text-gray-600 font-medium">Loading interests...</p>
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
            <h1 className="text-2xl font-bold text-gray-900">👀 Room Interests</h1>
            <p className="text-sm text-gray-500 mt-1">
              {interests.length} total interests • {interests.filter(i => i.status === "new").length} new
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

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{interests.length}</p>
            <p className="text-xs text-gray-500">Total Interests</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">
              {interests.filter(i => i.status === "new").length}
            </p>
            <p className="text-xs text-blue-500">🆕 New</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">
              {interests.filter(i => i.status === "contacted").length}
            </p>
            <p className="text-xs text-emerald-500">✅ Contacted</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-purple-600">
              {interests.filter(i => i.roomId).length}
            </p>
            <p className="text-xs text-purple-500">🏠 Rooms Interested</p>
          </div>
        </div>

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
            All ({interests.length})
          </button>
          <button
            onClick={() => setFilterStatus("new")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "new"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            🆕 New ({interests.filter(i => i.status === "new").length})
          </button>
          <button
            onClick={() => setFilterStatus("contacted")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filterStatus === "contacted"
                ? "bg-emerald-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ✅ Contacted ({interests.filter(i => i.status === "contacted").length})
          </button>
        </div>

        {/* Interests List */}
        {filteredInterests.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 border border-gray-200 rounded-3xl">
            <div className="text-6xl mb-4">👀</div>
            <h3 className="text-lg font-medium text-gray-900">No interests found</h3>
            <p className="text-gray-500 mt-2">
              {interests.length === 0 
                ? "No one has shown interest in your rooms yet. List more rooms to get attention!"
                : "No interests match the selected filter."}
            </p>
            {interests.length === 0 && (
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
            {filteredInterests.map((interest) => (
              <motion.div
                key={interest.id}
                variants={itemVariants}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  {/* Left - Interest Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-gray-900 text-lg">
                        {interest.roomName || "Room"}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(interest.status)}`}>
                        {getStatusEmoji(interest.status)} {interest.status || "New"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2 text-sm">
                      <p className="text-gray-600">
                        👤 <span className="font-medium">{interest.userName || "Guest"}</span>
                      </p>
                      <p className="text-gray-600">
                        📞 {interest.userPhone || "N/A"}
                      </p>
                      <p className="text-gray-600">
                        📧 {interest.userEmail || "N/A"}
                      </p>
                      <p className="text-gray-600">
                        📍 {interest.roomLocation || "Location"}
                      </p>
                    </div>

                    {interest.message && (
                      <div className="mt-2 p-3 bg-blue-50 border border-blue-100 rounded-xl">
                        <p className="text-sm text-gray-700 font-medium">💬 Message:</p>
                        <p className="text-sm text-gray-600 mt-0.5">{interest.message}</p>
                      </div>
                    )}

                    <p className="text-xs text-gray-400 mt-2">
                      🕐 Interested on {formatDate(interest.createdAt)}
                    </p>
                  </div>

                  {/* Right - Actions */}
                  <div className="flex flex-col items-end gap-3 min-w-[120px]">
                    <Link
                      href={`/room/${interest.roomId}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition w-full text-center"
                    >
                      🔍 View Room
                    </Link>

                    {interest.status === "new" && (
                      <div className="flex gap-2 w-full">
                        <button
                          onClick={() => updateInterestStatus(interest.id, "contacted")}
                          className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition"
                        >
                          ✅ Contacted
                        </button>
                      </div>
                    )}

                    <div className="flex gap-2 w-full">
                      <a
                        href={`tel:${interest.userPhone}`}
                        className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl transition text-center"
                      >
                        📞 Call
                      </a>
                      <a
                        href={`https://wa.me/${interest.userPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition text-center"
                      >
                        💬 WhatsApp
                      </a>
                    </div>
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