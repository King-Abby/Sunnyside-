import React from "react";
import Nav from "./Nav";
import imgOrange from "../assets/desktop/image-header.jpg";
import arrowDown from "../assets/Icons/icon-arrow-down.svg";

function Header() {
  return (
    <header className="w-full h-[600px] relative">
      <Nav />

      <img src={imgOrange} className="w-full h-full object-cover" />

      <div className="absolute top-[150px] left-1/2 -translate-x-1/2 text-center">
        <h1
          className="text-white text-[34px] tracking-[6px] font-bold mb-[25px]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          WE ARE CREATIVES
        </h1>

        <div className="flex justify-center">
          <img src={arrowDown} alt="" />
        </div>
      </div>
    </header>
  );
}

export default Header;
