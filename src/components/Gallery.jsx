import React from "react";
import imgCherry from "../assets/desktop/image-graphic-design.jpg";
import imgOrn from "../assets/desktop/image-photography.jpg";

function Gallery() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 w-full">
      {/* ===============Graphic Design=================*/}
      <div className="relative w-full flex items-end justify-center order-1">
        <img
          src={imgCherry}
          alt="Graphic Design"
          className="w-full h-[450px] md:h-[500px] object-cover"
        />

        <div className="absolute bottom-16 text-center w-full font-bold px-6">
          <h3
            className="text-[24px] md:text-[30px] font-bold mb-3 text-green-900"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Graphic Design
          </h3>

          <p
            className="text-[15px] md:text-[16px] w-full md:w-[55%] mx-auto leading-relaxed text-green-700"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Great design makes you memorable. We deliver artwork that
            underscores your brand message and captures potential clients'
            attention.
          </p>
        </div>
      </div>

      {/* ==================Photography================== */}
      <div className="relative w-full flex items-end justify-center order-2">
        <img
          src={imgOrn}
          alt="Photography"
          className="w-full h-[450px] md:h-[500px] object-cover"
        />

        <div className="absolute bottom-16 text-center w-full font-bold px-6">
          <h3
            className="text-[24px] md:text-[30px] font-bold mb-3 text-blue-900"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Photography
          </h3>

          <p
            className="text-[15px] md:text-[16px] w-full md:w-[55%] mx-auto leading-relaxed text-blue-800"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Increase your credibility by getting the most stunning, high-quality
            photos that improve your business image.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
