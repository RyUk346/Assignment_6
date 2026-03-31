import React from "react";

const Stats = () => {
  return (
    <div className="bg-linear-to-r from-[#4F39F6] to-[#9514FA] py-15 text-white">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 space-y-12 md:space-y-0">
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
  );
};

export default Stats;
