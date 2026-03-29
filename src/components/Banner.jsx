import React from "react";
import BannerImg from "../assets/banner.png";
import { IoPlayOutline } from "react-icons/io5";

const Banner = () => {
  return (
    <div>
      <div className="lg:flex justify-between gap-15 items-center py-15 container mx-auto space-y-6 p-2">
        <div className="lg:max-w-160 space-y-4">
          <div className="flex gap-2 items-center bg-[#E1E7FF] rounded-3xl px-4 py-2 w-fit">
            <div className="relative w-4 h-4 flex items-center justify-center">
              <div className="absolute w-4 h-4 bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full opacity-20"></div>

              <div className="absolute w-3 h-3 bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full opacity-50"></div>

              <div className="absolute w-2 h-2 bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full"></div>
            </div>
            <p className="font-medium">New: AI-Powered Tools Available</p>
          </div>
          <div className="space-y-4">
            <h1 className="font-extrabold text-7xl">
              Supercharge Your Digital Workflow
            </h1>
            <p className="text-[#627382] text-[18px]">
              Access premium AI tools, design assets, templates, and
              productivity software—all in one place. Start creating faster
              today. Explore Products
            </p>
          </div>
          <div className="flex gap-4">
            <button className="btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-3xl text-white">
              Explore Products
            </button>
            <div className="p-px rounded-full bg-linear-to-r from-[#4F39F6] to-[#9514FA] inline-block group font-bold">
              <button className="btn bg-white hover:bg-transparent rounded-full ">
                <span className="font-bold bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent group-hover:text-white group-hover:bg-none flex justify-center items-center gap-2">
                  <IoPlayOutline className="text-[#4F39F6] group-hover:text-white w-5 h-5" />
                  Watch Demo
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <img src={BannerImg} alt="" />
        </div>
      </div>
      <div className="bg-linear-to-r from-[#4F39F6] to-[#9514FA] py-15 text-white">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 space-y-12">
          <div className="sm:border-r-2 border-white flex flex-col items-center">
            <h1 className="text-6xl font-extrabold">50K+</h1>
            <p className="text-2xl font-medium">Active Users</p>
          </div>
          <div className="md:border-r-2 border-white flex flex-col items-center">
            <h1 className="text-6xl font-extrabold">200+</h1>
            <p className="text-2xl font-medium">Premium Tools</p>
          </div>
          <div className="sm:col-span-2 md:col-span-1 flex flex-col items-center">
            <h1 className="text-6xl font-extrabold ">4.9</h1>
            <p className="text-2xl font-medium">Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
