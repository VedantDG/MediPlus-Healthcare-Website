import React, { useState, useEffect } from 'react'
import sectionImage from '../images/section-img.png'
import contactImage from '../images/contact-img.png'
import './Appointment.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    date: '',
    timeSlot: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const treatments = [
    'General Treatment',
    'Heart Treatment',
    'Brain Treatment',
    'Eye Treatment',
    'Lung Treatment',
    'Bone Treatment'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // If date or service changes, fetch available slots
    if (name === 'date' || name === 'service') {
      if (formData.date && formData.service) {
        fetchAvailableSlots(formData.date, formData.service);
      }
    }
  };

  const fetchAvailableSlots = async (date, treatment) => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`http://localhost:5000/api/appointments/slots?date=${date}&treatment=${treatment}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch available slots');
      }
      
      const data = await response.json();
      setAvailableSlots(data.availableSlots);
      
      // Reset timeSlot if it's no longer available
      if (formData.timeSlot && !data.availableSlots.includes(formData.timeSlot)) {
        setFormData(prev => ({
          ...prev,
          timeSlot: ''
        }));
      }
    } catch (err) {
      setError('Error fetching available slots: ' + err.message);
      console.error(err);
      setAvailableSlots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to book appointment');
      }

      setSuccess('Appointment booked successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        date: '',
        timeSlot: ''
      });
      setAvailableSlots([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container appointment" id="appointment">
      <div className="appointment-upper text-center">
        <h2>We are Ready to Help You. <br/> Book an Appointment</h2>
        <p><img src={sectionImage} alt=""/></p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
      </div>
      <div className="appointment-lower pt-5">
        <div className="row">
          <div className="col-xl-6">
            <form id="appointmentForm" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-xl-6">
                  <div className="mb-3">
                    <input 
                      type="text" 
                      className="form-control" 
                      id="name" 
                      placeholder="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="mb-3">
                    <input 
                      type="email" 
                      className="form-control" 
                      id="email" 
                      placeholder="Email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="mb-3">
                    <input 
                      type="tel" 
                      className="form-control" 
                      id="phone" 
                      placeholder="Phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="mb-3">
                    <select 
                      className="form-select" 
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Treatment</option>
                      {treatments.map(treatment => (
                        <option key={treatment} value={treatment}>
                          {treatment}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="mb-3">
                    <input 
                      type="date" 
                      className="form-control" 
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="mb-3">
                    <select 
                      className="form-select" 
                      id="timeSlot"
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      required
                      disabled={!formData.date || !formData.service || loading || availableSlots.length === 0}
                    >
                      <option value="">Select Time Slot</option>
                      {availableSlots.map((slot, index) => (
                        <option key={index} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-xl-12">
                  <div className="mb-3">
                    <textarea 
                      className="form-control" 
                      id="message" 
                      rows="4" 
                      placeholder="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="col-xl-12">
                  <button 
                    type="submit" 
                    className="btn btn-primary button-mediplus"
                    disabled={loading}
                  >
                    {loading ? 'Booking...' : 'Book Appointment'}
                  </button>
                </div>
                {success && (
                  <div className="col-xl-12 mt-3">
                    <div className="alert alert-success">
                      {success}
                    </div>
                  </div>
                )}
                {error && (
                  <div className="col-xl-12 mt-3">
                    <div className="alert alert-danger">
                      {error}
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>

          <div className="col-xl-1"></div>

          <div className="col-xl-5">
            <img src={contactImage} alt=""/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Appointment
