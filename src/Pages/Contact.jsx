import React from "react";
import "../css/Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <h1 className="page-title">Contact Us</h1>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form">
          <h3>Send us a message</h3>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>

        {/* Google Map */}
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58746.97095505536!2d72.49085442167971!3d23.035310200000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e855610747de5%3A0x36ab6b78b4aa1330!2sMETAL%20BOX%20office!5e0!3m2!1sen!2sin!4v1763293462415!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location"
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Contact;
