import Navbar from "./Components/Navbar";
import React from "react";
import About from "./Pages/About";
import "./App.css";
import Home from "./Pages/Home";
import Project from "./Pages/Project";
import Contact from "./Pages/Contact";

function App() {
  return (
  <div>
    <Navbar />
    <Home />
    <About />
    <Project />
    <Contact />
  </div>
  );
}

export default App;