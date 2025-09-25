import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Slider from './Components/Slider';
import Services from './Components/Services';
import Emergency from './Components/Emergency';
import CleanlinessRules from './Components/CleanlinessRules';
import DifferentServices from './Components/DifferentServices';
import MedicalNews from './Components/MedicalNews';
import Appointment from './Components/Appointment';
import Subscribe from './Components/Subscribe';
import Footer from './Components/Footer';
import AppointmentTable from './Components/AppointmentTable';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Slider />
              <Services />
              <Emergency />
              <CleanlinessRules />
              <DifferentServices />
              <MedicalNews />
              <Appointment />
              <Subscribe />
            </>
          } />
          <Route path="/appointments" element={<AppointmentTable />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
