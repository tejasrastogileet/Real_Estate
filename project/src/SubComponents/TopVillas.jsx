import React from "react";
import { villas } from "../villas";
import { RxDot } from "react-icons/rx";
import { IoIosPeople } from "react-icons/io";
import { FaBed } from "react-icons/fa";
import { BiArea } from "react-icons/bi";
import { FaBath } from "react-icons/fa6";
import { Link } from "react-router-dom";

const TopVillas = () => {
  return (
    <section id="topVillas">
      <h1>TOP RENTAL HOMES ACROSS THE USA</h1>

      <p>
        Discover the finest rental properties hand-selected from popular regions
        across the United States. UrbanLease brings you modern, comfortable, 
        and fully-verified homes to match every lifestyle — whether you're 
        searching for a quiet suburban escape or a premium city stay.
      </p>

      <div className="villasContainer">
        {villas.slice(0, 3).map((element) => {
          return (
            <Link
              to={`/villa/${element.id}`}
              className="card"
              key={element.id}
            >
              <img src={element.image} alt={element.name} />

              <div className="location_text">
                <span>{element.location}</span>
                <span>
                  <RxDot />
                </span>
                <span>{element.category}</span>
              </div>

              <div className="title_text">{element.name}</div>

              <div className="specifications">
                <div className="spec">
                  <IoIosPeople />
                  <span>{element.guests}</span>
                  Guests
                </div>
                <div className="spec">
                  <FaBed />
                  <span>{element.bedrooms}</span>
                  Bedrooms
                </div>
                <div className="spec">
                  <BiArea />
                  <span>{element.squareMeter}</span>
                  Sq. Ft
                </div>
                <div className="spec">
                  <FaBath />
                  <span>{element.bathrooms}</span>
                  Bathrooms
                </div>
              </div>

              <div className="badge">
                From <span>${element.dailyRent} / Day</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default TopVillas;
