'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { 
  CreditCard, ShieldCheck, CheckCircle, XCircle, 
  Loader2, IndianRupee, Home, User, Mail, Phone, ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

// ✅ IMPORTANT: Default export component
export default function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const userType = searchParams.get('userType');
  const userId = searchParams.get('userId');
  const email = searchParams.get('email');
  const newUser = searchParams.get('newUser') === 'true';
  
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  const COMPANY_OWNER_NUMBER = '9334461083';

  // Plans
  const plans = {
    monthly: { name: 'Monthly', price: 499, duration: '1 month' },
    quarterly: { name: 'Quarterly', price: 1299, duration: '3 months' },
    yearly: { name: 'Yearly', price: 4499, duration: '12 months' }
  };

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId) return;
      
      try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        setError('Failed to load user data');
      }
    };

    fetchUserData();
  }, [userId]);

  // Check if user is already paid
  useEffect(() => {
    const checkPayment = async () => {
      if (!userId) return;
      
      try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists() && userDoc.data().hasPaid) {
          // Already paid - redirect to dashboard
          if (userData?.userType === 'room_owner') {
            router.push('/dashboard/owner');
          } else {
            router.push('/dashboard/finder');
          }
        }
      } catch (error) {
        console.error('Error checking payment:', error);
      }
    };

    checkPayment();
  }, [userId, userData]);

  // Handle Payment
  const handlePayment = async () => {
    setProcessing(true);
    setError('');

    try {
      // Simulate payment
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Update user payment status
      await updateDoc(doc(db, 'users', userId), {
        hasPaid: true,
        subscriptionActive: true,
        subscriptionPlan: selectedPlan,
        subscriptionStatus: 'active',
        subscriptionStartDate: Timestamp.now(),
        subscriptionExpiry: Timestamp.fromDate(
          new Date(Date.now() + getPlanDuration(selectedPlan))
        ),
        paymentStatus: 'completed',
        lastPaymentDate: Timestamp.now(),
        updatedAt: Timestamp.now()
      });

      setPaymentSuccess(true);

      // Redirect after success
      setTimeout(() => {
        if (userType === 'room_owner') {
          router.push('/dashboard/owner');
        } else {
          router.push('/dashboard/finder');
        }
      }, 2000);

    } catch (error) {
      console.error('Payment error:', error);
      setError('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const getPlanDuration = (plan) => {
    const durations = {
      monthly: 30 * 24 * 60 * 60 * 1000,
      quarterly: 90 * 24 * 60 * 60 * 1000,
      yearly: 365 * 24 * 60 * 60 * 1000
    };
    return durations[plan] || durations.monthly;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg mb-4">
            <CreditCard className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Payment</h1>
          <p className="text-gray-600 mt-2">
            {newUser ? 'Welcome! Subscribe to access all features.' : 'Subscribe to continue using the platform.'}
          </p>
        </div>

        {/* User Info */}
        {userData && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <User className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-600">Name: </span>
                <span className="ml-2 font-medium">{userData.fullName || 'N/A'}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-600">Email: </span>
                <span className="ml-2 font-medium">{email || userData.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-600">Phone: </span>
                <span className="ml-2 font-medium">{userData.phone || 'N/A'}</span>
              </div>
              <div className="flex items-center">
                <Home className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-600">User Type: </span>
                <span className="ml-2 font-medium capitalize">{userType || userData.userType}</span>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-start">
            <XCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Payment Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {Object.entries(plans).map(([key, plan]) => (
            <div
              key={key}
              onClick={() => setSelectedPlan(key)}
              className={`bg-white rounded-xl shadow-md p-6 cursor-pointer transition-all border-2 ${
                selectedPlan === key
                  ? 'border-blue-600 shadow-lg'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold text-blue-600">₹{plan.price}</span>
                <span className="text-gray-500 text-sm ml-1">/{plan.duration}</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Access all features
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  {userType === 'room_owner' ? 'List unlimited rooms' : 'Unlimited room browsing'}
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  24/7 customer support
                </li>
              </ul>
              {selectedPlan === key && (
                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                    Selected
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Owner Contact */}
        {userType !== 'room_owner' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800 flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              For any queries, contact: 
              <span className="font-bold ml-2 text-yellow-900">{COMPANY_OWNER_NUMBER}</span>
            </p>
          </div>
        )}

        {/* Payment Button */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Pay via UPI</h2>
              <p className="text-sm text-gray-500">Secure payment via UPI</p>
            </div>
            <button
              onClick={handlePayment}
              disabled={processing || paymentSuccess}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center"
            >
              {processing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Processing...
                </>
              ) : paymentSuccess ? (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Paid!
                </>
              ) : (
                <>
                  <IndianRupee className="h-5 w-5 mr-2" />
                  Pay ₹{plans[selectedPlan].price}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-8">
          <p className="flex items-center justify-center">
            <ShieldCheck className="h-4 w-4 mr-1" />
            Secure payment. No card details stored.
          </p>
          <Link href="/" className="text-blue-600 hover:underline inline-flex items-center mt-2">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}