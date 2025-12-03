import React from "react";
import imgLogo from "../assets/logo/logo.svg";
import menuIcon from "../assets/Icons/icon-hamburger.svg";
import { useState } from "react";

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="w-full flex items-center justify-between py-6 px-10 absolute top-0 left-0 z-30">
      <img src={imgLogo} alt="logo" className="w-[110px]" />

      <div className="hidden md:flex items-center gap-10">
        <ul className="flex items-center gap-6 text-white text-[14px]">
          <li>
            <a href="#about" className="hover:underline">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:underline">
              Services
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:underline">
              Projects
            </a>
          </li>
        </ul>

        <button
          className="bg-white text-black font-bold px-5 py-2 rounded-full hover:bg-white/30 hover:text-white transition-all duration-300"
          style={{ fontFamily: "'Fraunces', serif", fontSize: "20px" }}
        >
          CONTACT
        </button>
      </div>

      {/* ===============Hamburger================ */}
      <img
        src={menuIcon}
        className="w-6 md:hidden cursor-pointer"
        onClick={() => setOpen(!open)}
      />

      {/* ==============Mobile================ */}
      {open && (
        <div
          className="
            absolute top-[85px] right-10 bg-white w-[75%] py-8 px-6 md:hidden
            origin-top animate-[dropdown_0.35s_ease-out] 
          "
        >
          {/* ============Triangle============= */}
          <div className="absolute -top-4 right-0 border-l-[20px] border-l-transparent border-b-[20px] border-b-white"></div>

          <ul className="text-center space-y-6 text-gray-500 text-lg">
            <li>
              <a href="#about" className="hover:underline ">About</a>
            </li>
            <li>
              <a href="#services" className="hover:underline ">Services</a>
            </li>
            <li>
              <a href="#projects" className="hover:underline ">Projects</a>
            </li>
          </ul>

          <div className="flex justify-center mt-6">
            <button
              className="bg-yellow-400 text-black hover:bg-black hover:text-yellow-400 font-bold px-6 py-2 rounded-full transition-all duration-300"
              style={{ fontFamily: "'Fraunces', serif", fontSize: "18px" }}
            >
              CONTACT
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
