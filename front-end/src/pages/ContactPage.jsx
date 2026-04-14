import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { FaLinkedin, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import siteConfig from "../config/siteConfig";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ContactPage = () => {
  const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${apiBaseUrl}/api/contact`, formData);
      setMessage({ text: "Message sent successfully!", type: "success" });
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage({ text: "Failed to send message. Please try again.", type: "error" });

      setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
    }
  };

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="text-4xl font-bold text-center mb-6 text-gray-800" variants={itemVariants}>
        Contact Us
      </motion.h1>
      <motion.p className="text-lg text-gray-600 text-center mb-12" variants={itemVariants}>
        Reach out to {siteConfig.owner.fullName} for collaboration, project discussions, or learning opportunities.
      </motion.p>

      {message.text && (
        <motion.div
          className={`p-4 mb-6 rounded-lg ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          variants={itemVariants}
        >
          {message.text}
        </motion.div>
      )}

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Send a Message</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Your message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            Send Message
          </button>
        </form>
      </motion.section>

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Contact Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <FaMapMarkerAlt className="text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Address</h3>
            </div>
            <p className="text-gray-600">{siteConfig.owner.address}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <FaPhoneAlt className="text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Phone</h3>
            </div>
            <p className="text-gray-600">{siteConfig.owner.phone}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <FaEnvelope className="text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Email</h3>
            </div>
            <p className="text-gray-600 break-all">{siteConfig.owner.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Professional Profile</h3>
            <a
              href={siteConfig.owner.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:underline"
            >
              <FaLinkedin />
              View LinkedIn
            </a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Based In</h3>
            <p className="text-gray-600">{siteConfig.owner.location}</p>
            <p className="text-gray-500 mt-2">Available for backend development opportunities and collaborations.</p>
          </div>
        </div>
      </motion.section>

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">My Location</h2>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <iframe
            title="Google Maps Location"
            src={siteConfig.owner.mapEmbedUrl}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </motion.section>

      <motion.footer className="text-center border-t border-gray-200 pt-8 mt-12" variants={itemVariants}>
        <p className="text-gray-600">© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
      </motion.footer>
    </motion.div>
  );
};

export default ContactPage;
