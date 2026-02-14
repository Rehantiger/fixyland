const Staff = require('../models/Staff');

const getStaff = async (req, res, next) => {
  try {
    const staff = await Staff.find();
    res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStaff,
};
