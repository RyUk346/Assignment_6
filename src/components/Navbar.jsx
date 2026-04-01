import React from "react";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = ({ cart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div className="border-b bg-base-100 border-gray-300 sticky top-0 z-100">
      <div className="navbar  flex justify-between py-4 container mx-auto">
        <div className="">
          <div className="dropdown md:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>Products</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>Testimonials</li>
              <li>FAQ</li>
              <div className="flex flex-col  gap-3 sm:hidden">
                <a href="">Login</a>
                <button className="btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-3xl text-white">
                  Get Started
                </button>
              </div>
            </ul>
          </div>
          <a className="btn btn-ghost bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent font-black text-3xl">
            DigiTools
          </a>
        </div>
        <div className="hidden md:flex">
          <ul className="flex gap-4 lg:gap-8">
            <li>Products</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonials</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div className="">
          <div className="dropdown dropdown-end flex justify-center items-center gap-4">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <CiShoppingCart className="text-xl" />
                {cart.length > 0 && (
                  <span className="badge badge-xs bg-red-600 rounded-full w-5 h-5 indicator-item text-white">
                    {cart.length}
                  </span>
                )}
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-10 w-45 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">{cart.length} Items</span>
                <span className="text-info">Subtotal: ${totalPrice}</span>
              </div>
            </div>

            <div className="sm:flex items-center gap-3 hidden">
              <a href="">Login</a>
              <button className="btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-3xl text-white">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
