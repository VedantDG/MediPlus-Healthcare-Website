import React, { useState, useEffect } from 'react'
import sectionImage from '../images/section-img.png'
import './DifferentServices.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'

const DifferentServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/treatment-rates');
        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }
        const data = await response.json();
        setServices(data);
      } catch (err) {
        setError('Error loading services');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <section id="different-services" className="container appointment improve-your-health">
      <div className="appointment-upper text-center">
        <h2>We Offer Different Services to <br/> Improve your health</h2>
        <p><img src={sectionImage} alt=""/></p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
      </div>
      <div className="appointment-lower pt-5">
        <div className="row g-4">
          {services.map((service) => (
            <div key={service.id} className="col-xl-4">
              <div className="service-box d-flex align-items-start">
                <div className="service-icon me-3">
                  <i className={`fa-solid fa-${getServiceIcon(service.name)}`}></i>
                </div>
                <div className="service-content">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-details">
                    <p><strong>Rate:</strong> ₹{service.rate}</p>
                    <p><strong>Duration:</strong> {service.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Helper function to get appropriate icon for each service
const getServiceIcon = (serviceName) => {
  const icons = {
    'General Treatment': 'tooth',
    'Heart Treatment': 'heart-pulse',
    'Brain Treatment': 'brain',
    'Eye Treatment': 'eye',
    'Lung Treatment': 'lungs',
    'Bone Treatment': 'bone'
  };
  return icons[serviceName] || 'stethoscope';
}

export default DifferentServices
