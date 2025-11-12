import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import contactImage from "/cpntact us.png"; // Update path if needed
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Base_url } from "../utils/Baseurl";
const ContactUs = () => {
  // ✅ Get user info from Redux
  const { user } = useSelector((state) => state.userLogged);

  // ✅ Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email:"",
    phone:"",
    message: "",
  });

  // ✅ Pre-fill fullName if user exists
  useEffect(() => {
    if (user?.fullName) {
      setFormData((prev) => ({ ...prev, fullName: user.fullName , email:user?.email, phone:user?.phone,}));
    }
  }, [user]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Make POST request to your backend
    const response = await fetch(`${Base_url}/api/contact/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Something went wrong");
    }

    const data = await response.json();
    console.log("Form submitted:", data);

    toast.success("Message Sent Successfully!");

    // Reset form data
    setFormData({
      fullName: user?.fullName || "",
      email: "",
      phone: "",
      message: "",
    });
  } catch (error) {
    console.error("Error submitting form:", error);
    toast.error(error.message || "Failed to send message");
  }
};
  return (
    <section className="bg-[#0a171c] text-white py-20 px-4 font-poppins min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">

        {/* Right: Contact Form & Map */}
        <motion.div
          className="flex-1 space-y-8 w-full max-w-lg"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <form
            className="bg-teal-400 border border-[#1e3642] rounded-xl p-8 space-y-6 shadow-lg"
            onSubmit={handleSubmit}
          >
            <div className="space-y-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-[#1e3642] text-white placeholder-white rounded-lg p-3 focus:outline-none focus:border-teal-400 transition"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-[#1e3642] text-white placeholder-white rounded-lg p-3 focus:outline-none focus:border-teal-400 transition"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-[#1e3642] text-white placeholder-white rounded-lg p-3 focus:outline-none focus:border-teal-400 transition"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-[#1e3642] text-white placeholder-white rounded-lg p-3 focus:outline-none focus:border-teal-400 transition resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gray-800 text-white font-bold py-3 rounded-lg hover:bg-teal-500 transition"
            >
              Send Message
            </button>
          </form>

          {/* Embed Google Map */}
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14012.33823730267!2d77.2789344!3d28.6296456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e44081b717%3A0x9d8908e2ad9cdbbe!2sD-68%2C%20Shakarpur%2C%20Delhi%2C%20110092!5e0!3m2!1sen!2sin!4v1712123456789!5m2!1sen!2sin"
            className="w-full h-64 rounded-lg border-0"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </motion.div>

        {/* Left: Image & Info */}
        <motion.div
          className="flex-1 space-y-6 flex flex-col items-center text-center md:text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={contactImage}
            alt="Contact Illustration"
            className="w-full max-w-sm rounded-lg shadow-lg mb-4"
          />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-400 mb-2">
            Get in Touch
          </h2>
          <p className="text-gray-300 text-lg">
            Have questions, partnership ideas, or want to learn more about our programs? We'd love to hear from you.
          </p>
          <div className="space-y-4 text-base text-gray-400">
            <div>
              <p className="font-semibold text-white">Address</p>
              <p>
                Gajanan Skilltech Limited,
                <br />
                D-68, Second Floor Near Metro Station Pillar No - 50, Shakarpur, Delhi-110092
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">Phone</p>
              <p>+91-88511 75405</p>
            </div>
            <div>
              <p className="font-semibold text-white">Email</p>
              <p>gajananskilltech@gmail.com</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactUs;
