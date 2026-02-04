import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import img2 from "../images/img2.png";

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-24">
      <div className="w-[90%] md:w-[85%] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">

          {/* DESKTOP TITLE - Takes 3 columns */}
          <div className="hidden lg:block lg:col-span-3 text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0E204E] leading-tight" style={{ fontFamily: 'serif' }}>
              About<br />
              Pineapple<br />
              Island
            </h2>
          </div>

          {/* MOBILE TITLE - Centered on top */}
          <div className="lg:hidden text-center mb-6">
            <h2 className="text-3xl font-bold text-[#0E204E] leading-tight" style={{ fontFamily: 'serif' }}>
              About<br />
              Pineapple Island
            </h2>
          </div>

          {/* MERGED CONTAINER - Desktop view */}
          <div className="hidden lg:flex lg:col-span-9 flex-col lg:flex-row shadow-2xl">

            {/* IMAGE SECTION */}
            <div className="relative lg:w-[60%]">
              <img
                src={img2}
                alt="Community Homes"
                className="w-full h-[280px] md:h-[350px] lg:h-full object-cover"
              />

              {/* Slider Arrows */}
              <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition">
                <ChevronLeft size={20} className="text-gray-700" />
              </button>
              <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition">
                <ChevronRight size={20} className="text-gray-700" />
              </button>
            </div>

            {/* TEXT SECTION */}
            <div className="lg:w-[40%] bg-[#0E204E] text-white p-8 md:p-12 flex items-center">
              <p className="text-sm md:text-base leading-relaxed text-gray-200">
                Pineapple Island is the most sought-after community in Ibadan that values and puts the needs of their clients first. It is a territory with loft complexes that creates a country life and homely feeling that is integrated with industrial development. A perfect, professional built abode that gives you the true taste of beauty and happiness.
              </p>
            </div>

          </div>

          {/* MOBILE VIEW - Image with text overlay */}
          <div className="lg:hidden relative w-full">
            <img
              src={img2}
              alt="Community Homes"
              className="w-full h-[480px] object-cover"
            />

            {/* Dark overlay with text */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black/60 flex items-center justify-center px-6">
              <p className="text-white text-center text-base leading-relaxed max-w-md">
                Pineapple Island is the most sought-after community in Ibadan that values and puts the needs of their clients first. It is a territory with loft complexes that creates a country life and homely feeling that is integrated with industrial development. A perfect, professional built abode that gives you the true taste of beauty and happiness.
              </p>
            </div>

            {/* Slider Arrows */}
            <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition z-10">
              <ChevronLeft size={20} className="text-gray-700" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition z-10">
              <ChevronRight size={20} className="text-gray-700" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
