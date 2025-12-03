import React from "react";
import imgFacebook from "../assets/Icons/icon-facebook.svg";
import imgInstagram from "../assets/Icons/icon-instagram.svg";
import imgTwitter from "../assets/Icons/icon-twitter.svg";
import imgPinterest from "../assets/Icons/icon-pinterest.svg";

function Footer() {
  return (
    <footer className="bg-teal-400 w-full pt-[30px] pb-[60px] text-center">
      <h2
        className="text-[28px] md:text-[32px] font-bold mb-[20px] text-green-900"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        sunnyside
      </h2>

      <div
        className="flex justify-between max-w-[280px] mx-auto px-2 mb-[50px]"
        style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px" }}
      >
        <p className="cursor-pointer hover:text-white transition-colors duration-300">
          About
        </p>
        <p className="cursor-pointer hover:text-white transition-colors duration-300">
          Services
        </p>
        <p className="cursor-pointer hover:text-white transition-colors duration-300">
          Projects
        </p>
      </div>

      {/*  ===================Icons======================== */}
      <div className="flex justify-center gap-6">
        <img
          src={imgFacebook}
          className="w-6 h-6 cursor-pointer hover:brightness-0 hover:invert transition duration-300"
          alt="Facebook"
        />
        <img
          src={imgInstagram}
          className="w-6 h-6 cursor-pointer hover:brightness-0 hover:invert transition duration-300"
          alt="Instagram"
        />
        <img
          src={imgTwitter}
          className="w-6 h-6 cursor-pointer hover:brightness-0 hover:invert transition duration-300"
          alt="Twitter"
        />
        <img
          src={imgPinterest}
          className="w-6 h-6 cursor-pointer hover:brightness-0 hover:invert transition duration-300"
          alt="Pinterest"
        />
      </div>
    </footer>
  );
}

export default Footer;
