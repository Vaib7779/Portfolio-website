


import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact">

      <div>
        <h2>Contact Me</h2>

        <p>
          Feel free to contact me for job
          opportunities or any queries.
        </p>
      </div>

      <div className="contact-details">

        <p>
          📧 <strong>Email:</strong>{" "}
          <a href="mailto:Vaibhavmedhe611@gmail.com">
            Vaibhavmedhe611@gmail.com
          </a>
        </p>

        <p>
          📩 <strong>Alternative Email:</strong>{" "}
          <a href="mailto:vaibhavmedhe7779@gmail.com">
            vaibhavmedhe7779@gmail.com
          </a>
        </p>

        <p>
          📱 <strong>Phone:</strong>{" "}
          <a href="tel:9130154709">
            9130154709
          </a>
        </p>

        <p>
          📍 <strong>Location:</strong>{" "}
          Pune, Maharashtra
        </p>

        <p>
          🔗 <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/vaibhav-medhe-a5430725b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View LinkedIn Profile
          </a>
        </p>

        <p>
          💻 <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/Vaib7779"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile
          </a>
        </p>

      </div>

    </section>
  );
}

export default Contact;
