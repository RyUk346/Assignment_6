import React from "react";
import { toast } from "react-toastify";

const Cart = ({ cart, setCart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handleDelete = (item) => {
    const filteredArray = cart.filter((i) => i.id !== item.id);
    setCart(filteredArray);
    toast.success("Item Deleted");
  };
  const handlePayment = () => {
    setCart([]);
    toast.success("Payment Successful");
  };

  return (
    <div className="p-4 md:p-10 space-y-4">
      <h1 className="font-bold text-2xl">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="flex justify-center items-center bg-gray-300 rounded-2xl border min-h-50 ">
          <h1>Cart is Empty</h1>
        </div>
      ) : (
        <div className="space-y-3">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-[#F9FAFC] flex justify-between p-5"
            >
              <div className="flex gap-4 items-center">
                <img src={product.icon} alt="img" />
                <div>
                  <h1>{product.name}</h1>
                  <p>${product.price}</p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(product)}
                className="cursor-pointer text-[#FF3980] font-bold"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between py-4">
            <h1>Total:</h1>
            <h1>${totalPrice}</h1>
          </div>
          <div>
            <button
              onClick={handlePayment}
              className="btn w-full bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-3xl text-white"
            >
              Proceed To Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
