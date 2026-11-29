import React, { useState } from 'react';
import "../Assests/Contact.css";

const Contact=() =>{
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="main-content">
      <h2>Contact Us</h2>
      {submitted ? (
        <p className="card">Thank you! Your message has been sent.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="4" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      )}
    </div>
    
  );
}

<div className="contact-info">
<h2>Support Info</h2>
<ul>
 <li><strong>Email:</strong> support@dronline.health</li>
 <li><strong>Phone:</strong> +961 7 123 456</li>
<li><strong>Hours:</strong> Mon – Sat, 9:00 AM – 6:00 PM</li>
 </ul>
 </div>





export default Contact;