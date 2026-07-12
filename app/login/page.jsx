"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, setDoc, getDoc, Timestamp, collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [userType, setUserType] = useState("room_finder");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState("");
  const [existingUser, setExistingUser] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const checkExistingUser = async () => {
      if (!email.includes("@")) return;

      try {
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("email", "==", email.toLowerCase()));
        const querySnapshot = await getDocs(q);
        setExistingUser(!querySnapshot.empty);
        if (!querySnapshot.empty) setIsSignup(false);
      } catch (error) {
        console.log("Error checking user:", error);
      }
    };

    const timer = setTimeout(checkExistingUser, 500);
    return () => clearTimeout(timer);
  }, [email]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (!userDoc.exists()) {
        setError("Account not found. Please sign up.");
        setIsSignup(true);
        setLoading(false);
        return;
      }

      const userData = userDoc.data();

      if (!userData.hasPaid) {
        router.push(
          `/payment?userType=${userData.userType}&userId=${user.uid}&email=${encodeURIComponent(
            user.email
          )}`
        );
      } else {
        // Redirect based on user type
        if (userData.userType === "room_owner") {
          router.push("/dashboard/owner");
        } else {
          router.push("/dashboard/finder");
        }
      }
    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found"
      ) {
        setError("User not found. Please sign up first.");
        setIsSignup(true);
      } else if (error.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else {
        setError(error.message || "Login failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (!phone.trim()) {
      setError("Please enter your phone number");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (existingUser) {
      setError("Account already exists. Please login.");
      setIsSignup(false);
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userData = {
        uid: user.uid,
        email: user.email.toLowerCase(),
        fullName: fullName.trim(),
        phone: phone.trim(),
        userType: userType,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        hasPaid: false,
        subscriptionActive: false,
        isNewUser: true,
        ...(userType === "room_owner"
          ? {
              totalRooms: 0,
              totalBookings: 0,
              totalEarnings: 0,
              rating: 0,
              totalReviews: 0,
            }
          : {
              savedRooms: [],
              totalBookings: 0,
              wishlist: [],
            }),
      };

      await setDoc(doc(db, "users", user.uid), userData);

      setSuccess("Account created successfully!");

      setTimeout(() => {
        router.push(
          `/payment?userType=${userType}&userId=${user.uid}&email=${encodeURIComponent(
            user.email
          )}&newUser=true`
        );
      }, 1500);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setError("Email already registered. Please login.");
        setIsSignup(false);
      } else {
        setError(`Signup failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setForgotSuccess("");

    if (!forgotEmail.trim()) {
      setError("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, forgotEmail);
      setForgotSuccess(`Password reset email sent to ${forgotEmail}`);
      setForgotEmail("");
      setTimeout(() => setIsForgotPassword(false), 3000);
    } catch (error) {
      setError("Failed to send reset email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, rotateY: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        delay: 0.1,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 10px 30px rgba(220, 38, 38, 0.3)",
      transition: { duration: 0.3 },
    },
    tap: { scale: 0.98 },
  };

  // Forgot Password
  if (isForgotPassword) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-gradient-to-br from-yellow-400 via-red-500 to-red-600 rounded-2xl shadow-2xl p-8"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h2 className="text-2xl font-bold text-center text-white mb-6">
              Reset Password
            </h2>
            {forgotSuccess && (
              <div className="mb-4 p-3 bg-green-500/20 border border-green-300/30 rounded-lg text-white text-sm">
                {forgotSuccess}
              </div>
            )}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-300/30 rounded-lg text-white text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleForgotPassword}>
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border border-white/20 rounded-lg focus:ring-2 focus:ring-yellow-300 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
                placeholder="Enter your email"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3 bg-white text-red-600 font-bold rounded-lg hover:bg-yellow-50 transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </motion.button>
              <button
                type="button"
                onClick={() => setIsForgotPassword(false)}
                className="w-full mt-3 text-sm text-white/80 hover:text-white transition"
              >
                ← Back to Login
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              duration: 0.8,
              stiffness: 120,
            }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-3xl shadow-2xl shadow-red-200 mb-4"
          >
            <span className="text-5xl">🏠</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-gray-900"
          >
            {isSignup ? "Create Account" : "Welcome Back"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 mt-2"
          >
            {isSignup
              ? `Join as a ${userType === "room_finder" ? "Room Finder" : "Room Owner"}`
              : "Login to your account"}
          </motion.p>
        </div>

        {/* Main Card - Yellow & Red Gradient */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-2xl shadow-2xl shadow-red-200 p-0.5"
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8">
            {/* Success/Error */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm"
                >
                  {success}
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                >
                  {error}
                  {(error.includes("not found") || error.includes("sign up")) && (
                    <button
                      onClick={() => {
                        setIsSignup(true);
                        setError("");
                      }}
                      className="text-red-600 font-medium hover:underline block mt-1"
                    >
                      👉 Click here to create account
                    </button>
                  )}
                  {error.includes("already registered") && (
                    <button
                      onClick={() => {
                        setIsSignup(false);
                        setError("");
                      }}
                      className="text-red-600 font-medium hover:underline block mt-1"
                    >
                      👉 Click here to login
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* User Type Selector - Yellow & Red Cards */}
            {isSignup && !existingUser && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 gap-3 mb-6"
              >
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setUserType("room_finder")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    userType === "room_finder"
                      ? "border-yellow-500 bg-yellow-50 shadow-lg shadow-yellow-200"
                      : "border-gray-200 bg-white hover:border-yellow-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-3xl">🔍</span>
                    <span
                      className={`font-medium mt-2 ${
                        userType === "room_finder" ? "text-yellow-600" : "text-gray-600"
                      }`}
                    >
                      Room Finder
                    </span>
                    <span className="text-xs text-gray-400">Find rooms</span>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setUserType("room_owner")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    userType === "room_owner"
                      ? "border-red-500 bg-red-50 shadow-lg shadow-red-200"
                      : "border-gray-200 bg-white hover:border-red-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-3xl">🏠</span>
                    <span
                      className={`font-medium mt-2 ${
                        userType === "room_owner" ? "text-red-600" : "text-gray-600"
                      }`}
                    >
                      Room Owner
                    </span>
                    <span className="text-xs text-gray-400">List rooms</span>
                  </div>
                </motion.button>
              </motion.div>
            )}

            {/* Tabs */}
            <div className="flex mb-6 border-b border-gray-200">
              <button
                onClick={() => {
                  setIsSignup(false);
                  setError("");
                }}
                className={`flex-1 pb-3 text-center font-medium transition-all ${
                  !isSignup
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsSignup(true);
                  setError("");
                }}
                className={`flex-1 pb-3 text-center font-medium transition-all ${
                  isSignup
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <motion.form
              variants={formVariants}
              initial="hidden"
              animate="visible"
              onSubmit={isSignup ? handleSignup : handleLogin}
              className="space-y-4"
            >
              {isSignup && !existingUser && (
                <>
                  <motion.div variants={fieldVariants}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                      placeholder="Your full name"
                      required
                    />
                  </motion.div>
                  <motion.div variants={fieldVariants}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                      placeholder="9876543210"
                      required
                    />
                  </motion.div>
                </>
              )}

              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                  placeholder="you@example.com"
                  required
                />
                {existingUser && (
                  <p className="text-xs text-green-600 mt-1">
                    ✅ Account found. Please login.
                  </p>
                )}
              </motion.div>

              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none pr-12"
                    placeholder={isSignup ? "Min 6 characters" : "Enter password"}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </motion.div>

              {!isSignup && (
                <motion.div
                  variants={fieldVariants}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Forgot password?
                  </button>
                </motion.div>
              )}

              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                type="submit"
                disabled={loading || (isSignup && existingUser)}
                className="w-full py-3 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 hover:from-yellow-600 hover:via-orange-600 hover:to-red-700 text-white font-bold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
              >
                {loading ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    {isSignup ? "Creating Account..." : "Signing In..."}
                  </>
                ) : isSignup ? (
                  existingUser ? "Account Exists - Please Login" : "Create Account"
                ) : (
                  "Sign In"
                )}
              </motion.button>
            </motion.form>

            {/* Demo Credentials */}
            {!isSignup && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <p className="text-xs text-gray-500 text-center">Demo Credentials:</p>
                <div className="flex justify-center gap-4 mt-1">
                  <span className="text-xs text-gray-400">Email: demo@test.com</span>
                  <span className="text-xs text-gray-400">Pass: 123456</span>
                </div>
              </motion.div>
            )}

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                By continuing, you agree to our{" "}
                <Link href="/terms" className="text-red-600 hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-red-600 hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>

            {/* Back to Home */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <Link
                href="/"
                className="text-sm text-gray-600 hover:text-red-600 flex items-center justify-center"
              >
                ← Back to Homepage
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}