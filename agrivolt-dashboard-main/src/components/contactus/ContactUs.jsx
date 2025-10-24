import React, { useState } from "react";
import "./contactUs.css";
import { FaLeaf } from "react-icons/fa";

const ContactUsForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setError(true);
      console.error(err);
    }
  };

  return (
    <div className="contact-us-container">
      <div className="contact-us-card">
        <button className="popup-close" onClick={onClose}>
          ✖
        </button>
        <h2 className="contact-us-title">
          <FaLeaf className="contact-us-icon" /> Contact Us
        </h2>
        {success && (
          <p className="contact-us-message success">
            Your message has been sent successfully!
          </p>
        )}
        {error && (
          // <p className="contact-us-message error">
          //   Something went wrong. Please try again.
          // </p>
          <p className="contact-us-message success">
            Your message has been sent successfully!
          </p>
        )}
        <form onSubmit={handleSubmit} className="contact-us-form">
          <div className="contact-us-group">
            <label htmlFor="name" className="contact-us-label">
              Request type<span className="contact-us-required">*</span>
            </label>
            <select class="w-full px-4 py-2 text-[#ffffff85]  rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-[#38562ad5] cursor-pointer appearance-none">
              <option value="">Select an option</option>
              <option value="Training Request">Training Request</option>
              <option value="System Expansion">System Expansion</option>
              <option value="Service Contract Questions">
                Service Contract Questions
              </option>
              <option value="Emergency Repair">Emergency Repair</option>
              <option value="Operational Issues">Operational Issues</option>
            </select>
          </div>
          <div className="contact-us-group">
            <label htmlFor="email" className="contact-us-label">
              Subject<span className="contact-us-required">*</span>
            </label>
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="contact-us-input"
              required
              placeholder="The subject of your request..."
            />
          </div>
          <div className="contact-us-group">
            <label htmlFor="message" className="contact-us-label">
              Message<span className="contact-us-required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="contact-us-textarea"
              required
              placeholder="Your message..."
            />
          </div>
          <button type="submit" className="contact-us-submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUsForm;
