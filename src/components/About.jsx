import React from "react";
import img from "../assets/img/222.jpg";
import Button from "../layouts/Button";

const About = () => {
  return (
    <div className=" min-h-screen flex flex-col items-center justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className=" font-semibold text-center text-4xl lg:mt-14 mt-24 mb-8">About Us</h1>

      <div className=" flex flex-col lg:flex-row items-center gap-5">
        <div className=" w-full lg:w-2/4">
          <img className="w-[510px] h-[410px] object-cover rounded-xl"src={img} alt="img" />
        </div>
        <div className=" w-full lg:w-2/4 p-4 space-y-3">
          <h2 className=" font-semibold text-3xl">
          What Makes Our Cold Coffee Special?
          </h2>
          <p>
         Our cold coffee is crafted with premium coffee beans, fresh milk, 
         and perfectly blended ice to create a smooth and refreshing taste. 
         Every sip delivers a rich flavor and cool sensation that energizes your day.
          At IceBean Cafe, we focus on quality, freshness, and the perfect balance of sweetness and coffee to give you the ultimate cold coffee experience.
          </p>
         

          <Button title="Learn More" />
        </div>
      </div>
    </div>
  );
};

export default About;
