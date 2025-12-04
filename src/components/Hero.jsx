import React from "react";
import Image from "../assets/image/nepal.jpg";
import stupa from "../assets/image/stupa.jpg";
const Hero = () => {
  return (
    <>
      <div>
        <section className="hero">
          <div className="hero-left">
            <img src={Image} alt="Nepal Image" />
          </div>
          <div className="left-overlay">
            <img src={stupa} alt="" />
          </div>

          <div className="hero-right">
            <h1>Places to Visit in Nepal</h1>
            <ul>
              <li>Pokhara</li>
              <li>Kathmandu</li>
              <li>Lumbini</li>
              <li>Mustang</li>
              <li>Chitwan National Park</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
};

export default Hero;
