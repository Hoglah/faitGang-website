import React from "react";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp, BsYoutube } from "react-icons/bs";
import './Footer.css'

const Footer = () => {
  return (
    <div className="footer">
      <a href="#" className="footer-logo">
        <div className="logo">
          <h2>
            Fiat<span>Gang</span>
          </h2>
        </div>
      </a>

      <ul className="permalinks">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#portfolio">Portfolio</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <div className="footer-socials">
        <a href="https://linkedin.com" target="_blank">
          <FaFacebook />
        </a>
        <a href="https://github.com" target="_blank">
          <BsWhatsapp />
        </a>
        <a href="https://dribble.com" target="_blank">
          <BsYoutube />
        </a>
      </div>

      <div className="footer-copy">
        <small>&copy; HYBA Projects. All rights reseverd.</small>
      </div>
    </div>
  );
};

export default Footer;
