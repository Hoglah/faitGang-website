import React from "react";
import "./Hero.css";
import port from "../../assets/port 5.jpg";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp, BsYoutube } from "react-icons/bs";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="left-hero">
        <div className="main-hero">
          <h2>
            Hi I am <span>Fiator</span> Robert
          </h2>
          <h1>AutoCAD Designer</h1>
          <p>
            I bring ideas to life through precise, efficient, and innovative CAD
            design. From architectural layouts to mechanical schematics, I turn
            concepts into reality.
          </p>
        </div>
        <div className="hero-rest">
          <a href="#portfolio" className="btn">
            My Works
          </a>
          <div className="nav-socials">
            <a
              href="https://www.facebook.com/Fiat Gvng(Bod Fiat)/"
              target="_blank"
            >
              <FaFacebook />
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=+233508604122"
              target="_blank"
            >
              <BsWhatsapp />
            </a>
            <a
              href="https://www.youtube.com/channel/UCbNSMZj7X-cwpiW8h3Jgu3A"
              target="_blank"
            >
              <BsYoutube />
            </a>
          </div>
        </div>
      </div>
      <div className="right-hero">
        <img src={port} alt="" />
      </div>
    </section>
  );
};

export default Hero;
