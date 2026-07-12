'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs, addDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { 
  Home, Search, Heart, BookOpen, Star, 
  MapPin, IndianRupee, Calendar, User, 
  LogOut, Filter, X, Check, Loader2,
  Bed, Bath, Phone, Mail, AlertCircle
} from 'lucide-react';

export default function FinderDashboard() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingDates, setBookingDates] = useState({ start: '', end: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('browse'); // browse | wishlist | bookings

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) {
        router.push('/login');
        return;
      }

      setUser(currentUser);
      
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);
        setWishlist(data.savedRooms || []);
        
        if (data.userType !== 'room_finder') {
          router.push('/dashboard/owner');
          return;
        }
      }
      
      await fetchRooms();
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Fetch all rooms
  const fetchRooms = async () => {
    try {
      const roomsSnapshot = await getDocs(collection(db, 'rooms'));
      const roomsList = [];
      roomsSnapshot.forEach(doc => {
        roomsList.push({ id: doc.id, ...doc.data() });
      });
      setRooms(roomsList);
      setFilteredRooms(roomsList);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setError('Failed to load rooms');
    }
  };

  // Filter rooms
  useEffect(() => {
    let filtered = rooms;
    
    if (searchTerm) {
      filtered = filtered.filter(room =>
        room.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (minPrice) {
      filtered = filtered.filter(room => room.price >= parseFloat(minPrice));
    }
    
    if (maxPrice) {
      filtered = filtered.filter(room => room.price <= parseFloat(maxPrice));
    }
    
    setFilteredRooms(filtered);
  }, [searchTerm, minPrice, maxPrice, rooms]);

  // Toggle wishlist
  const toggleWishlist = async (roomId) => {
    if (!user) return;
    
    try {
      let newWishlist;
      if (wishlist.includes(roomId)) {
        newWishlist = wishlist.filter(id => id !== roomId);
      } else {
        newWishlist = [...wishlist, roomId];
      }
      
      await updateDoc(doc(db, 'users', user.uid), {
        savedRooms: newWishlist
      });
      
      setWishlist(newWishlist);
      setSuccess(newWishlist.includes(roomId) ? 'Added to wishlist!' : 'Removed from wishlist');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error updating wishlist:', error);
      setError('Failed to update wishlist');
    }
  };

  // Handle booking
  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    setError('');

    try {
      const bookingData = {
        roomId: selectedRoom.id,
        roomName: selectedRoom.name,
        ownerId: selectedRoom.ownerId,
        ownerEmail: selectedRoom.ownerEmail,
        userId: user.uid,
        userEmail: user.email,
        userName: userData?.fullName || user.email,
        startDate: bookingDates.start,
        endDate: bookingDates.end,
        totalAmount: calculateTotal(),
        status: 'pending',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      await addDoc(collection(db, 'bookings'), bookingData);
      
      setSuccess('✅ Booking request sent! Waiting for owner confirmation.');
      setShowBookingModal(false);
      setBookingDates({ start: '', end: '' });
      setSelectedRoom(null);
      setTimeout(() => setSuccess(''), 5000);
    } catch (error) {
      console.error('Error booking room:', error);
      setError('Failed to book room. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!selectedRoom || !bookingDates.start || !bookingDates.end) return 0;
    const start = new Date(bookingDates.start);
    const end = new Date(bookingDates.end);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return selectedRoom.price * days;
  };

  // Logout
  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Booking Modal
  const BookingModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Book Room</h2>
          <button
            onClick={() => {
              setShowBookingModal(false);
              setSelectedRoom(null);
              setBookingDates({ start: '', end: '' });
            }}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {selectedRoom && (
          <div className="mb-4">
            <h3 className="font-semibold text-lg">{selectedRoom.name}</h3>
            <p className="text-gray-600">{selectedRoom.location}</p>
            <p className="text-2xl font-bold text-blue-600">₹{selectedRoom.price}/night</p>
          </div>
        )}

        <form onSubmit={handleBooking} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-in Date
            </label>
            <input
              type="date"
              value={bookingDates.start}
              onChange={(e) => setBookingDates({...bookingDates, start: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-out Date
            </label>
            <input
              type="date"
              value={bookingDates.end}
              onChange={(e) => setBookingDates({...bookingDates, end: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
              min={bookingDates.start || new Date().toISOString().split('T')[0]}
            />
          </div>

          {bookingDates.start && bookingDates.end && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                Total: <span className="font-bold text-blue-600">₹{calculateTotal()}</span>
                {' '}({Math.ceil((new Date(bookingDates.end) - new Date(bookingDates.start)) / (1000 * 60 * 60 * 24))} nights)
              </p>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={bookingLoading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
          >
            {bookingLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              'Confirm Booking'
            )}
          </button>
        </form>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Search className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">RoomFinder</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden md:block">
                Hi, {userData?.fullName || 'Guest'}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-lg transition text-red-600"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success/Error */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center">
            <Check className="h-5 w-5 mr-2" />
            {success}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search rooms or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min ₹"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Max ₹"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b">
          <button
            onClick={() => setActiveTab('browse')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'browse'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Search className="inline-block h-4 w-4 mr-2" />
            Browse Rooms
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'wishlist'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Heart className="inline-block h-4 w-4 mr-2" />
            Wishlist ({wishlist.length})
          </button>
        </div>

        {/* Rooms Grid */}
        {activeTab === 'browse' && (
          <div>
            <p className="text-sm text-gray-500 mb-4">
              Showing {filteredRooms.length} rooms
            </p>
            {filteredRooms.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <Home className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No rooms found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRooms.map((room) => (
                  <div key={room.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
                    {room.image && (
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Room';
                        }}
                      />
                    )}
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-semibold text-gray-900">{room.name}</h3>
                        <button
                          onClick={() => toggleWishlist(room.id)}
                          className="p-1 hover:bg-gray-100 rounded-full"
                        >
                          <Heart className={`h-5 w-5 ${
                            wishlist.includes(room.id) 
                              ? 'fill-red-500 text-red-500' 
                              : 'text-gray-400'
                          }`} />
                        </button>
                      </div>
                      
                      <p className="text-gray-600 text-sm mt-1 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {room.location || 'Location not specified'}
                      </p>
                      
                      <p className="text-2xl font-bold text-blue-600 mt-2">
                        ₹{room.price}
                        <span className="text-sm text-gray-500 font-normal">/night</span>
                      </p>
                      
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Bed className="h-4 w-4 mr-1" />
                          {room.bedrooms || 0}
                        </span>
                        <span className="flex items-center">
                          <Bath className="h-4 w-4 mr-1" />
                          {room.bathrooms || 0}
                        </span>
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

                      <button
                        onClick={() => {
                          setSelectedRoom(room);
                          setShowBookingModal(true);
                        }}
                        className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist */}
        {activeTab === 'wishlist' && (
          <div>
            {wishlist.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">Your wishlist is empty</h3>
                <p className="text-gray-500 mt-2">Start exploring and save your favorite rooms</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.filter(room => wishlist.includes(room.id)).map((room) => (
                  <div key={room.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900">{room.name}</h3>
                      <p className="text-gray-600 text-sm">{room.location}</p>
                      <p className="text-2xl font-bold text-blue-600 mt-2">₹{room.price}/night</p>
                      <button
                        onClick={() => {
                          setSelectedRoom(room);
                          setShowBookingModal(true);
                        }}
                        className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && <BookingModal />}
    </div>
  );
}