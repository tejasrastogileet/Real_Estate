import React from "react";
import AboutComponentMini from "../../SubComponents/About";

const AboutUs = () => {
  return (
    <section id="aboutPage" className="page">
      <div className="container">
        <img src="/about.jpg" alt="about" />

        <div className="content">
          <h3>Your comfort and trust come first.</h3>

          <p>
            At UrbanLease, we believe renting a home in the USA should be simple,
            transparent, and stress-free. Our platform connects you with
            verified, high-quality rental properties that match your needs,
            lifestyle, and budget — without the hassle.
          </p>

          <p>
            From modern apartments to spacious family homes, every listing is
            carefully reviewed to ensure safety, comfort, and reliability.
            UrbanLease is built with one purpose: to help you find a place
            where you truly feel at home.
          </p>

          <p>
            Whether you're relocating, upgrading, or searching for your next
            perfect space, our mission is to guide you every step of the way
            with clarity, support, and trust. Your next home is just a click
            away.
          </p>
        </div>
      </div>

      <AboutComponentMini />
    </section>
  );
};

export default AboutUs;
