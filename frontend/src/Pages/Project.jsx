
import React from "react";
import "./Project.css";

function Project() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="project-card">
        <h3>GamersHub Website</h3>

        <p className="project-description">
          Developed a full-stack gaming platform that
          enables users to buy and sell gaming IDs
          in a secure environment.
        </p>

        <h4>Key Features</h4>

        <ul>
          <li>Implemented Login and Signup functionality for user authentication.</li>
          <li>Built user profile management features.</li>
          <li>Designed a shopping cart system to manage selected gaming IDs.</li>
          <li>Developed RESTful APIs using Spring Boot for users, profiles, carts and gaming IDs.</li>
          <li>Added functionality to organize and join private PUBG tournament rooms.</li>
          <li>Created a centralized platform for gaming activities and community interaction.</li>
        </ul>

        <h4>Technologies Used</h4>

        <div className="project-tech">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Java</span>
          <span>Spring Boot</span>
          <span>MySQL</span>
        </div>

        <a
          href="https://github.com/Vaib7779/GamerHub-Website"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
        >
          View GitHub Repository →
        </a>
      </div>
    </section>
  );
}

export default Project;
