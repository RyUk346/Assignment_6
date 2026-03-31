import React, { useState } from "react";
import { TiTick } from "react-icons/ti";
import { toast } from "react-toastify";

const ProductCard = ({ product, cart, setCart }) => {
  const [buyNow, setBuyNow] = useState(false);
  const handleBuyNow = () => {
    setBuyNow(true);

    // setTimeout(() => {
    //   setBuyNow(false);
    // }, 5000);
    const isFound = cart.find((item) => item.id === product.id);
    if (isFound) {
      toast.error("Item already in cart");
      return;
    }

    setCart([...cart, product]);
    toast.success("Item Added to cart");
  };
  return (
    <div className="border-[#F2F2F2F2] border-2 p-6 rounded-2xl relative flex flex-col h-full hover:scale-105 transition-transform duration-300">
      <div className="w-15 h-15 rounded-full border border-[#F2F2F2] flex items-center justify-center">
        <img src={product.icon} alt="" className="h-8 w-8" />
      </div>
      <div
        className={`absolute top-2 right-2 px-4 py-1 rounded-full ${product.tag === "Best Seller" ? "bg-[#FEF3C6] text-[#BB4D00]" : product.tag === "Popular" ? "bg-[#E1E7FF] text-[#4F39F6]" : "bg-[#DBFCE7] text-[#0A883E]"}`}
      >
        {product.tag}
      </div>
      <div className="space-y-4 mt-auto">
        <h1 className="font-bold text-2xl">{product.name}</h1>
        <p>{product.description}</p>
        <h1 className="text-2xl font-bold">
          ${product.price}
          <span className="font-normal text-[16px] text-[#627382]">
            /{product.period}
          </span>
        </h1>
        <div>
          <ul>
            {product.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 ">
                <TiTick className="text-[#30B868]" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <button
            onClick={handleBuyNow}
            className={`btn  text-white w-full px-4 py-3 rounded-3xl ${buyNow ? "bg-green-400" : "bg-linear-to-r from-[#4F39F6] to-[#9514FA]"}`}
          >
            {buyNow ? "Added to Cart" : "Buy Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
