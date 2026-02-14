const Staff = require('../models/Staff');
const Hotel = require('../models/Hotel');

const staffData = [
  {
    name: 'Michael Dean',
    position: 'Chef',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Expert chef with 15 years of culinary experience',
  },
  {
    name: 'Arnold Taylor',
    position: 'Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Experienced hotel manager ensuring guest satisfaction',
  },
  {
    name: 'Michael Stean',
    position: 'Concierge',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    bio: 'Dedicated concierge providing exceptional service',
  },
  {
    name: 'Michael Dean',
    position: 'Front Desk',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Friendly front desk staff welcoming guests',
  },
];

const hotelData = [
  {
    name: 'Deluxe Rooms',
    description: 'Spacious rooms with premium amenities and stunning views',
    price: 199,
    rooms: 20,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Minibar', 'Work Desk'],
    guests: 2,
    beds: 2,
    baths: 1,
  },
  {
    name: 'Junior Rooms',
    description: 'Comfortable and cozy rooms perfect for business travelers',
    price: 129,
    rooms: 35,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Work Desk'],
    guests: 1,
    beds: 1,
    baths: 1,
  },
  {
    name: 'Family Rooms',
    description: 'Large rooms ideal for families with separate living areas',
    price: 249,
    rooms: 15,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
    amenities: ['WiFi', 'AC', 'TV', 'Kitchen', 'Living Area', 'Games'],
    guests: 4,
    beds: 2,
    baths: 2,
  },
];

const seedData = async () => {
  try {
    const mongoose = require('mongoose');
    
    await new Promise(resolve => setTimeout(resolve, 1000));

    const staffCount = await Staff.countDocuments();
    if (staffCount === 0) {
      await Staff.insertMany(staffData);
    } else {
      await Staff.updateOne(
        { position: 'Front Desk' },
        {
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        }
      );
    }

    const hotelCount = await Hotel.countDocuments();
    if (hotelCount === 0) {
      await Hotel.insertMany(hotelData);
    } else {
      await Hotel.deleteMany({});
      await Hotel.insertMany(hotelData);
    }

    console.log('Database seeded successfully');
  } catch (error) {
    console.warn('Database seeding skipped:', error.message);
  }
};

module.exports = seedData;
