const Appointment = require('../models/Appointment');

const createAppointment = async (req, res, next) => {
  try {
    const body = req.body || {};
    const { firstName, lastName, email, phone, checkInDate, checkOutDate, roomType, hotelType, specialRequests } = body;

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

    const appointmentData = {
      firstName,
      lastName,
      email,
      phone,
      checkInDate: checkInDateObj,
      checkOutDate: checkOutDateObj,
      roomType,
      hotelType,
      specialRequests: specialRequests || '',
    };

    if (req.file) {
      appointmentData.imageUrl = req.file.secure_url;
    }

    const appointment = new Appointment(appointmentData);
    await appointment.save();

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
};
