"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const userType = searchParams.get("userType");
  const userId = searchParams.get("userId");
  const email = searchParams.get("email");
  const isNewUser = searchParams.get("newUser");

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }

      setUser(currentUser);

      if (userId) {
        const userDoc = await getDoc(doc(db, "users", userId));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, userId]);

  const handlePayment = async () => {
    setProcessing(true);
    setError("");

    try {
      // Update user payment status
      await updateDoc(doc(db, "users", userId), {
        hasPaid: true,
        subscriptionActive: true,
        paymentDate: Timestamp.now(),
        updatedAt: Timestamp.now()
      });

      setSuccess("Payment successful! Redirecting...");

      setTimeout(() => {
        if (userType === "room_owner") {
          router.push("/dashboard/owner");
        } else {
          router.push("/dashboard/finder");
        }
      }, 2000);
    } catch (error) {
      console.error("Payment error:", error);
      setError("Payment failed. Please try again.");
    } finally {
      setProcessing(false);
    }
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
    <div className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
      <div className="max-w-md mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="text-5xl mb-4">💳</div>
          <h1 className="text-2xl font-bold text-gray-900">Complete Payment</h1>
          <p className="text-gray-500 text-sm mt-1">
            {userType === "room_owner" ? "🏠 Room Owner Subscription" : "🔍 Room Finder Subscription"}
          </p>
        </motion.div>

        {/* Payment Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
        >

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              ✕ {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
              ✓ {success}
            </div>
          )}

          {/* Plan Details */}
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Plan</span>
              <span className="font-semibold text-gray-900 capitalize">
                {userType === "room_owner" ? "Room Owner" : "Room Finder"}
              </span>
            </div>

            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Amount</span>
              <span className="font-bold text-blue-600 text-xl">₹499</span>
            </div>

            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Duration</span>
              <span className="font-semibold text-gray-900">1 Month</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Email</span>
              <span className="font-semibold text-gray-900 truncate max-w-[200px]">
                {email || user?.email}
              </span>
            </div>
          </div>

          {/* Features */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">✨ What you get:</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li>✓ {userType === "room_owner" ? "List unlimited rooms" : "Access to all rooms"}</li>
              <li>✓ Priority support</li>
              <li>✓ Verified badge</li>
              <li>✓ Cancel anytime</li>
            </ul>
          </div>

          {/* Payment Button */}
          <button
            onClick={handlePayment}
            disabled={processing}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-50"
          >
            {processing ? "⏳ Processing..." : "💳 Pay ₹499 & Continue"}
          </button>

          <p className="text-xs text-gray-400 text-center mt-4">
            Secure payment • 100% money back guarantee
          </p>
        </motion.div>

        {/* Back */}
        <div className="text-center mt-6">
          <Link
            href="/login"
            className="text-sm text-gray-500 hover:text-blue-600 transition"
          >
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}