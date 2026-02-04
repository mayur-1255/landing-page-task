import React from "react";
import img3 from "../images/img3.png";

const WhyChooseSection = () => {
  return (
    <>
      {/* MOBILE VIEW - White background with stacked layout */}
      <section className="lg:hidden bg-white py-12 px-6">
        <div className="max-w-md mx-auto">
          {/* MOBILE TITLE */}
          <h2 className="text-3xl font-bold text-[#0E204E] text-center leading-tight mb-6" style={{ fontFamily: 'serif' }}>
            Why Choose<br />
            Pineapple Island
          </h2>

          {/* MOBILE TEXT */}
          <p className="text-gray-600 text-center text-sm leading-relaxed mb-6">
            Pineapple Island is the most sought-after community in Ibadan that values and puts the needs of their clients first. It is a territory with loft complexes that creates a country life and homely feeling that is integrated with industrial development. A perfect, professional built abode that gives you the true taste of beauty and happiness.
          </p>

          {/* MOBILE IMAGE */}
          <img
            src={img3}
            alt="Interior Design"
            className="w-full h-[280px] object-cover"
          />
        </div>
      </section>

      {/* DESKTOP VIEW - Dark blue background with side-by-side layout */}
      <section className="hidden lg:block relative bg-[#0a1e4a] text-white py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-center max-w-7xl mx-auto">

            {/* LEFT TITLE - Takes 3 columns */}
            <div className="lg:col-span-3 text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'serif' }}>
                Why<br />
                Choose<br />
                Pineapple<br />
                Island
              </h2>
            </div>

            {/* MERGED WHITE CONTAINER - Takes 9 columns */}
            <div className="lg:col-span-9 bg-white shadow-2xl flex flex-col lg:flex-row">
              {/* TEXT CONTENT */}
              <div className="lg:w-[45%] p-8 md:p-12 text-gray-700">
                <p className="text-sm md:text-base leading-relaxed">
                  Pineapple Island is the most sought-after community in Ibadan that values and puts the needs of their clients first. It is a territory with loft complexes that creates a country life and homely feeling that is integrated with industrial development. A perfect, professional built abode that gives you the true taste of beauty and happiness.
                </p>
              </div>

              {/* IMAGE */}
              <div className="lg:w-[55%]">
                <img
                  src={img3}
                  alt="Interior Design"
                  className="w-full h-[280px] md:h-[350px] lg:h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseSection;
