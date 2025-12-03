import React from "react";
import imgEgg from "../assets/desktop/image-transform.jpg";

function Transform() {
  return (
   <section className="grid grid-cols-1 md:grid-cols-2 w-full">

  
  <img 
    src={imgEgg} 
    className="w-full h-[350px] md:h-[550px] object-cover order-1 md:order-2"
  />

 
  <div className="p-[40px] md:p-[60px] bg-white flex flex-col justify-center order-2 md:order-1 text-center md:text-left">
    <h2
      className="text-gray-700 text-[26px] md:text-[28px] font-bold mb-[20px] max-w-[260px] mx-auto md:mx-0 leading-tight"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      Transform your brand
    </h2>

    <p
      className="text-gray-400 font-bold mb-10 max-w-[400px] mx-auto md:mx-0 leading-relaxed"
      style={{ fontFamily: "'Barlow', sans-serif" }}
    >
      We are a full-service creative agency specializing in helping brands
      grow fast. Engage your clients through compelling visuals that do most
      of the marketing for you.
    </p>

    <button
      className="text-black font-bold border-yellow-200 border-b-2 hover:border-yellow-500 w-fit mx-auto md:mx-0"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      LEARN MORE
    </button>
  </div>

</section>
  );
}

export default Transform;
