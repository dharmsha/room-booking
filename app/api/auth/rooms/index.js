// pages/api/rooms/index.js

export default async function handler(req, res) {
  const { userId, userType } = req.query;

  if (req.method === 'GET') {
    try {
      // This would be your database query
      // For demonstration, using mock data
      let rooms = getMockRooms();
      
      // Filter rooms based on user type
      if (userType === 'room_owner') {
        // Room owner sees only their rooms
        rooms = rooms.filter(room => room.ownerId === userId);
      } else {
        // Customers see all rooms (but owner info will be shown in UI)
        // You might want to remove owner details for customers
        rooms = rooms.map(room => ({
          ...room,
          // Remove sensitive owner info for customers
          ownerEmail: undefined,
          ownerPhone: undefined
        }));
      }

      res.status(200).json({ rooms });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch rooms' });
    }
  } else if (req.method === 'POST') {
    // Only room owners can add rooms
    if (userType !== 'room_owner') {
      return res.status(403).json({ error: 'Only room owners can add rooms' });
    }

    try {
      const { name, price, description, ownerId, ownerEmail } = req.body;
      
      // Validate input
      if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required' });
      }

      // Create new room (in real app, save to database)
      const newRoom = {
        id: Date.now().toString(),
        name,
        price: parseFloat(price),
        description: description || '',
        ownerId,
        ownerEmail,
        createdAt: new Date().toISOString()
      };

      // Here you would save to database
      // For demo, we'll just return the new room
      res.status(201).json({ room: newRoom });
    } catch (error) {
      res.status(500).json({ error: 'Failed to add room' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

// Mock data function (replace with actual database calls)
function getMockRooms() {
  return [
    {
      id: 'room1',
      name: 'Deluxe Suite',
      price: 2500,
      description: 'Spacious suite with ocean view',
      ownerId: 'LlQJwrXbGgbmHS2Gim4QfgfRAOE2',
      ownerEmail: 'rohit231@gmail.com',
      ownerPhone: '9334461083'
    },
    {
      id: 'room2',
      name: 'Standard Room',
      price: 1500,
      description: 'Comfortable room with city view',
      ownerId: 'other_owner_id',
      ownerEmail: 'other@gmail.com',
      ownerPhone: '9876543210'
    }
  ];
}