const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    rooms: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    amenities: {
      type: [String],
      default: [],
    },
    guests: {
      type: Number,
      default: 2,
    },
    beds: {
      type: Number,
      default: 2,
    },
    baths: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hotel', hotelSchema);
