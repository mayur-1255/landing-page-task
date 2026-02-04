import React from "react";
import Rectangle51 from "../images/Rectangle51.png";
import lady1 from "../images/lady1.png";


const FeaturesAndAgentSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-24 space-y-16 md:space-y-32">

      {/* ================= AMAZING FEATURES ================= */}
      <div className="hidden md:grid w-[90%] md:w-[85%] mx-auto grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">

        {/* LEFT IMAGE */}
        <div className="relative">
          <img
            src={Rectangle51}
            alt="Interior"
            className="w-full md:w-[80%] h-[300px] md:h-[420px] object-cover relative z-10"
          />
          <div className="hidden md:block absolute right-3 top-16 w-28 h-48 bg-[#0E204E]"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-blue-900 mb-6 md:mb-8">
            Amazing Features
          </h2>

          <div className="space-y-3 md:space-y-4 text-xs md:text-sm">

            <FeatureItem />
            <FeatureItem />
            <FeatureItem />
            <FeatureItem />
            <FeatureItem />
            <FeatureItem />
            <FeatureItem />
            <FeatureItem />

          </div>
        </div>
      </div>

      {/* ================= BECOME AN AGENT ================= */}
      {/* MOBILE VIEW */}
      <div className="lg:hidden w-full bg-[#0E204E] text-white py-16 px-6">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'serif' }}>
            Become an Agent
          </h2>

          <p className="text-gray-200 text-sm mb-8 leading-relaxed">
            A community that gives you a taste of happiness, a place you'll love to live and an opportunity to build a home.
          </p>

          <button className="bg-white text-[#0E204E] px-8 py-3 text-sm font-semibold shadow-md hover:bg-gray-100 transition">
            Join Now
          </button>
        </div>
      </div>

      {/* DESKTOP VIEW */}
      <div className="hidden lg:grid w-[90%] md:w-[85%] mx-auto grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">

        {/* LEFT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-blue-900 mb-4 md:mb-6">
            Become an Agent
          </h2>

          <p className="text-gray-600 text-xs md:text-sm mb-6 max-w-sm">
            a community that gives you a taste of happiness, a place you'll love
            to live and an opportunity to build a home.
          </p>

          <button className="bg-blue-950 text-white px-6 py-3 text-sm shadow-md hover:bg-blue-900 transition">
            Join Now
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-end">
          <div className="hidden md:block absolute left-3 bottom-16 w-28 h-48 bg-[#0E204E]"></div>
          <img
            src={lady1}
            alt="Agent"
            className="w-full md:w-[80%] h-[300px] md:h-[420px] object-cover relative z-10"
          />
        </div>

      </div>
    </section>
  );
};

const FeatureItem = () => (
  <div className="flex items-center justify-between bg-gray-100 px-3 md:px-4 py-2">
    <p className="text-xs md:text-sm">Lorem ipsum dolor sit amet, consectetur</p>
    <span className="text-blue-900 font-bold">✔</span>
  </div>
);

export default FeaturesAndAgentSection;
