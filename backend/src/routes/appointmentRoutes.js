const express = require('express');
const { createAppointment } = require('../controllers/appointmentController');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.post('/', upload.single('image'), createAppointment);

module.exports = router;
