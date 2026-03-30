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
  return (
    <>
      <div className="">
        <Navbar />
        <Banner />
        <Stats />
        <Products productPromise={productPromise} />
      </div>
    </>
  );
}

export default App;
