const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const sliderData = require('./data/sliderData');
const treatmentRates = require('./data/treatmentRates');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB Connection Error:', err));

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    service: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    timeSlot: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'pending'
    }
});

// Create Appointment model
const Appointment = mongoose.model('Appointment', appointmentSchema);

// Static Data Routes
app.get('/api/slider-data', (req, res) => {
    res.json(sliderData);
});

app.get('/api/treatment-rates', (req, res) => {
    res.json(treatmentRates);
});

// Generate available time slots for a given date and treatment
const generateTimeSlots = () => {
    const slots = [];
    // Generate 10 slots from 9 AM to 6 PM with 1-hour intervals
    for (let i = 9; i <= 18; i++) {
        slots.push(`${i}:00`);
    }
    return slots;
};

// Get available time slots for a specific date and treatment
app.get('/api/appointments/slots', async (req, res) => {
    try {
        const { date, treatment } = req.query;
        
        if (!date || !treatment) {
            return res.status(400).json({ message: 'Date and treatment are required' });
        }

        // Validate date format
        const appointmentDate = new Date(date);
        if (isNaN(appointmentDate.getTime())) {
            return res.status(400).json({ message: 'Invalid date format' });
        }

        // Get all appointments for the given date and treatment
        const existingAppointments = await Appointment.find({
            date: appointmentDate,
            service: treatment,
            status: { $ne: 'cancelled' }
        });

        // Get all possible time slots
        const allSlots = generateTimeSlots();
        
        // Filter out booked slots
        const bookedSlots = existingAppointments.map(app => app.timeSlot);
        const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

        res.json({ availableSlots });
    } catch (error) {
        console.error('Error fetching slots:', error);
        res.status(500).json({ message: 'Error fetching available slots', error: error.message });
    }
});

// Appointment Routes
app.post('/api/appointments', async (req, res) => {
    try {
        const { name, email, phone, service, message, date, timeSlot } = req.body;
        
        // Validate required fields
        if (!name || !email || !phone || !service || !message || !date || !timeSlot) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Validate date format and ensure it's not in the past
        const appointmentDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (appointmentDate < today) {
            return res.status(400).json({ message: 'Appointment date cannot be in the past' });
        }

        // Check if the slot is already booked
        const existingAppointment = await Appointment.findOne({
            service,
            date: appointmentDate,
            timeSlot,
            status: { $ne: 'cancelled' }
        });

        if (existingAppointment) {
            return res.status(400).json({ message: 'This time slot is already booked' });
        }

        // Create new appointment
        const newAppointment = new Appointment({
            name,
            email,
            phone,
            service,
            message,
            date: appointmentDate,
            timeSlot
        });

        const savedAppointment = await newAppointment.save();
        res.status(201).json(savedAppointment);
    } catch (error) {
        console.error('Error creating appointment:', error);
        res.status(500).json({ message: 'Error creating appointment', error: error.message });
    }
});

// Get all appointments
app.get('/api/appointments', async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({ message: error.message });
    }
});

// Cancel an appointment
app.put('/api/appointments/:id/cancel', async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }
        
        appointment.status = 'cancelled';
        await appointment.save();
        
        res.json({ message: 'Appointment cancelled successfully' });
    } catch (error) {
        console.error('Error cancelling appointment:', error);
        res.status(500).json({ message: error.message });
    }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 