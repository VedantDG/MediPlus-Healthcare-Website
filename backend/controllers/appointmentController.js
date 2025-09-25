const Appointment = require('../models/Appointment');

// Generate available time slots for a given date and treatment
const generateTimeSlots = () => {
    const slots = [];
    for (let i = 9; i <= 18; i++) { // 9 AM to 6 PM
        slots.push(`${i}:00`);
    }
    return slots;
};

// Get available time slots for a specific date and treatment
exports.getAvailableSlots = async (req, res) => {
    try {
        const { date, treatment } = req.query;
        
        // Get all appointments for the given date and treatment
        const existingAppointments = await Appointment.find({
            date: new Date(date),
            treatment: treatment
        });

        // Get all possible time slots
        const allSlots = generateTimeSlots();
        
        // Filter out booked slots
        const bookedSlots = existingAppointments.map(app => app.timeSlot);
        const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

        res.json({ availableSlots });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new appointment
exports.createAppointment = async (req, res) => {
    try {
        const { name, email, phone, treatment, date, timeSlot } = req.body;

        // Check if the slot is already booked
        const existingAppointment = await Appointment.findOne({
            treatment,
            date: new Date(date),
            timeSlot
        });

        if (existingAppointment) {
            return res.status(400).json({ message: 'This time slot is already booked' });
        }

        const appointment = new Appointment({
            name,
            email,
            phone,
            treatment,
            date: new Date(date),
            timeSlot
        });

        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).json({ message: 'This time slot is already booked' });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
};

// Get all appointments
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ date: 1, timeSlot: 1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}; 