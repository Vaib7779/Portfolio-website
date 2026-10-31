
import React from "react";
import "./Home.css";
function Home() {
  return (
    <section id="home">

      <div className="home-content">

<h1>
  Hi,
  <br />
  I'm <span className="highlight">V</span>aibhav Medhe,
  <br />
  <span className="home-title-role">
    Java Full Stack Developer
  </span>
</h1>

       

        <p className="home-role">
          Java Developer / Spring Boot / React
        </p>

        <a href="#contact" className="home-button">
          Contact me!
        </a>

      </div>

      <span className="scroll-text">
        Scroll Down ↓
      </span>

    </section>
  );
}

export default Home;
