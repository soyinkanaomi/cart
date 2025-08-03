// src/App.tsx
import React, { useEffect, useState } from "react";
import Header from "./components/Header";

import ProductCard from "./components/ProducTCard";
import { type Product } from "./types";
import applianceImg from "./assets/blebder.jpg";
import fashionImg from "./assets/Fashion.jpg";
import beautyImg from "./assets/227f7438-c4bb-4dd4-80a9-54452c20c0e7.jpg";
import electronicsImg from "./assets/e76ef05f-79d4-487e-92e7-72a0a226afa6.jpg";
import perfumes from "./assets/c97d4cd1-4cc5-422c-a336-632f5bd9dbe3.jpg";
import Hairs from "./assets/96e201e5-a012-4a92-a689-966acf356238.jpg";
import creams from "./assets/97449cca-0f39-4ba3-b9c8-1fdb1c61e815.jpg";
import pot from "./assets/01ada2d0-83e4-445b-b381-36c0810d9252.jpg";
import chains from "./assets/4afb2eae-c00f-4a74-8610-2ab5f782a3b2.jpg"
import undies from"./assets/5042ebf4-b039-4deb-85a7-df25a8fe617d.jpg"
import car from "./assets/bugatti-centodieci-1024x576.jpg"
import phone from "./assets/i5.jpg"


const App: React.FC = () => {
  const [cartCount, setCartCount] = useState<number>(0);

  const products: Product[] = [
    { id: 1, name: "Home Appliances", image: applianceImg, price:"500,000" },
    { id: 2, name: "Fashion", image: fashionImg, price: "50,000" },
    { id: 3, name: "Beauty", image: beautyImg, price:"23,000" },
    { id: 4, name: "Electronics", image: electronicsImg, price:"900,000" },
    {id: 5, name: "Perfumes", image: perfumes, price:"50,0000" },
    {id: 6, name: "Hairs", image: Hairs, price: "150,000" },
    {id:7, name:"Bodycreams", image:creams, price:"15,000"},
    {id:8,  name:"Untensils", image:pot, price:"800,000"},
    {id:10, name:"Asstories", image:chains, price:"76,000"},
    {id:11, name:"Underwear", image:undies, price:"23,000"},
    {id:12, name:"Cars & Automobile", image:car, price:"300,000,000"},
    {id:13, name:"Mobile", image:phone , price:"500,000"}
  ];

  // Load cart count from localStorage
  useEffect(() => {
    const storedCount = localStorage.getItem("cartCount");
    if (storedCount) {
      setCartCount(parseInt(storedCount));
    }
  }, []);

  // Update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cartCount", cartCount.toString());
  }, [cartCount]);

  //Handle adding to cart
  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="bg-blue-400 min-h-screen">
      <Header cartCount={cartCount} />
      <main className="p-6 ">
        <ProductCard products={products} addToCart={addToCart} />
      </main>
    </div>
  );
};

export default App;
