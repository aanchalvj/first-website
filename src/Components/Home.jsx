import React from "react";
import bg from "../assets/bg.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <div className="relative h-[90vh] w-full">
        {/* Background Image */}
        <img
          src={bg}
          alt="bg"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Optional Overlay */}
        <div className="absolute inset-0  bg-opacity-40 z-10"></div>

        {/* Text Content */}
        <section className="relative z-20 flex flex-col items-center justify-center text-center h-full px-4 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">
            Welcome to <span className="text-blue-400">PhotoSnap</span>
          </h1>
          <p className="text-lg md:text-xl max-w-xl text-black font-semibold">
            Capture the world through <span className="text-white">your lens. Explore stunning</span> photography portfolios <span className="text-white">and professional shots.</span>
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            View Portfolio
          </button>
        </section>
      </div>

      {/* Featured Section */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 px-6 pb-10">
        <div className=" p-6 rounded shadow bg-pink-200 transition">
          <h2 className="text-xl font-semibold mb-2">Nature</h2>
          <p>Experience the raw beauty of untouched landscapes.</p>
        </div>
        <div className=" p-6 rounded shadow bg-sky-200 transition">
          <h2 className="text-xl font-semibold mb-2">Portraits</h2>
          <p>Capturing emotions and expressions that tell stories.</p>
        </div>
        <div className=" p-6 rounded shadow bg-green-200 transition">
          <h2 className="text-xl font-semibold mb-2">Urban</h2>
          <p>Lights, architecture, and the energy of city life.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
