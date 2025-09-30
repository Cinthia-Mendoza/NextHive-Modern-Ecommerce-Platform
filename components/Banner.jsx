"use client";
import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Banner = () => {
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-gray-100 to-gray-200 my-16 rounded-3xl overflow-hidden shadow-2xl md:py-14 py-10 px-6 md:px-16">
      
      {/* Imagen izquierda (sin perder la original) */}
      <div className="relative w-48 md:w-60 lg:w-72 flex-shrink-0 hover:scale-105 transition-transform duration-500">
        <Image
          src={assets.jbl_soundbox_image}
          alt="jbl_soundbox_image"
          className="object-contain"
          width={288}
          height={288}
        />
      </div>

      {/* Texto central */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 flex-1 px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-snug drop-shadow-md">
          Level Up Your Gaming Experience
        </h2>
        <p className="text-gray-700/80 font-medium md:max-w-[400px] text-lg">
          From immersive sound to precise controls—everything you need to win
        </p>
        <button className="group relative flex items-center gap-2 mt-4 px-12 py-3 bg-orange-600 rounded-full text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 before:absolute before:inset-0 before:rounded-full before:bg-orange-400 before:blur-xl before:opacity-40 before:transition-all before:duration-500 hover:before:opacity-70">
          Buy now
          <Image
            src={assets.arrow_icon_white}
            alt="arrow_icon_white"
            className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
          />
        </button>
      </div>

      {/* Imagen derecha (sin perder la original) */}
      <div className="relative w-48 md:w-60 lg:w-72 flex-shrink-0 mt-8 md:mt-0 hover:scale-105 transition-transform duration-500">
        <Image
          src={assets.md_controller_image}
          alt="md_controller_image"
          className="hidden md:block object-contain"
          width={288}
          height={288}
        />
        <Image
          src={assets.sm_controller_image}
          alt="sm_controller_image"
          className="md:hidden object-contain"
          width={192}
          height={192}
        />
      </div>
    </div>
  );
};

export default Banner;

