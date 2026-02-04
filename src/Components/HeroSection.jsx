import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import img1 from "../images/img1.png";


const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white font-sans">

      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center px-4 md:px-10 py-6">
        <h1 className="text-xl md:text-2xl font-semibold text[#0E204E] leading-tight">
          Pineapple <br /> Island
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
          <li className="hover:text-blue-900 cursor-pointer">About Us</li>
          <li className="hover:text-blue-900 cursor-pointer">What we do</li>
          <li className="hover:text-blue-900 cursor-pointer">Project</li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#0E204E] text-white px-5 py-2 rounded-md shadow-md hover:bg-blue-800 transition">
          Get in Touch
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#0E204E]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            <li className="hover:text-blue-900 cursor-pointer">About Us</li>
            <li className="hover:text-blue-900 cursor-pointer">What we do</li>
            <li className="hover:text-blue-900 cursor-pointer">Project</li>
          </ul>
        </div>
      )}

      {/* ================= HERO SECTION ================= */}
      <section className="relative flex items-center justify-center mt-6 px-0 md:px-0">

        {/* Container for Image and Overlay */}
        <div className="relative w-[90%] md:w-[90%] lg:w-[85%] mx-auto">

          {/* Background Image */}
          <img
            src={img1}
            alt="Modern House"
            className="w-full h-[600px] md:h-[450px] lg:h-[500px] object-cover"
          />

          {/* White Diagonal Bottom Shape */}
          <div className="absolute bottom-0 right-0 w-full h-20 md:h-28 bg-white clip-diagonal"></div>

          {/* Mobile Overlay - Center aligned on image */}
          <div className="md:hidden absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <h2 className="text-3xl font-bold leading-tight mb-4" style={{ fontFamily: 'serif', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              Pineapple Island:<br />
              GenZ and Millenial Abode
            </h2>
            <p className="text-sm text-white leading-relaxed mb-6 max-w-md" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
              a community that gives you a taste of happiness, a place you'll love to live and an opportunity to build a home.
            </p>
            <button className="bg-white text-[#0E204E] px-8 py-3 rounded-md font-semibold shadow-lg hover:bg-gray-100 transition">
              Get in Touch
            </button>
          </div>

          {/* Desktop Overlay Box - Left aligned */}
          <div className="hidden md:block absolute left-5 md:left-[-5%] top-1/2 -translate-y-1/2 bg-[#0E204E] text-white p-6 md:p-12 w-[85%] sm:w-[65%] md:w-[450px] lg:w-[480px] shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3 md:mb-5" style={{ fontFamily: 'serif' }}>
              Pineapple Island:<br />
              GenZ and Millenial<br />
              Abode
            </h2>
            <p className="text-xs md:text-sm lg:text-base text-gray-200 leading-relaxed">
              a community that gives you a taste of happiness, a place you'll love to live and an opportunity to build a home.
            </p>
          </div>

        </div>

      </section>
    </div>
  );
};

export default HeroSection;
