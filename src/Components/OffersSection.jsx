import React from "react";
import Rectangle7 from "../images/Rectangle7.png";
import Rectangle20 from "../images/Rectangle20.png";


import {
  TreePine,
  Wifi,
  Banknote,
  Settings,
  Shield,
  Lightbulb,
} from "lucide-react";

const OffersSection = () => {
  return (
    <>
      {/* MOBILE VIEW */}
      <section className="lg:hidden w-full bg-white py-12">
        <div className="w-[90%] mx-auto">

          {/* MOBILE TITLE */}
          <h2 className="text-3xl font-bold text-center text-[#0E204E] mb-8" style={{ fontFamily: 'serif' }}>
            Pineapple Island Offers
          </h2>

          {/* MOBILE IMAGE AND FEATURES CONTAINER */}
          <div className="relative">
            {/* MOBILE IMAGE */}
            <img
              src={Rectangle7}
              alt="Modern Home"
              className="w-full h-[400px] object-cover"
            />

            {/* MOBILE FEATURES BOX - Dark Navy - Overlapping bottom of image */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#0E204E] text-white px-4 py-6">
              <div className="grid grid-cols-3 gap-4">
                <Feature icon={<TreePine size={24} />} label="Eco Friendly" mobile={true} />
                <Feature icon={<Wifi size={24} />} label="Smart Homes" mobile={true} />
                <Feature icon={<Banknote size={24} />} label="Good Rates" mobile={true} />
                <Feature icon={<Settings size={24} />} label="Serviced Apartment" mobile={true} />
                <Feature icon={<Shield size={24} />} label="Private Security" mobile={true} />
                <Feature icon={<Lightbulb size={24} />} label="24/7 Electricity" mobile={true} />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* DESKTOP VIEW */}
      <section className="hidden lg:block w-full bg-white py-12 md:py-24">
        <div className="w-[90%] md:w-[85%] mx-auto">

          {/* HEADING */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center text-blue-900 mb-12 md:mb-20">
            What Pineapple Land Offers
          </h2>

          {/* TOP ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-16 mb-12 md:mb-20">

            {/* LEFT IMAGE WITH NAVY BLOCK */}
            <div className="relative">
              <img
                src={Rectangle7}
                alt="Modern Home"
                className="w-full md:w-[80%] h-[250px] md:h-[300px] object-cover relative z-10"
              />
              <div className="hidden md:block absolute right-11 top-10 w-28 h-48 bg-[#0E204E]"></div>
            </div>

            {/* RIGHT FEATURES */}
            <div className="flex flex-wrap justify-center md:justify-around gap-6 md:gap-4 text-blue-900">
              <Feature icon={<TreePine size={32} />} label="Eco Friendly" />
              <Feature icon={<Wifi size={32} />} label="Smart Homes" />
              <Feature icon={<Banknote size={32} />} label="Good Rates" />
            </div>
          </div>

          {/* BOTTOM ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-16">

            {/* LEFT FEATURES (on mobile, shows second) */}
            <div className="flex flex-wrap justify-center md:justify-around gap-10 md:gap-4 text-blue-900 order-2 md:order-1">
              <Feature icon={<Settings size={32} />} label="Serviced Apartment" />
              <Feature icon={<Shield size={32} />} label="Private Security" />
              <Feature icon={<Lightbulb size={32} />} label="24/7 Electricity" />
            </div>

            {/* RIGHT IMAGE WITH NAVY BLOCK (on mobile, shows first) */}
            <div className="relative flex justify-end order-1 md:order-2">
              <div className="hidden md:block absolute left-11 bottom-10 w-28 h-48 bg-blue-950"></div>
              <img
                src={Rectangle20}
                alt="Community View"
                className="w-full md:w-[80%] h-[250px] md:h-[300px] object-cover relative z-10"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

const Feature = ({ icon, label, mobile = false }) => (
  <div className={`flex flex-col items-center gap-2 text-center ${mobile ? 'text-white' : 'text-blue-900'}`}>
    <div>{icon}</div>
    <p className="text-xs font-medium">{label}</p>
  </div>
);

export default OffersSection;
