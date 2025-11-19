import { useState, useEffect } from 'react';
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Display from "./components/Display";
import DayLight from "./components/DayLight";
import HowItWorks from "./components/HowItWorks";
import Fund from "./components/Fund";
import Choose from "./components/Choose";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import Register from "./pages/Register";
import Solutions from "./components/Solutions";
import BitcoinDonation from "./components/BitcoinDonation";

export default function App() {
  const [showBitcoinModal, setShowBitcoinModal] = useState(false);

  // Show Bitcoin modal only on homepage
  useEffect(() => {
    const isHomePage = window.location.pathname === '/';
    
    if (isHomePage) {
      // Show modal after a short delay for better UX
      const timer = setTimeout(() => {
        setShowBitcoinModal(true);
      }, 1500);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCloseModal = () => {
    setShowBitcoinModal(false);
  };

  return (
    <>
      <Navbar />
      {showBitcoinModal && <BitcoinDonation onClose={handleCloseModal} />}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Display />
              <DayLight />
              <HowItWorks />
              <Fund />
              <Choose />
              <Footer />
            </>
          }
        />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}