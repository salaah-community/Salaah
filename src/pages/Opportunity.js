import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/Opportunity.css";
import CareerTrack from "../components/careerTrack/CareerTrack.jsx";


const Opportunity = () => {
  return (
    <div>
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.6, 0.01, -0.05, 0.9], duration: 0.9 }}
      >
        <div className="ct-page-container container-top cards-top-head">
          <h1
            className="Ultrabold comp"
            style={{ marginTop: "1rem", marginBottom: "3.5rem" }}
          >
            Opportunities
          </h1>
          <CareerTrack />
        </div>
      </motion.div>
      <br /><br />
      <hr style={{ width: '80vw', margin: 'auto' }} />
      <Footer />
    </div>
  );
};

export default Opportunity;
