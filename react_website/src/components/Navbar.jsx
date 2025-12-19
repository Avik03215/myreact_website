import { useState } from "react";
import { FiPhone } from "react-icons/fi";
import "./Navbar.css";
import logo from "../assets/logo.png"; // put your logo file here

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Company Logo */}
        <a href="/" className="logo">
          <img src={logo} alt="Company Logo" />
        </a>

        {/* Navigation Links */}
        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="navbar-right">
        <div className="phone">
          <FiPhone className="phone-icon" />
          <span>  </span>
        </div>

        <button className="login-btn">Login</button>
      </div>

        {/* Hamburger Icon */}
        <div
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
