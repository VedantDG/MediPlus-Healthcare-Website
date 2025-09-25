import React, { useState, useEffect } from 'react'
import sectionImage from '../images/section-img.png'
import './MedicalNews.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'

const MedicalNews = () => {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/treatment-rates');
        if (!response.ok) {
          throw new Error('Failed to fetch treatment rates');
        }
        const data = await response.json();
        setTreatments(data);
      } catch (err) {
        setError('Error loading treatment rates');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTreatments();
  }, []);

  const getServiceIcon = (serviceName) => {
    switch(serviceName.toLowerCase()) {
      case 'general treatment':
        return 'fa-solid fa-stethoscope';
      case 'heart treatment':
        return 'fa-solid fa-heart';
      case 'brain treatment':
        return 'fa-solid fa-brain';
      case 'eye treatment':
        return 'fa-solid fa-eye';
      case 'lung treatment':
        return 'fa-solid fa-lungs';
      case 'bone treatment':
        return 'fa-solid fa-bone';
      default:
        return 'fa-solid fa-stethoscope';
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="best-treatment-main-box">
      <section className="container appointment best-treatment">
        <div className="appointment-upper text-center">
          <h2 className="pb-2">We Offer Different Surgeries to <br/>
          Improve your Life.</h2>
          <p><img src={sectionImage} alt=""/></p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
        </div>
        <div className="appointment-lower pt-5">
          <div className="row">
            {treatments.map((treatment, index) => (
              <div key={treatment.id} className="col-xl-4 best-treatment-box">
                <div className="card">
                  <div className="card-body">
                    <div className="text-center">
                      <p className="icon"> <i className={getServiceIcon(treatment.name)}></i></p>
                      <h5 className="card-title">{treatment.name}</h5>
                      <p className="per-visit">${treatment.rate} <span>/Per Visit</span></p>
                    </div>
                    
                    <ul className="nav flex-column pb-3 pt-3">
                      <li className="nav-item">
                        <a className="nav-link" href="#">{treatment.description}</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">Duration: {treatment.duration}</a>
                      </li>
                    </ul>
                    <div className="text-center pt-5 pb-5">
                      <button className="btn-medical">Book Now</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MedicalNews;
