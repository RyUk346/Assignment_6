import React from "react";
import { TiTick } from "react-icons/ti";

const Pricing = () => {
  return (
    <div className="container mx-auto py-30 space-y-10">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold">Simple, Transparent Pricing</h1>
        <p className="text-[#627382]">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7.5">
        <div className="bg-[#F9FAFC] border-2 border-[#F2F2F2] space-y-4 p-6 rounded-2xl flex flex-col h-full hover:scale-110 transition-transform duration-300">
          <div className="space-y-2">
            <h1 className="font-bold text-2xl">Starter</h1>
            <p className="text-[#627382]">Perfect for getting started</p>
          </div>
          <div>
            <h1 className="font-bold text-[40px]">
              $0<span className="text-[#627382] text-[20px]">/Month</span>
            </h1>
          </div>
          <div>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Access to 10 free tools
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Basic templates
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Community support
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> 1 project per month
            </h1>
          </div>
          <div className="mt-auto">
            <button className="btn w-full rounded-3xl bg-linear-to-r  from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] text-white">
              Get Started Free
            </button>
          </div>
        </div>

        <div className="relative bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] border-2 border-[#F2F2F2] space-y-4 p-6 rounded-2xl text-white hover:scale-110 transition-transform duration-300">
          <div className="space-y-2">
            <h1 className="font-bold text-2xl">Starter</h1>
            <p className="">Best for professionals</p>
          </div>
          <div className="bg-[#FEF3C6] rounded-3xl absolute -top-4.5 left-1/2 -translate-x-1/2 px-3 py-1.5">
            <h1 className="text-[#BB4D00]">Most Popular</h1>
          </div>
          <div>
            <h1 className="font-bold text-[40px]">
              $29<span className=" text-[20px]">/Month</span>
            </h1>
          </div>
          <div>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Access to all premium tools
            </h1>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Unlimited templates
            </h1>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Priority support
            </h1>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Unlimited projects
            </h1>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Cloud sync
            </h1>
            <h1 className="flex gap-2 items-center font-medium ">
              <TiTick className="" /> Advanced analytics
            </h1>
          </div>
          <div>
            <button className="btn w-full rounded-3xl ">
              <h1 className="bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] bg-clip-text text-transparent bg-white">
                Start Pro Trial
              </h1>
            </button>
          </div>
        </div>

        <div className="bg-[#F9FAFC] border-2 border-[#F2F2F2] space-y-4 p-6 rounded-2xl flex flex-col h-full hover:scale-110 transition-transform duration-300">
          <div className="space-y-2">
            <h1 className="font-bold text-2xl">Enterprise</h1>
            <p className="text-[#627382]">For teams and businesses</p>
          </div>
          <div>
            <h1 className="font-bold text-[40px]">
              $99<span className="text-[#627382] text-[20px]">/Month</span>
            </h1>
          </div>
          <div>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Everything in Pro
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Team collaboration
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Custom integrations
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Dedicated support
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> SLA guarantee
            </h1>
            <h1 className="flex gap-2 items-center font-medium text-[#627382]">
              <TiTick className="text-green-500" /> Custom branding
            </h1>
          </div>
          <div className="mt-auto">
            <button className="btn w-full rounded-3xl bg-linear-to-r  from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] text-white">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
