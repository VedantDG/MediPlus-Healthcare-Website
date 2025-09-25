import React from 'react'
import './Emergency.css'

const Emergency = () => {
  return (
    <section className="emergency-medical">
    <div className="emergency-medical-div text-center pt-5 pb-5">
      <div className="emergency-medical-div-inner">
        <h2 className="pt-5 pb-3"> Do you need Emergency Medical Care? <br/> Call @123456789</h2>
        <p className="pt-3"> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto non nihil quos, similique ullam, alias blanditiis voluptate praesentium ducimus, nobis nostrum odit ipsam incidunt dolorum assumenda dolor? Omnis, facilis in.</p>
        <p className="pt-3 pb-5">
          <button className="contact-now me-3"> Contact Now</button>
          <button className="learn-more-1">Learn More</button>
        </p>
      </div>
    </div>

  </section>
  )
}

export default Emergency
