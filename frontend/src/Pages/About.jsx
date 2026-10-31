
import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about">

      <h2>About Me</h2>

      <div className="about-intro">
        <p>
          I am a Full Stack Java Developer with strong expertise in Java,
          Spring Boot, HTML, CSS, React.js, and Advanced Web Design.
          I have experience in developing web applications with a focus
          on both frontend and backend development.

          I am also familiar with Java software testing, Angular, MongoDB,
          AWS Essentials, and basic DevOps practices. I am passionate
          about building scalable, secure, and efficient applications
          while continuously improving my technical skills.
        </p>
      </div>

      <div className="about-skills">
        <h3>Technical Skills</h3>

        <div className="skills-container">
          <div className="skill-card">Java</div>
          <div className="skill-card">Spring Boot</div>
          <div className="skill-card">React.js</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">MySQL</div>
        
        </div>
      </div>

    </section>
  );
}

export default About;
