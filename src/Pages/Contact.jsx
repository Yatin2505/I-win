import React from "react";
import "../Styles/Contact.css";


function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>Phone: +91 9876543210</p>
      <p>Email: support@iwinenterprises.com</p>
      <p>Address: Near Market Road, Your City, India</p>


      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}


export default Contact;