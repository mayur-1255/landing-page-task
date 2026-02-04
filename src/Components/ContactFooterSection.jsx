import React from "react";

const ContactFooterSection = () => {
  return (
    <section className="w-full bg-white">

      {/* ================= CONTACT FORM ================= */}
      <div className="w-[90%] md:w-[85%] max-w-md mx-auto text-center py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E204E] mb-4" style={{ fontFamily: 'serif' }}>
          Stay In Touch
        </h2>
        <p className="text-gray-500 text-sm mb-10 leading-relaxed">
          If you are interested in finding out more about The Discovery Village, leave a message
        </p>

        <div className="space-y-6">
          <input
            type="text"
            placeholder="Name"
            className="w-full border-b border-gray-300 pb-3 outline-none text-sm text-gray-700 placeholder-gray-400 focus:border-gray-500 transition"
          />
          <input
            type="text"
            placeholder="Phone No"
            className="w-full border-b border-gray-300 pb-3 outline-none text-sm text-gray-700 placeholder-gray-400 focus:border-gray-500 transition"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border-b border-gray-300 pb-3 outline-none text-sm text-gray-700 placeholder-gray-400 focus:border-gray-500 transition"
          />
          <textarea
            placeholder="Message"
            rows="5"
            className="w-full border border-gray-300 p-4 outline-none text-sm text-gray-700 placeholder-gray-400 focus:border-gray-500 transition resize-none"
          ></textarea>

          <button className="bg-[#0E204E] text-white px-10 py-3 mt-4 hover:bg-blue-900 transition text-sm font-medium">
            Send
          </button>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="bg-[#0E204E] text-white py-8 text-center">
        <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ fontFamily: 'serif' }}>
          Pineapple Island
        </h3>
        <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
          <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[10px]">©</span>
          Copyright 2021. Galveston All Rights Reserved
        </p>
      </div>
    </section>
  );
};

export default ContactFooterSection;
