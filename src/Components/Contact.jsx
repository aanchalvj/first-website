import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        {/* 📨 Header */}
        <section className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold mb-4">📩 Get in Touch</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're planning a shoot, want to collaborate, or just have a question —
            I’d love to connect with you!
          </p>
        </section>

        {/* 📬 Contact Form */}
        <form
          className="bg-white shadow-md rounded-lg p-8 space-y-6"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">Message</label>
            <textarea
              placeholder="Write your message..."
              rows="5"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* 📱 Contact Info */}
        <div className="mt-16 text-center text-gray-700" data-aos="fade-up" data-aos-delay="600">
          <h2 className="text-xl font-semibold mb-2">Or reach me at</h2>
          <p>Email: <a href="mailto:aanchal@example.com" className="text-blue-600 hover:underline">aanchal@example.com</a></p>
          <p>Phone: <a href="tel:+919876543210" className="text-blue-600 hover:underline">+91 98765 43210</a></p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="text-blue-500 hover:text-blue-700 text-2xl">📸</a>
            <a href="#" className="text-blue-500 hover:text-blue-700 text-2xl">📷</a>
            <a href="#" className="text-blue-500 hover:text-blue-700 text-2xl">🎥</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
