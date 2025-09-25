import React, { useState, useEffect } from 'react';
import './Slider.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Slider = () => {
    const [sliderData, setSliderData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSliderData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/slider-data');
                if (!response.ok) {
                    throw new Error('Failed to fetch slider data');
                }
                const data = await response.json();
                setSliderData(data);
                setLoading(false);
            } catch (err) {
                setError('Error loading slider data');
                setLoading(false);
                console.error(err);
            }
        };

        fetchSliderData();
    }, []);

    const scrollToAppointment = () => {
        const element = document.getElementById('appointment');
        if (element) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    if (loading) return <div className="text-center p-5">Loading...</div>;
    if (error) return <div className="text-center p-5 text-danger">{error}</div>;

    return (
        <div className="slider">
            <div id="carouselExample" className="carousel slide">
                <div className="carousel-inner">
                    {sliderData.map((slide, index) => (
                        <div key={slide.id} className={`carousel-item ${index === 0 ? 'active' : ''} slider-bg`}>
                            <div className="container">
                                <div className="row">
                                    <div className="col-xl-7 col-9 slider-content">
                                        <h1>{slide.title}</h1>
                                        <p>{slide.description}</p>
                                        <button className="btn btn-outline-success button-mediplus" type="button" onClick={scrollToAppointment}>Get Appointment</button>
                                        <button className="btn btn-outline-success button-mediplus learn-more" type="button">Learn More</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
};

export default Slider;
