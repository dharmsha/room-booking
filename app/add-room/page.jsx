"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import {
  doc, getDoc, addDoc, updateDoc, collection, Timestamp
} from "firebase/firestore";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AddRoomPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roomLoading, setRoomLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const [roomForm, setRoomForm] = useState({
    name: "",
    price: "",
    description: "",
    location: "",
    roomType: "room",
    bedrooms: 1,
    bathrooms: 1,
    area: "",
    amenities: [],
    image: "",
    terms: "",
    available: true
  });

  const [selectedAmenity, setSelectedAmenity] = useState("");
  const commonAmenities = ["WiFi", "AC", "Parking", "Kitchen", "TV", "Washing Machine", "Gym", "Pool", "Garden", "Security"];
  const roomTypes = [
    { value: "room", label: "Room" },
    { value: "hotel", label: "Hotel" },
    { value: "pg", label: "PG" },
    { value: "hostel", label: "Hostel" },
    { value: "apartment", label: "Apartment" },
    { value: "villa", label: "Villa" },
  ];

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

      // If editing, fetch room data
      if (editId) {
        try {
          const roomDoc = await getDoc(doc(db, "rooms", editId));
          if (roomDoc.exists()) {
            const data = roomDoc.data();
            setRoomForm({
              name: data.name || "",
              price: data.price || "",
              description: data.description || "",
              location: data.location || "",
              roomType: data.roomType || "room",
              bedrooms: data.bedrooms || 1,
              bathrooms: data.bathrooms || 1,
              area: data.area || "",
              amenities: data.amenities || [],
              image: data.image || "",
              terms: data.terms || "",
              available: data.isAvailable !== false
            });
            setImagePreview(data.image || "");
          }
        } catch (error) {
          console.error("Error fetching room:", error);
          setError("Failed to load room data");
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, editId]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setRoomForm({ ...roomForm, image: reader.result });
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const addAmenity = () => {
    if (selectedAmenity && !roomForm.amenities.includes(selectedAmenity)) {
      setRoomForm({
        ...roomForm,
        amenities: [...roomForm.amenities, selectedAmenity]
      });
      setSelectedAmenity("");
    }
  };

  const removeAmenity = (amenity) => {
    setRoomForm({
      ...roomForm,
      amenities: roomForm.amenities.filter(a => a !== amenity)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setRoomLoading(true);
    setError("");

    // Validation
    if (!roomForm.name.trim()) {
      setError("Please enter room name");
      setRoomLoading(false);
      return;
    }
    if (!roomForm.price || roomForm.price <= 0) {
      setError("Please enter a valid price");
      setRoomLoading(false);
      return;
    }
    if (!roomForm.location.trim()) {
      setError("Please enter location");
      setRoomLoading(false);
      return;
    }
    if (!roomForm.description.trim()) {
      setError("Please enter description");
      setRoomLoading(false);
      return;
    }

    try {
      const roomData = {
        name: roomForm.name.trim(),
        price: parseFloat(roomForm.price),
        description: roomForm.description.trim(),
        location: roomForm.location.trim(),
        roomType: roomForm.roomType,
        bedrooms: parseInt(roomForm.bedrooms) || 0,
        bathrooms: parseInt(roomForm.bathrooms) || 0,
        area: roomForm.area || "",
        amenities: roomForm.amenities || [],
        image: roomForm.image || "",
        terms: roomForm.terms || "",
        isAvailable: roomForm.available,
        ownerId: user.uid,
        ownerEmail: user.email,
        ownerName: userData?.fullName || "Owner",
        ownerPhone: userData?.phone || "",
        updatedAt: Timestamp.now(),
      };

      if (editId) {
        await updateDoc(doc(db, "rooms", editId), roomData);
        setSuccess("Room updated successfully!");
      } else {
        roomData.createdAt = Timestamp.now();
        roomData.totalBookings = 0;
        roomData.rating = 0;
        roomData.reviews = [];
        await addDoc(collection(db, "rooms"), roomData);
        setSuccess("Room added successfully!");
      }

      setTimeout(() => {
        router.push("/dashboard/owner");
      }, 1500);
    } catch (error) {
      console.error("Error saving room:", error);
      setError("Failed to save room: " + error.message);
    } finally {
      setRoomLoading(false);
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
      <div className="max-w-2xl mx-auto">

        {/* Back Button */}
        <Link
          href="/dashboard/owner"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition"
        >
          ← Back to Dashboard
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6"
        >
          <h1 className="text-2xl font-bold text-gray-900">
            {editId ? "✏️ Edit Room" : "➕ Add New Room"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {editId ? "Update your room details" : "Fill in the details to list your room"}
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-md border border-gray-100 p-6"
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Room Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={roomForm.name}
                onChange={(e) => setRoomForm({...roomForm, name: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="e.g., Deluxe Suite"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price per Night <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={roomForm.price}
                onChange={(e) => setRoomForm({...roomForm, price: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="₹ 1500"
                required
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={roomForm.location}
                onChange={(e) => setRoomForm({...roomForm, location: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="e.g., Mumbai, India"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Room Type <span className="text-red-500">*</span>
              </label>
              <select
                value={roomForm.roomType}
                onChange={(e) => setRoomForm({...roomForm, roomType: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              >
                {roomTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                <input
                  type="number"
                  value={roomForm.bedrooms}
                  onChange={(e) => setRoomForm({...roomForm, bedrooms: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                <input
                  type="number"
                  value={roomForm.bathrooms}
                  onChange={(e) => setRoomForm({...roomForm, bathrooms: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area (sq ft)</label>
              <input
                type="text"
                value={roomForm.area}
                onChange={(e) => setRoomForm({...roomForm, area: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="e.g., 500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
              <select
                value={roomForm.available ? "true" : "false"}
                onChange={(e) => setRoomForm({...roomForm, available: e.target.value === "true"})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="true">✅ Available</option>
                <option value="false">❌ Booked</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={roomForm.description}
                onChange={(e) => setRoomForm({...roomForm, description: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                rows="3"
                placeholder="Describe your room, features, nearby attractions..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Terms & Conditions</label>
              <textarea
                value={roomForm.terms}
                onChange={(e) => setRoomForm({...roomForm, terms: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                rows="2"
                placeholder="Check-in time, cancellation policy, rules..."
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room Image</label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 rounded-xl transition font-medium"
                >
                  📷 Upload Image
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {imagePreview && (
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 flex-shrink-0">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview("");
                        setImageFile(null);
                        setRoomForm({...roomForm, image: ""});
                      }}
                      className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amenities</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {roomForm.amenities.map((amenity, index) => (
                  <span key={index} className="inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm border border-blue-200">
                    {amenity}
                    <button
                      type="button"
                      onClick={() => removeAmenity(amenity)}
                      className="ml-2 text-blue-500 hover:text-blue-700"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedAmenity}
                  onChange={(e) => setSelectedAmenity(e.target.value)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">Select amenity</option>
                  {commonAmenities.map((amenity) => (
                    <option key={amenity} value={amenity}>{amenity}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={addAmenity}
                  className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 rounded-xl transition font-medium"
                >
                  ➕ Add
                </button>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={roomLoading}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-200 disabled:opacity-50"
              >
                {roomLoading ? "⏳ Saving..." : editId ? "✏️ Update Room" : "➕ Add Room"}
              </button>
              <Link
                href="/dashboard/owner"
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-xl transition font-medium text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}