import React from "react";
import { SiWeightsandbiases } from "react-icons/si";
import { MdFitnessCenter, MdElectricCar, MdOutlinePets } from "react-icons/md";
import { FaSailboat } from "react-icons/fa6";
import { FaLongArrowAltRight } from "react-icons/fa";

const OurSpecialities = () => {
  const specialities = [
    {
      id: 1,
      title: "Waterfront Homes",
      icon: <SiWeightsandbiases />,
      subText: "Explore options"
    },
    {
      id: 2,
      title: "Pet-Friendly Spaces",
      icon: <MdOutlinePets />,
      subText: "Pets welcome"
    },
    {
      id: 3,
      title: "EV Charging Ready",
      icon: <MdElectricCar />,
      subText: "Charge with ease"
    },
    {
      id: 4,
      title: "Fitness & Wellness",
      icon: <MdFitnessCenter />,
      subText: "Stay active"
    },
    {
      id: 5,
      title: "Nearby Marina",
      icon: <FaSailboat />,
      subText: "Plan a ride"
    },
  ];

  return (
    <>
      <section id="ourSpecialities">
        <h1>FEATURES THAT SET URBANLEASE APART</h1>

        <div className="specialities_container">
          {specialities.map((element) => {
            return (
              <div className="card" key={element.id}>
                <div className="icon">{element.icon}</div>
                <div className="title_text">{element.title}</div>
                <div className="subtitle_text">
                  {element.subText} <FaLongArrowAltRight />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default OurSpecialities;
