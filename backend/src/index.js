require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const seedData = require('./seed/seedDatabase');

const staffRoutes = require('./routes/staffRoutes');
const hotelRoutes = require('./routes/hotelRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

const startServer = async () => {
  try {
    await connectDB();
    await seedData();
  } catch (error) {
    console.error('Startup error:', error.message);
  }

  app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? process.env.FRONTEND_URL : 'http://localhost:5173',
    credentials: true,
  }));

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  app.use('/api/staff', staffRoutes);
  app.use('/api/hotels', hotelRoutes);
  app.use('/api/appointments', appointmentRoutes);

  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
