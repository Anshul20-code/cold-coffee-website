import React from "react";
import img1 from "../assets/img/image.jpg";
import img2 from "../assets/img/image2.jpg";
import img3 from "../assets/img/images1.jpg";
import img4 from "../assets/img/images3.jpg";
import img5 from "../assets/img/images4.jpg";
import img6 from "../assets/img/images5.jpg";
import img7 from "../assets/img/images7.jpg";
import img8 from "../assets/img/images9.jpg";
import img9 from "../assets/img/images6.jpg";
import MenuCard from "../layouts/MenuCard";

const Menu = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className=" font-semibold text-center text-4xl mt-24 mb-8">
        Our Menu
      </h1>

      <div className=" flex flex-wrap pb-8 gap-8 justify-center">

<MenuCard img={img1} title="Classic Iced Coffee" value="₹120" />

<MenuCard img={img2} title="Caramel Iced Latte" value="₹160" />

<MenuCard img={img3} title="Mocha Cold Coffee" value="₹150" />

<MenuCard img={img4} title="Vanilla Iced Latte" value="₹170" />

<MenuCard img={img5} title="Chocolate Frappe" value="₹180" />

<MenuCard img={img6} title="Hazelnut Cold Coffee" value="₹190" />

<MenuCard img={img7} title="Oreo Cold Coffee" value="₹200" />

<MenuCard img={img8} title="Caramel Cold Brew" value="₹160" />

<MenuCard img={img9} title="Dark Mocha Cold Coffee" value="₹210" />

    
        
      </div>
    </div>
  );
};

export default Menu;
