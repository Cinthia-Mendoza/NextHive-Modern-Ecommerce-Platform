"use client";
import React from "react";
import { assets, BagIcon, BoxIcon, CartIcon, HomeIcon } from "@/assets/assets";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
import { useClerk, UserButton } from "@clerk/nextjs";

const Navbar = () => {
  const { isSeller, router, user } = useAppContext();
  const { openSignIn } = useClerk();

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 bg-white shadow-lg border-b border-gray-200 text-gray-700 sticky top-0 z-50">
      {/* Logo */}
      <Image
        className="cursor-pointer w-28 md:w-32 hover:scale-105 transition-transform duration-300"
        onClick={() => router.push("/")}
        src={assets.logo}
        alt="logo"
      />

      {/* Menú desktop */}
      <div className="hidden lg:flex items-center gap-6">
        {["Home", "Shop", "About Us", "Contact"].map((item) => (
          <Link
            key={item}
            href={item === "Shop" ? "/all-products" : "/"}
            className="relative px-2 py-1 font-medium text-gray-700 hover:text-orange-600 transition-all group"
          >
            {item}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
          </Link>
        ))}

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="ml-4 px-4 py-1.5 rounded-full bg-orange-600 text-white font-medium hover:bg-orange-500 shadow-md transition-all duration-300 hover:scale-105"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      {/* User actions desktop */}
      <ul className="hidden md:flex items-center gap-4">
        <Image className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" src={assets.search_icon} alt="search icon" />
        
        {user ? (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label="Cart"
                labelIcon={<CartIcon />}
                onClick={() => router.push("/cart")}
              />
              <UserButton.Action
                label="My Orders"
                labelIcon={<BagIcon />}
                onClick={() => router.push("/my-orders")}
              />
            </UserButton.MenuItems>
          </UserButton>
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Image src={assets.user_icon} alt="user icon" />
            Account
          </button>
        )}
      </ul>

      {/* Mobile menu */}
      <div className="flex items-center md:hidden gap-3">
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs px-4 py-1.5 rounded-full bg-orange-600 text-white font-medium hover:bg-orange-500 transition-all duration-300"
          >
            Seller
          </button>
        )}

        {user ? (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label="Home"
                labelIcon={<HomeIcon />}
                onClick={() => router.push("/")}
              />
              <UserButton.Action
                label="Products"
                labelIcon={<BoxIcon />}
                onClick={() => router.push("/all-products")}
              />
              <UserButton.Action
                label="Cart"
                labelIcon={<CartIcon />}
                onClick={() => router.push("/cart")}
              />
              <UserButton.Action
                label="My Orders"
                labelIcon={<BagIcon />}
                onClick={() => router.push("/my-orders")}
              />
            </UserButton.MenuItems>
          </UserButton>
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Image src={assets.user_icon} alt="user icon" />
            Account
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
