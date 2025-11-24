import { Route, Routes } from "react-router";
import React from "react";
import "./App.css";
import Nav from "./components/Nav/Nav";
import Home from "./pages/Home";
import More from "./pages/More";
import Footer from "./components/Footer/footer";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Portfolio from "./components/Portfolio/Portfolio";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
