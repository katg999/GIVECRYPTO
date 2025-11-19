import { useState, useEffect } from 'react';
import { Routes, Route } from "react-router-dom"; // Remove BrowserRouter import
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/toaster";
import { SonnerToaster } from "./components/ui/sonner";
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
import ForNgos from "./pages/ForNgos";
import ForDonors from "./pages/ForDonors";
import Resources from "./pages/Resources";
import About from "./pages/About";

export default function App() {
  const [showBitcoinModal, setShowBitcoinModal] = useState(false);

  // Show Bitcoin modal only on homepage
  useEffect(() => {
    const isHomePage = window.location.pathname === '/';
    
    if (isHomePage) {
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
    <TooltipProvider>
      <Toaster />
      <SonnerToaster />
      {/* Remove BrowserRouter wrapper - it's already in main.jsx */}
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
        <Route path="/for-ngos" element={<ForNgos />} />
        <Route path="/for-donors" element={<ForDonors />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </TooltipProvider>
  );
}