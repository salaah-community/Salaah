import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/logo2.png";
import { motion } from "framer-motion";
import { CgMenuGridR } from "react-icons/cg";
import { IoCloseSharp } from "react-icons/io5";
import { AiOutlineMail } from "react-icons/ai";
import { FiInstagram, FiYoutube, FiLinkedin } from "react-icons/fi";
import "../styles/Navbar.css";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/opportunities", label: "Career Tracks" },
  { to: "/team", label: "Our Team" },
  { to: "/hackathon", label: "HackWithSalaah" },
  { to: "/updates", label: "Updates" },
];

const MOBILE_SECONDARY_LINKS = [
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/events", label: "Our Events" },
  { to: "/opportunities?category=defence", label: "Defence" },
  { to: "/opportunities?category=companies", label: "Corporate" },
  { to: "/opportunities?category=culture", label: "Cultural" },
];

function Navbar() {
  const [click, setClick] = useState(false);
  const handleClick = () => setClick((prev) => !prev);
  const closeMobileMenu = () => setClick(false);

  return (
    <motion.nav
      className="navbar"
      aria-label="Primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="nav-inner">
        <div className="nav-logo-div">
          <Link to="/" onClick={closeMobileMenu} aria-label="Salaah Home">
            <img className="log_img" src={Logo} alt="Salaah - The Mentor Community" />
          </Link>
        </div>

        <ul className={click ? "nav-menu active" : "nav-menu"}>
          {NAV_ITEMS.map((item) => (
            <motion.li
              key={item.to}
              className="nav-item"
              initial={{ opacity: 0.85 }}
              whileHover={{
                scale: 1.08,
                transition: { duration: 0.25 },
              }}
              whileTap={{ scale: 0.95 }}
              whileInView={{ opacity: 1 }}
            >
              <NavLink
                to={item.to}
                className="nav-links"
                onClick={closeMobileMenu}
              >
                {item.label}
              </NavLink>
            </motion.li>
          ))}

          <li className="nav-mobile-extra" aria-hidden={!click}>
            <div className="nav-mobile-divider" />
            <div className="nav-mobile-secondary">
              {MOBILE_SECONDARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav-mobile-sublink"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="nav-mobile-socials">
              <a
                href="mailto:salaah@abes.ac.in"
                aria-label="Email Salaah"
                onClick={closeMobileMenu}
              >
                <AiOutlineMail size={24} />
              </a>
              <a
                href="https://www.instagram.com/salaah_abesec/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salaah Instagram"
                onClick={closeMobileMenu}
              >
                <FiInstagram size={22} />
              </a>
              <a
                href="https://www.youtube.com/@salaah2021"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salaah YouTube"
                onClick={closeMobileMenu}
              >
                <FiYoutube size={22} />
              </a>
              <a
                href="https://www.linkedin.com/company/salaah-the-mentor-community/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salaah LinkedIn"
                onClick={closeMobileMenu}
              >
                <FiLinkedin size={22} />
              </a>
            </div>
          </li>
        </ul>

        <button
          type="button"
          className="menu-icon"
          onClick={handleClick}
          aria-label={click ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={click}
        >
          {click ? <IoCloseSharp /> : <CgMenuGridR />}
        </button>
      </div>
    </motion.nav>
  );
}

export default Navbar;
