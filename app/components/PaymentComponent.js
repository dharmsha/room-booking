// pages/payment.js or components/PaymentComponent.js

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const PaymentPage = () => {
  const router = useRouter();
  const { userType, userId, email, newUser } = router.query;
  
  const [rooms, setRooms] = useState([]);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoom, setNewRoom] = useState({ name: '', price: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const COMPANY_OWNER_NUMBER = '9334461083';
  const isRoomOwner = userType === 'room_owner';

  // Fetch rooms based on user type
  useEffect(() => {
    if (userId) {
      fetchRooms();
    }
  }, [userId, userType]);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/rooms?userId=${userId}&userType=${userType}`);
      const data = await response.json();
      setRooms(data.rooms || []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setError('Failed to load rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newRoom,
          ownerId: userId,
          ownerEmail: email
        })
      });
      
      if (response.ok) {
        setNewRoom({ name: '', price: '', description: '' });
        setShowAddRoom(false);
        fetchRooms(); // Refresh room list
        alert('Room added successfully!');
      } else {
        const error = await response.json();
        setError(error.message || 'Failed to add room');
      }
    } catch (error) {
      console.error('Error adding room:', error);
      setError('Failed to add room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <h1>Payment Dashboard</h1>
      
      {/* User Info */}
      <div className="user-info">
        <p>Welcome, {email}</p>
        <p>User Type: {userType}</p>
        {!isRoomOwner && (
          <p className="owner-contact">
            For any queries, contact: <strong>{COMPANY_OWNER_NUMBER}</strong>
          </p>
        )}
      </div>

      {/* Add Room Button - Only for Room Owner */}
      {isRoomOwner && (
        <button 
          onClick={() => setShowAddRoom(!showAddRoom)}
          className="add-room-btn"
        >
          {showAddRoom ? 'Cancel' : '+ Add New Room'}
        </button>
      )}

      {/* Add Room Form - Only for Room Owner */}
      {isRoomOwner && showAddRoom && (
        <form onSubmit={handleAddRoom} className="add-room-form">
          <h3>Add New Room</h3>
          <input
            type="text"
            placeholder="Room Name"
            value={newRoom.name}
            onChange={(e) => setNewRoom({...newRoom, name: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Price per night"
            value={newRoom.price}
            onChange={(e) => setNewRoom({...newRoom, price: e.target.value})}
            required
          />
          <textarea
            placeholder="Room Description"
            value={newRoom.description}
            onChange={(e) => setNewRoom({...newRoom, description: e.target.value})}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Room'}
          </button>
        </form>
      )}

      {/* Error Display */}
      {error && <div className="error">{error}</div>}

      {/* Rooms List */}
      <div className="rooms-list">
        <h2>
          {isRoomOwner ? 'My Rooms' : 'Available Rooms'}
        </h2>
        
        {loading ? (
          <p>Loading rooms...</p>
        ) : rooms.length === 0 ? (
          <p>
            {isRoomOwner 
              ? 'You haven\'t added any rooms yet. Click "Add New Room" to get started.' 
              : 'No rooms available at the moment.'}
          </p>
        ) : (
          <div className="rooms-grid">
            {rooms.map((room) => (
              <div key={room.id} className="room-card">
                <h3>{room.name}</h3>
                <p className="price">₹{room.price}/night</p>
                <p className="description">{room.description}</p>
                {!isRoomOwner && (
                  <div className="owner-info">
                    <p>Contact Owner: <strong>{COMPANY_OWNER_NUMBER}</strong></p>
                  </div>
                )}
                {/* Room Owner can see their own rooms with edit/delete options */}
                {isRoomOwner && (
                  <div className="room-actions">
                    <button>Edit</button>
                    <button>Delete</button>
                    <p className="room-id">Room ID: {room.id}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .payment-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        
        .user-info {
          background: #f5f5f5;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        
        .owner-contact {
          color: #0066cc;
          font-size: 16px;
          margin-top: 10px;
          padding: 10px;
          background: #e6f2ff;
          border-radius: 5px;
        }
        
        .add-room-btn {
          background: #28a745;
          color: white;
          padding: 12px 24px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          margin-bottom: 20px;
          font-size: 16px;
        }
        
        .add-room-btn:hover {
          background: #218838;
        }
        
        .add-room-form {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 30px;
          border: 1px solid #dee2e6;
        }
        
        .add-room-form input,
        .add-room-form textarea {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        
        .add-room-form button {
          background: #007bff;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .add-room-form button:disabled {
          background: #6c757d;
          cursor: not-allowed;
        }
        
        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .room-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 15px;
          background: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .room-card h3 {
          margin-top: 0;
          color: #333;
        }
        
        .price {
          font-size: 20px;
          font-weight: bold;
          color: #28a745;
        }
        
        .owner-info {
          margin-top: 15px;
          padding: 10px;
          background: #f8f9fa;
          border-radius: 4px;
          border-left: 3px solid #007bff;
        }
        
        .room-actions {
          margin-top: 15px;
          display: flex;
          gap: 10px;
        }
        
        .room-actions button {
          padding: 5px 15px;
          border: none;
          border-radius: 3px;
          cursor: pointer;
        }
        
        .room-actions button:first-child {
          background: #ffc107;
        }
        
        .room-actions button:last-child {
          background: #dc3545;
          color: white;
        }
        
        .room-id {
          font-size: 12px;
          color: #6c757d;
          margin-left: auto;
        }
        
        .error {
          background: #f8d7da;
          color: #721c24;
          padding: 10px;
          border-radius: 4px;
          margin: 10px 0;
        }
      `}</style>
    </div>
  );
};

export default PaymentPage;