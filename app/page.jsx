"use client";
import React from "react";
import HeaderSlider from "@/components/HeaderSlider";
import HomeProducts from "@/components/HomeProducts";
import Banner from "@/components/Banner";
import NewsLetter from "@/components/NewsLetter";
import FeaturedProduct from "@/components/FeaturedProduct";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Contenedor principal con fondo y espaciado */}
      <div className="bg-gray-50 min-h-screen">

        {/* Slider Principal */}
        <div className="relative overflow-hidden pt-6">
          <HeaderSlider />
        </div>

        {/* Productos Populares */}
        <div className="mt-16 px-6 md:px-16 lg:px-32">
          <HomeProducts />
        </div>

        {/* Producto Destacado */}
        <div className="mt-20 px-6 md:px-16 lg:px-32">
          <FeaturedProduct />
        </div>

        {/* Banner Promocional */}
        <div className="mt-20 px-6 md:px-16 lg:px-32">
          <Banner />
        </div>

        {/* Newsletter */}
        <div className="mt-20 mb-20 px-6 md:px-16 lg:px-32">
          <NewsLetter />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
