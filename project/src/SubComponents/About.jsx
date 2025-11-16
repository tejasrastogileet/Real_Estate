import React from "react";

const About = () => {
  return (
    <>
      <section id="aboutUs_Mini">
        <div className="first_container">
          <div className="content">
            <h1>ABOUT URBANLEASE</h1>

            <p>
              UrbanLease is a modern rental housing platform designed to make
              finding your next home simple, transparent, and stress-free. We
              connect renters with reliable, verified properties across prime
              urban locations.
            </p>

            <p>
              Our mission is to redefine the renting experience by offering
              curated listings, honest information, and an effortless search
              journey. Whether you're looking for a studio apartment, a family
              home, or a luxury rental, UrbanLease brings you a seamless
              browsing experience.
            </p>

            <p>
              We combine user-friendly technology with trusted property
              partnerships, ensuring every listing meets quality standards.
              From detailed property insights to guided support—UrbanLease is
              built to help you make confident rental decisions.
            </p>

            <p>
              Your comfort matters to us. With UrbanLease, discover spaces that
              match your lifestyle, budget, and expectations—all in one place.
            </p>
          </div>

          <button>We help you find the perfect place to call home.</button>
        </div>

        <div className="second_container">
          <div className="image_1">
            <img src="/people.jpg" alt="people" />
          </div>
          <div className="image_2">
            <img src="people2.jpg" alt="people2" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
