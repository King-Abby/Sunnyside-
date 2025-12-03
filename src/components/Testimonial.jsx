import React from "react";
import imgClient1 from "../assets/photos/image-emily.jpg";
import imgClient2 from "../assets/photos/image-thomas.jpg";
import imgClient3 from "../assets/photos/image-jennie.jpg";

function Testimonial() {
  return (
    <section className="w-full py-[80px] bg-white text-center">
      <h2
        className="tracking-[5px] font-bold text-gray-400 mb-[50px] text-[30px]"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        CLIENT TESTIMONIALS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] w-[90%] md:w-[80%] mx-auto">
       
        <div className="flex flex-col items-center text-center px-4">
          <img
            src={imgClient1}
            className="w-[80px] h-[80px] rounded-full mb-[20px]"
          />
          <p
            className="text-gray-700 mb-[15px] leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            We put our trust in Sunnyside and they delivered, making sure our
            needs were met and deadlines were always hit.
          </p>
          <h4
            className="font-bold mb-1"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Emily R.
          </h4>
          <p
            className="text-gray-300 font-bold"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Marketing Director
          </p>
        </div>


        <div className="flex flex-col items-center text-center px-4">
          <img
            src={imgClient2}
            className="w-[80px] h-[80px] rounded-full mb-[20px]"
          />
          <p
            className="text-gray-700 mb-[15px] leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Sunnyside’s enthusiasm coupled with their keen interest in our
            brand’s success made it a satisfying and enjoyable experience.
          </p>
          <h4
            className="font-bold mb-1"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Thomas S.
          </h4>
          <p
            className="text-gray-300 font-bold"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Chief Operating Officer
          </p>
        </div>

     
        <div className="flex flex-col items-center text-center px-4">
          <img
            src={imgClient3}
            className="w-[80px] h-[80px] rounded-full mb-[20px]"
          />
          <p
            className="text-gray-700 mb-[15px] leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Incredible end result! Our sales increased over 400% when we worked
            with Sunnyside. Highly recommended!
          </p>
          <h4
            className="font-bold mb-1"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Jennie F.
          </h4>
          <p
            className="text-gray-300 font-bold"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Business Owner
          </p>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
