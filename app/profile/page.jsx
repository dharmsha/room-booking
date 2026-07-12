"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: "",
    phone: "",
    email: "",
    userType: "",
    bio: "",
    address: "",
    city: "",
    pincode: "",
    // Owner specific
    totalRooms: 0,
    totalBookings: 0,
    totalEarnings: 0,
    rating: 0,
    // Finder specific
    savedRooms: [],
    wishlist: [],
  });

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
          email: data.email || currentUser.email || "",
          userType: data.userType || "guest",
          bio: data.bio || "",
          address: data.address || "",
          city: data.city || "",
          pincode: data.pincode || "",
          totalRooms: data.totalRooms || 0,
          totalBookings: data.totalBookings || 0,
          totalEarnings: data.totalEarnings || 0,
          rating: data.rating || 0,
          savedRooms: data.savedRooms || [],
          wishlist: data.wishlist || [],
        });
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateDoc(doc(db, "users", user.uid), {
        fullName: profileData.fullName,
        phone: profileData.phone,
        bio: profileData.bio || "",
        address: profileData.address || "",
        city: profileData.city || "",
        pincode: profileData.pincode || "",
        updatedAt: Timestamp.now()
      });

      setSuccess("Profile updated successfully!");
      setIsEditing(false);
      
      // Refresh user data
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);
        setProfileData(prev => ({
          ...prev,
          fullName: data.fullName || "",
          phone: data.phone || "",
          bio: data.bio || "",
          address: data.address || "",
          city: data.city || "",
          pincode: data.pincode || "",
        }));
      }

      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      setError("Failed to update profile");
    } finally {
      setSaving(false);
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

  const isOwner = () => {
    return profileData.userType === "room_owner" || profileData.userType === "owner";
  };

  const isFinder = () => {
    return profileData.userType === "room_finder" || profileData.userType === "finder";
  };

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
          <p className="text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">👤 My Profile</h1>
            <p className="text-sm text-gray-500 mt-1">
              {isOwner() ? "🏠 Room Owner" : isFinder() ? "🔍 Room Finder" : "Guest"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition shadow-lg shadow-blue-200"
              >
                ✏️ Edit Profile
              </button>
            )}
            <Link
              href={isOwner() ? "/dashboard/owner" : isFinder() ? "/dashboard/finder" : "/"}
              className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-xl transition"
            >
              ← Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Success/Error */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center"
          >
            ✓ {success}
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center"
          >
            ✕ {error}
          </motion.div>
        )}

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg"
        >

          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 px-6 py-8 md:py-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl md:text-5xl font-bold text-white border-4 border-white/30 shadow-xl">
                {profileData.fullName?.[0] || user?.email?.[0] || "U"}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  {profileData.fullName || "User"}
                </h2>
                <p className="text-blue-200 text-sm mt-1">{profileData.email}</p>
                <span className={`inline-block mt-2 px-3 py-1 text-xs font-bold rounded-full ${
                  isOwner() 
                    ? "bg-yellow-400/20 text-yellow-200 border border-yellow-400/30"
                    : "bg-blue-400/20 text-blue-200 border border-blue-400/30"
                }`}>
                  {isOwner() ? "🏠 Room Owner" : isFinder() ? "🔍 Room Finder" : "👤 Guest"}
                </span>
                {profileData.phone && (
                  <p className="text-blue-200/80 text-sm mt-2">📞 {profileData.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Profile Body */}
          <div className="p-6 md:p-8">

            {/* Stats - Owner */}
            {isOwner() && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{profileData.totalRooms || 0}</p>
                  <p className="text-xs text-gray-500">Total Rooms</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{profileData.totalBookings || 0}</p>
                  <p className="text-xs text-gray-500">Total Bookings</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{formatCurrency(profileData.totalEarnings || 0)}</p>
                  <p className="text-xs text-gray-500">Total Earnings</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-yellow-500">⭐ {profileData.rating || 0}</p>
                  <p className="text-xs text-gray-500">Rating</p>
                </div>
              </div>
            )}

            {/* Stats - Finder */}
            {isFinder() && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-rose-600">{profileData.savedRooms?.length || 0}</p>
                  <p className="text-xs text-gray-500">❤️ Saved Rooms</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{profileData.totalBookings || 0}</p>
                  <p className="text-xs text-gray-500">📅 Total Bookings</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">{profileData.wishlist?.length || 0}</p>
                  <p className="text-xs text-gray-500">⭐ Wishlist</p>
                </div>
              </div>
            )}

            {/* Profile Details */}
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio / About
                  </label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    rows="3"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Enter your address"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={profileData.city}
                      onChange={(e) => setProfileData({...profileData, city: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="Your city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pincode
                    </label>
                    <input
                      type="text"
                      value={profileData.pincode}
                      onChange={(e) => setProfileData({...profileData, pincode: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="Pincode"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    disabled
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-50"
                  >
                    {saving ? "⏳ Saving..." : "💾 Save Changes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      // Reset form data
                      if (userData) {
                        setProfileData({
                          fullName: userData.fullName || "",
                          phone: userData.phone || "",
                          email: userData.email || user?.email || "",
                          userType: userData.userType || "guest",
                          bio: userData.bio || "",
                          address: userData.address || "",
                          city: userData.city || "",
                          pincode: userData.pincode || "",
                          totalRooms: userData.totalRooms || 0,
                          totalBookings: userData.totalBookings || 0,
                          totalEarnings: userData.totalEarnings || 0,
                          rating: userData.rating || 0,
                          savedRooms: userData.savedRooms || [],
                          wishlist: userData.wishlist || [],
                        });
                      }
                    }}
                    className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-xl transition font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">Full Name</p>
                    <p className="font-semibold text-gray-900">{profileData.fullName || "N/A"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-semibold text-gray-900">{profileData.email}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="font-semibold text-gray-900">{profileData.phone || "N/A"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">User Type</p>
                    <p className="font-semibold text-gray-900 capitalize">{profileData.userType || "Guest"}</p>
                  </div>
                </div>

                {profileData.bio && (
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">Bio</p>
                    <p className="font-semibold text-gray-900">{profileData.bio}</p>
                  </div>
                )}

                {(profileData.address || profileData.city || profileData.pincode) && (
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="font-semibold text-gray-900">
                      {[profileData.address, profileData.city, profileData.pincode].filter(Boolean).join(", ")}
                    </p>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleLogout}
                    className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}