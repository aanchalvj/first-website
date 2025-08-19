import React from "react";

// 🖼️ Local image imports
import natureImg from "../assets/nature.jpg";
import portraitImg from "../assets/portrait.png";
import urbanImg from "../assets/urban.png";
import wildlifeImg from "../assets/wildlife.jpg";
import aerialImg from "../assets/aerial.jpg";

const Portfolio = () => {
  const images = [
    { title: "Nature", img: natureImg },
    { title: "Portraits", img: portraitImg },
    { title: "Urban", img: urbanImg },
    { title: "Wildlife", img: wildlifeImg },
    { title: "Aerial", img: aerialImg },
    { title: "Nature 2", img: natureImg }, // Optional: repeat for longer scroll
    { title: "Urban 2", img: urbanImg },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        My Photography Portfolio
      </h1>

      {/* Auto-scrolling horizontal gallery */}
      <div className="overflow-x-hidden">
        <div className="flex space-x-6 animate-scroll whitespace-nowrap w-max">
          {images.map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] bg-white shadow-md rounded overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-700">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
