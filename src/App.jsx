import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";

import Navbar from "./components/Navbar";
import Products from "./components/Products/Products";
import Stats from "./components/Stats";

const getProducts = async () => {
  const res = await fetch("/productData.json");
  return res.json();
};

const productPromise = getProducts();

function App() {
  const [cart, setCart] = useState([]);
  return (
    <>
      <div className="">
        <Navbar cart={cart} />
        <Banner />
        <Stats />
        <Products
          productPromise={productPromise}
          cart={cart}
          setCart={setCart}
        />
      </div>
    </>
  );
}

export default App;
