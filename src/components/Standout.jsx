import React from "react";
import imgGlass from "../assets/desktop/image-stand-out.jpg";

function Standout() {
  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2">

  
  <img
    src={imgGlass}
    className="w-full h-[500px] object-cover"
  />


  <div
    className="p-[60px] bg-white flex flex-col justify-center 
               text-center md:text-left items-center md:items-start"
  >
    <h2
      className="text-[28px] font-bold mb-[20px] max-w-[300px] leading-tight"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      Stand out to the right audience
    </h2>

    <p
      className="text-gray-400 font-bold max-w-[400px] leading-relaxed mb-10"
      style={{ fontFamily: "'Barlow', sans-serif" }}
    >
      Using a collaborative formula of designers, researchers,
      photographers, videographers, and copywriters, we'll build and
      extend your brand in digital places.
    </p>

    <button
      className="text-black font-bold border-pink-300 border-b-2 hover:border-pink-600 active:border-pink-900 w-fit"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      LEARN MORE
    </button>
  </div>
</section>
  );
}

export default Standout;
