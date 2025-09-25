import React from 'react'
import slider2Image1 from '../images/pf1.jpg'
import slider2Image2 from '../images/pf2.jpg'
import slider2Image3 from '../images/pf3.jpg'
import slider2Image4 from '../images/pf4.jpg'
import sectionImage from '../images/section-img.png'
import './CleanlinessRules.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

const CleanlinessRules = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div>
      <section className="container appointment improve-your-health">
        <div className="appointment-upper text-center">
          <h2>We Maintain Cleanliness Rules Inside <br/> Our Hospital</h2>
          <p><img src={sectionImage} alt=""/></p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
        </div>
      </section>

      <div className="container cleanliness-slider">
        <Slider {...settings}>
          <div className="text-center">
            <img src={slider2Image1} className="img-fluid" alt=""/>
          </div>
          <div className="text-center">
            <img src={slider2Image2} className="img-fluid" alt=""/>
          </div>
          <div className="text-center">
            <img src={slider2Image3} className="img-fluid" alt=""/>
          </div>
          <div className="text-center">
            <img src={slider2Image4} className="img-fluid" alt=""/>
          </div>
        </Slider>
      </div>
    </div>
  )
}

export default CleanlinessRules
