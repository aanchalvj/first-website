import React, { useEffect } from "react";
import profileImg from "../assets/profile.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 4000,  // 🐢 Slower animation
      once: true,      // Animates only once per scroll
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* 👤 Intro Section */}
      <section
  className="text-center md:text-left flex flex-col md:flex-row items-center gap-10 mt-10"
  data-aos="fade-up" // 👈 AOS fade-in effect from bottom
>
  <img
    src={profileImg}
    alt="Photographer"
    className="w-48 h-48 object-cover rounded-full shadow-md border-4 border-blue-500"
    data-aos="fade-right" // 👈 Image slides in from right
    data-aos-delay="300"
  />
  <div data-aos="fade-left" data-aos-delay="400">
    <h1 className="text-4xl font-bold mb-2">
      Hi, I'm <span className="text-blue-600">Aanchal</span>
    </h1>
    <p className="text-lg text-gray-600 max-w-xl">
      A passionate visual storyteller capturing life, emotions, and
      stories through the lens. Photography is not just what I do — it's
      who I am.
    </p>
    <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
      <a href="/portfolio">View My Work</a>
    </button>
  </div>
</section>


        {/* 🔍 Journey Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold mb-10 text-center">
            📷 My Photography Journey
          </h2>

          <div className="relative border-l-4 border-blue-600 pl-6 ml-3 space-y-10">
            {[
              {
                title: "2018 – The Spark",
                desc: "I picked up my first camera — just a basic DSLR. I began capturing nature and street life, purely out of curiosity.",
              },
              {
                title: "2019 – Learning & Growing",
                desc: "Learned editing tools like Lightroom and Photoshop. Started sharing work on Instagram and got my first paid shoot!",
              },
              {
                title: "2021 – Going Pro",
                desc: "Registered as a freelance photographer. Worked on events, portraits, wildlife projects and travel assignments.",
              },
              {
                title: "Now – Living the Lens Life",
                desc: "Today, I continue to capture powerful visuals, explore new techniques, and collaborate with amazing people around the country.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[10px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white"></div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 🛠️ Skills Section with Animations */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            🧠 Skills & Tools
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-800">
            {[
              { icon: "📷", title: "Camera Gear", desc: "Canon & Sony DSLR / Mirrorless for high-quality shoots." },
              { icon: "🛸", title: "Aerial Photography", desc: "Drone-based top view shots, landscapes, and videos." },
              { icon: "🌆", title: "Field Expertise", desc: "Street, wildlife, and portrait photography projects." },
              { icon: "🎨", title: "Editing Tools", desc: "Adobe Lightroom & Photoshop for retouching & color correction." },
              { icon: "💡", title: "Studio Lighting", desc: "Controlled lighting setups for indoor and model shoots." },
              { icon: "🧪", title: "Post-Processing", desc: "Color grading, exposure balancing, and finishing edits." },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-lg shadow-md hover:shadow-xl transition"
                data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
                data-aos-delay={`${(index + 1) * 200}`}
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 🤝 Contact CTA */}
        <section className="mt-16 bg-blue-100 p-6 rounded-lg shadow text-center">
          <h2 className="text-2xl font-bold mb-2 text-blue-800">
            Let’s Work Together
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            I’m open to freelance work, collaborations, travel assignments, and
            creative projects. Whether you’re planning a shoot or just want to
            connect — I’d love to hear from you.
          </p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            <a href="/contact">Contact Me</a>
          </button>
        </section>
      </div>
    </div>
  );
};

export default About;
