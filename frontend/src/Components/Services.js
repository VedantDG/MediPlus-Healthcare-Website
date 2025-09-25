import React from 'react'
import './Services.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'  
import sectionimage from '../images/section-img.png'
import sideimage from '../images/video-bg.jpg'

const Services = () => {
  return (
    <section className="container appointment improve-your-health">
    <div className="appointment-upper text-center">
      <h2>We Offer Different Services to <br/> Improve your health</h2>
      <p><img src={sectionimage} alt=""/></p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
    </div>
    
    <div className="container pt-5 pb-5 your-health">
      <div className="row">
        <div className="col-xl-6">
          <div className="row">
            <h2 className="border-bottom border-danger border-2 pb-2"> Who We ARE</h2>
            <div className="col-xl-6">
              <ul className="nav flex-column">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">Lorem ipsum dolor</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Lorem, ipsum dolor.</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Lorem, ipsum dolor.</a>
                </li>
              </ul>
              
            </div>
            <div className="col-xl-6">
              <ul className="nav flex-column">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">Lorem, ipsum dolor.</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Lorem, ipsum dolor.</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Lorem, ipsum dolor.</a>
                </li>
              </ul>
            </div>
          </div>
          
        </div>
        <div className="col-xl-6">
          <img src={sideimage} alt=""/>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Services
