require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();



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
