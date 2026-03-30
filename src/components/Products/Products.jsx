import React, { use, useState } from "react";

import ProductCard from "./ProductCard";
import Cart from "./Cart";

const Products = ({ productPromise }) => {
  const products = use(productPromise);
  //   console.log(products);
  const [activeTab, setActiveTab] = useState("product");

  const [cart, setCart] = useState([]);

  return (
    <div className="py-30 container mx-auto">
      <div className="">
        <div className="text-center flex flex-col justify-center items-center">
          <h1 className="text-5xl font-extrabold">Premium Digital Tools</h1>
          <p className="text-[#627382] max-w-135">
            Choose from our curated collection of premium digital products
            designed to boost your productivity and creativity.
          </p>
          <div className="py-8">
            {/* name of each tab group should be unique */}
            <div className="tabs tabs-box rounded-3xl  font-bold">
              <input
                type="radio"
                name="my_tabs_1"
                className="tab checked:bg-linear-to-r from-[#4F39F6] to-[#9514FA] checked:text-white rounded-3xl w-30 "
                aria-label="Products"
                defaultChecked
                onClick={() => setActiveTab("product")}
              />
              <input
                type="radio"
                name="my_tabs_1"
                className="tab rounded-3xl w-30 checked:bg-linear-to-r from-[#4F39F6] to-[#9514FA] checked:text-white "
                aria-label="Cart()"
                onClick={() => setActiveTab("cart")}
              />
            </div>
          </div>
        </div>
        {activeTab === "product" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cart={cart}
                setCart={setCart}
              />
            ))}
          </div>
        )}
        {activeTab === "cart" && <Cart cart={cart} setCart={setCart} />}
      </div>
    </div>
  );
};

export default Products;
