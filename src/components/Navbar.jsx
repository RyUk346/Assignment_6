import React from "react";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = ({ cart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div className="border-b border-gray-300 ">
      <div className="navbar bg-base-100 flex justify-between py-4 container mx-auto">
        <div className="">
          <a className="btn btn-ghost bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent font-black text-3xl">
            DigiTools
          </a>
        </div>
        <div className="hidden md:flex">
          <ul className="flex gap-8">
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
                <CiShoppingCart />
                <span className="badge badge-xs -mt-1.5 bg-red-600 rounded-full w-5 h-5 indicator-item text-white">
                  {cart.length}
                </span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-6 w-52 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">{cart.length} Items</span>
                <span className="text-info">Subtotal: ${totalPrice}</span>
                <div className="card-actions">
                  <button className="btn btn-primary btn-block">
                    View cart
                  </button>
                </div>
              </div>
            </div>

            <a href="">Login</a>
            <button className="btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-3xl text-white">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
