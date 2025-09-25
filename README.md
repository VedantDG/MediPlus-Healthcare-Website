# MediPlus Healthcare Website

A comprehensive healthcare website built with React frontend and Node.js backend, designed to provide medical services information and appointment booking functionality.

## Project Overview

MediPlus is a modern healthcare website that offers:
- Medical services information and pricing
- Doctor appointment booking system
- Emergency medical care contact
- Medical news and updates
- Hospital cleanliness standards showcase
- Newsletter subscription

## Technology Stack

### Frontend
- **React 19.1.0** - Modern React with latest features
- **React Bootstrap 2.10.9** - UI component library
- **React Router DOM 7.5.0** - Client-side routing
- **Axios 1.8.4** - HTTP client for API calls
- **React Slick 0.30.3** - Carousel/slider component
- **Font Awesome 6.7.2** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js 4.18.2** - Web framework
- **MongoDB** - Database
- **Mongoose 7.0.3** - MongoDB object modeling
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 16.0.3** - Environment variable management

## Project Structure

```
mediplus-project/
├── backend/
│   ├── controllers/
│   │   └── appointmentController.js
│   ├── data/
│   │   ├── sliderData.js
│   │   └── treatmentRates.js
│   ├── models/
│   │   └── Appointment.js
│   ├── routes/
│   │   └── appointmentRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   └── mediplus/
│       ├── public/
│       ├── src/
│       │   ├── Components/
│       │   │   ├── Appointment.js
│       │   │   ├── AppointmentTable.js
│       │   │   ├── CleanlinessRules.js
│       │   │   ├── DifferentServices.js
│       │   │   ├── Emergency.js
│       │   │   ├── Footer.js
│       │   │   ├── Header.js
│       │   │   ├── MedicalNews.js
│       │   │   ├── Services.js
│       │   │   ├── Slider.js
│       │   │   └── Subscribe.js
│       │   ├── images/
│       │   ├── App.js
│       │   └── index.js
│       └── package.json
├── index.html
├── style.css
└── package.json
```

## Features

### Frontend Features
- **Responsive Design** - Mobile-first approach with Bootstrap
- **Interactive Slider** - Hero section with carousel functionality
- **Service Showcase** - Medical services with pricing information
- **Appointment Booking** - Form-based appointment scheduling
- **Emergency Contact** - Quick access to emergency medical care
- **Medical News** - Latest healthcare updates and articles
- **Newsletter Subscription** - Email subscription for updates
- **Hospital Gallery** - Cleanliness standards and facility showcase

### Backend Features
- **RESTful API** - Well-structured API endpoints
- **MongoDB Integration** - Persistent data storage
- **Appointment Management** - CRUD operations for appointments
- **Time Slot Management** - Dynamic availability checking
- **Data Validation** - Input validation and error handling
- **CORS Support** - Cross-origin request handling

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/mediplus
PORT=5000
```

4. Start the backend server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/mediplus
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Static HTML Setup (Alternative)

If you prefer to run the static HTML version:

1. Install Bootstrap dependencies:
```bash
npm install
```

2. Open `index.html` in your web browser or serve it using a local server.

## API Endpoints

### Appointment Management
- `POST /api/appointments` - Create a new appointment
- `GET /api/appointments` - Get all appointments
- `PUT /api/appointments/:id/cancel` - Cancel an appointment
- `GET /api/appointments/slots` - Get available time slots

### Static Data
- `GET /api/slider-data` - Get slider content data
- `GET /api/treatment-rates` - Get treatment pricing information

## Database Schema

### Appointment Model
```javascript
{
  name: String (required),
  email: String (required),
  phone: String (required),
  service: String (required),
  message: String (required),
  date: Date (required),
  timeSlot: String (required),
  status: String (enum: ['pending', 'confirmed', 'cancelled'])
}
```

## Usage

### Booking an Appointment
1. Navigate to the appointment section
2. Fill in the required information (name, email, phone, date, message)
3. Select an available time slot
4. Submit the form
5. Receive confirmation

### Viewing Services
- Browse through different medical services
- Check pricing information
- Learn about treatment options

### Emergency Contact
- Use the emergency section for urgent medical needs
- Contact information is prominently displayed

## Development

### Adding New Features
1. Create new components in `frontend/mediplus/src/Components/`
2. Add corresponding routes in the backend
3. Update the database schema if needed
4. Test thoroughly before deployment

### Styling
- Custom CSS is in `style.css` for the static version
- Component-specific styles are in individual CSS files
- Bootstrap classes are used for responsive design

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Contact

For questions or support, please contact:
- Email: vdgawande2005@gmail.com
- Phone: +91-9820098200

## Future Enhancements

- User authentication and profiles
- Doctor management system
- Payment integration
- Real-time notifications
- Mobile app development
- Multi-language support
