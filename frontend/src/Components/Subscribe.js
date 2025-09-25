import React from 'react'
import './Subscribe.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Subscribe = () => {
  return (
    <div className="newsletter" id="subscribe">
      <div className="container">
        <div className="row">
          <div className="col-xl-5">
            <h2 className="pb-2">Subscribe for Newsletter</h2>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem quia iusto ut consectetur voluptate itaque
              neque.
            </p>
          </div>

          <div className="col-xl-1">

          </div>

          <div className="col-xl-6 pt-3">
            <form className="row row-cols-lg-auto g-3 align-items-center">
              <div className="col-12">

                <div className="input-group">
                  <input type="text" className="form-control newsletter-text" id="inlineFormInputGroupUsername"
                    placeholder="Enter Your Email Address"/>

                  <button type="submit" className="btn btn-primary ms-3">Subscribe</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Subscribe
