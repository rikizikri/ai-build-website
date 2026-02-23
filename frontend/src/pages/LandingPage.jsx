import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import MenuSection from "../components/MenuSection";
import ReviewsSection from "../components/ReviewsSection";
import ReservationSection from "../components/ReservationSection";
import Footer from "../components/Footer";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const LandingPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        // Seed data first
        await axios.post(`${API}/seed`);
        // Then fetch menu
        const response = await axios.get(`${API}/menu`);
        setMenuItems(response.data);
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#121212]"
    >
      <Navbar />
      <HeroSection />
      <MenuSection menuItems={menuItems} loading={loading} />
      <ReviewsSection />
      <ReservationSection />
      <Footer />
    </motion.div>
  );
};

export default LandingPage;
