import React from "react";
import img from '../assets/img/1111.png'

import Button from "../layouts/Button";

const Home = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:flex-row lg:justify-between items-center lg:px-32 px-5 gap-10 bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] ">
      <div className=" w-full lg:w-2/4 space-y-4 mt-14 lg:mt-0">
        <h1 className="font-semibold text-5xl text-center lg:text-start leading-tight">
     Refresh Your Day with a Delicious Cold Coffee
        </h1>
        <p>
         Enjoy the rich and creamy taste of our cold coffee, perfectly blended with ice and fresh ingredients. It’s the perfect drink to cool you down and boost your energy anytime during the day.
        </p>

        <div className=" flex flex-row gap-6">
          <Button title="ADD TO CART" />
          <Button title="MORE MENU" />
        </div>
      </div>
<div className="relative w-[380px] h-[380px] overflow-hidden rounded-full">
  <img
    src={img}
    alt="img"
    className="w-full h-full object-cover scale-110 transition-transform duration-500 hover:scale-125"
  />



      </div>
    </div>
  );
};

export default Home;
