import React from "react";
import userImg from "../assets/user.png";
import packageImg from "../assets/package.png";
import rocketImg from "../assets/rocket.png";
const Steps = () => {
  return (
    <div className="bg-[#F9FAFC]">
      <div className=" py-30 space-y-10 container mx-auto">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-extrabold">Get Started in 3 Steps</h1>
          <p className="text-[#627382]">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7.5 mx-auto text-center">
          <div className="relative p-6 bg-white border border-[#F1F1F1] rounded-2xl flex flex-col items-center justify-center min-h-95 space-y-4 hover:scale-110 transition-transform duration-300">
            <div className="w-25 h-25 bg-[#E1E7FF] rounded-full flex items-center justify-center">
              <img src={userImg} alt="" />
            </div>
            <div className="w-10 h-10 bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] rounded-full flex items-center justify-center absolute top-4 right-4">
              <h1 className="font-bold text-white">01</h1>
            </div>
            <h1 className="text-2xl font-bold">Create Account</h1>
            <p className="text-[#627382]">
              Sign up for free in seconds. No credit card required to get
              started.
            </p>
          </div>

          <div className="relative p-6 bg-white border border-[#F1F1F1] rounded-2xl flex flex-col items-center justify-center min-h-95 space-y-4 hover:scale-110 transition-transform duration-300">
            <div className="w-25 h-25 bg-[#E1E7FF] rounded-full flex items-center justify-center">
              <img src={packageImg} alt="" />
            </div>
            <div className="w-10 h-10 bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] rounded-full flex items-center justify-center absolute top-4 right-4">
              <h1 className="font-bold text-white">02</h1>
            </div>
            <h1 className="text-2xl font-bold">Choose Products</h1>
            <p className="text-[#627382]">
              Browse our catalog and select the toolsthat fit your needs.{" "}
            </p>
          </div>

          <div className="relative p-6 bg-white border border-[#F1F1F1] rounded-2xl flex flex-col items-center justify-center min-h-95 space-y-4 hover:scale-110 transition-transform duration-300">
            <div className="w-25 h-25 bg-[#E1E7FF] rounded-full flex items-center justify-center">
              <img src={rocketImg} alt="" />
            </div>
            <div className="w-10 h-10 bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] rounded-full flex items-center justify-center absolute top-4 right-4">
              <h1 className="font-bold text-white">03</h1>
            </div>
            <h1 className="text-2xl font-bold">Start Creating</h1>
            <p className="text-[#627382]">
              Download and start using your premium tools immediately.{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Steps;
