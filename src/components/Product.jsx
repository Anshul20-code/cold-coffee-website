import React from "react";
import img1 from "../assets/img/product01.jpg";
import img2 from "../assets/img/product02.jpg";
import img3 from "../assets/img/product03.jpg";
import img4 from "../assets/img/product04.jpg";
import img5 from "../assets/img/product05.jpg";
import img6 from "../assets/img/product07.jpg";
import img8 from "../assets/img/product08.jpg";
import img9 from "../assets/img/product09.jpg";
import img00 from "../assets/img/product00.jpg";


import ProductCard from "../layouts/ProductCard";

const Product = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className=" font-semibold text-center text-4xl lg:mt-14 mt-24 mb-8">
        Our Products
      </h1>

      <div className="flex flex-wrap gap-8 justify-center">
        <ProductCard img={img1} title="Coffee Beans" />
        <ProductCard img={img2} title="Fresh Milk" />
        <ProductCard img={img3} title="Ice Cubes" />
        <ProductCard img={img4} title="Chocolate Syrup" />
        <ProductCard img={img5} title="Whipped Cream" />
        <ProductCard img={img6} title="Ice Cream" />
        <ProductCard img={img8} title="Sugar" />
        <ProductCard img={img9} title="Cocoa Powder" />
        <ProductCard img={img00} title="Chocolate Chips" />

      
       
       
      </div>
    </div>
  );
};

export default Product;
