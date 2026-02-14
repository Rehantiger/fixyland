require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

const staffData = [
  {
    _id: '1',
    name: 'Michael Dean',
    position: 'Chef',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Expert chef with 15 years of culinary experience',
  },
  {
    _id: '2',
    name: 'Arnold Taylor',
    position: 'Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Experienced hotel manager ensuring guest satisfaction',
  },
  {
    _id: '3',
    name: 'Michael Stean',
    position: 'Concierge',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    bio: 'Dedicated concierge providing exceptional service',
  },
  {
    _id: '4',
    name: 'Michael Dean',
    position: 'Front Desk',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Friendly front desk staff welcoming guests',
  },
];

const hotelsData = [
  {
    _id: '1',
    name: 'Deluxe Rooms',
    description: 'Spacious rooms with premium amenities and stunning views',
    price: 199,
    rooms: 20,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Minibar', 'Work Desk'],
  },
  {
    _id: '2',
    name: 'Junior Rooms',
    description: 'Comfortable and cozy rooms perfect for business travelers',
    price: 129,
    rooms: 35,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Work Desk'],
  },
  {
    _id: '3',
    name: 'Family Rooms',
    description: 'Large rooms ideal for families with separate living areas',
    price: 249,
    rooms: 15,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Kitchen', 'Living Area', 'Games'],
  },
];

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true,
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.get('/api/staff', (req, res) => {
  res.json({
    success: true,
    data: staffData,
  });
});

app.get('/api/hotels', (req, res) => {
  res.json({
    success: true,
    data: hotelsData,
  });
});

app.post('/api/appointments', (req, res) => {
  const { firstName, lastName, email, phone, checkInDate, checkOutDate, roomType, hotelType, specialRequests } = req.body;

  if (!firstName || !lastName || !email || !phone || !checkInDate || !checkOutDate || !roomType || !hotelType) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  const checkInDateObj = new Date(checkInDate);
  const checkOutDateObj = new Date(checkOutDate);

  if (checkOutDateObj <= checkInDateObj) {
    return res.status(400).json({
      success: false,
      message: 'Check-out date must be after check-in date',
    });
  }

  res.status(201).json({
    success: true,
    message: 'Appointment created successfully (MOCK SERVER)',
    data: {
      _id: Date.now().toString(),
      firstName,
      lastName,
      email,
      phone,
      checkInDate: checkInDateObj,
      checkOutDate: checkOutDateObj,
      roomType,
      hotelType,
      specialRequests: specialRequests || '',
      imageUrl: req.body.imageUrl || null,
    },
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🟢 MOCK SERVER running on port ${PORT}`);
  console.log(`📌 NOTE: This is a mock server. Bookings are NOT saved to database.`);
  console.log(`📌 To use the real database, whitelist your IP in MongoDB Atlas.`);
  console.log(`\n✅ Available endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/staff`);
  console.log(`   GET  http://localhost:${PORT}/api/hotels`);
  console.log(`   POST http://localhost:${PORT}/api/appointments`);
});
