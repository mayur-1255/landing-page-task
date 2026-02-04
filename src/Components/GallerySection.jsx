import React from "react";
import img3 from "../images/img3.png";

const GallerySection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-24">
      <div className="w-[90%] md:w-[85%] mx-auto">

        {/* MOBILE HEADING */}
        <h2 className="block md:hidden text-3xl font-bold text-center text-[#0E204E] mb-6" style={{ fontFamily: 'serif' }}>
          Available Homes
        </h2>

        {/* DESKTOP HEADING */}
        <h2 className="hidden md:block text-4xl lg:text-5xl font-bold text-center text-[#0E204E] mb-6" style={{ fontFamily: 'serif' }}>
          Galleries
        </h2>

        <p className="text-center text-gray-600 text-sm md:text-base mb-12 md:mb-16 max-w-md mx-auto leading-relaxed">
          a community that gives you a taste of happiness, a place you'll love to live and an opportunity to build a home.
        </p>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

          <div className="overflow-hidden">
            <img src={img3} alt="" className="w-full h-[220px] object-cover hover:scale-105 transition duration-500" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default GallerySection;
