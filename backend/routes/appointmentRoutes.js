const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// Get available time slots
router.get('/slots', appointmentController.getAvailableSlots);

// Create a new appointment
router.post('/', appointmentController.createAppointment);

// Get all appointments
router.get('/', appointmentController.getAppointments);

module.exports = router; 