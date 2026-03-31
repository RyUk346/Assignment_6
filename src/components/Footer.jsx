import React from "react";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      <div className="bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] text-white">
        <div className="container mx-auto py-30 space-y-10 flex flex-col items-center justify-center">
          <div className=" flex flex-col items-center justify-center text-center gap-4">
            <h1 className="text-[40px] font-extrabold">
              Ready to Transform Your Workflow?
            </h1>
            <p className="max-w-150">
              Join thousands of professionals who are already using Digitools to
              work smarter. Start your free trial today.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white p-4 rounded-3xl btn">
              <span className="bg-linear-to-r from-[#4F39F6] via-[#6C2AF8] to-[#9514FA] bg-clip-text text-transparent ">
                Explore Products
              </span>
            </button>
            <button className="rounded-3xl btn border bg-transparent text-white">
              View Pricing
            </button>
          </div>
          <h1>14-day free trial • No credit card required • Cancel anytime</h1>
        </div>
      </div>
      <div className="bg-[#101727]">
        <footer className="container md:mx-auto footer sm:footer-horizontal p-4 text-white md:p-10 border-b border-[#fafafa33] pt-30 pb-20">
          <nav>
            <h1 className="text-3xl font-extrabold">DigiTools</h1>
            <p className="max-w-75.5">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </nav>
          <nav className="space-y-4">
            <h6 className=" font-medium text-[20px] text-white">Product</h6>
            <a className="link link-hover">Features</a>
            <a className="link link-hover">Pricing</a>
            <a className="link link-hover">Templates</a>
            <a className="link link-hover">Integrations</a>
          </nav>
          <nav className="space-y-4">
            <h6 className=" font-medium text-[20px] text-white">Company</h6>
            <a className="link link-hover">About</a>
            <a className="link link-hover">Blog</a>
            <a className="link link-hover">Careers</a>
            <a className="link link-hover">Press</a>
          </nav>
          <nav className="space-y-4">
            <h6 className=" font-medium text-[20px] text-white">Resources</h6>
            <a className="link link-hover">Documentation</a>
            <a className="link link-hover">Help Center</a>
            <a className="link link-hover">Community</a>
            <a className="link link-hover">Contact</a>
          </nav>
          <nav>
            <h6 className=" font-medium text-[20px] text-white">Social Link</h6>
            <div className="grid grid-flow-col gap-3">
              <a className="w-10 h-10 bg-white flex items-center justify-center rounded-full">
                <AiFillInstagram className="text-black text-2xl" />
              </a>
              <a className="w-10 h-10 bg-white flex items-center justify-center rounded-full">
                <FaFacebookSquare className="text-black text-2xl" />
              </a>
              <a className="w-10 h-10 bg-white flex items-center justify-center rounded-full">
                <FaXTwitter className="text-black text-2xl" />
              </a>
            </div>
          </nav>
        </footer>
        <div className="text-[#FAFAFA] sm:flex justify-between py-7.5 container mx-auto text-center">
          <h1>© 2026 Digitools. All rights reserved.</h1>
          <div className="w-88 mx-auto sm:mx-2 md:mx-12">
            <ul className="flex justify-between items-center">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
