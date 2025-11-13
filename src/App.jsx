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

export default function App() {
  return (
    <>
      <Navbar />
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

        {/* You can also add other routes like How It Works, etc., here later */}
      </Routes>
    </>
  );
}
