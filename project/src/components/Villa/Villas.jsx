import React from 'react'
import { villas } from '../../villas';
import { RxDot } from "react-icons/rx";
import { IoIosPeople } from "react-icons/io";
import { FaBed } from "react-icons/fa";
import { BiArea } from "react-icons/bi";
import { FaBath } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Villas = () => {
  return (
    <>
      <div className="page" id='allVillas'>

        {/* Heading */}
        <h1>AVAILABLE RENTALS</h1>
        <p>{villas.length} Properties Across the USA</p>

        <div className="villasContainer">
          {villas.map((element) => {
            return (
              <Link 
                to={`/villa/${element.id}`} 
                className="card" 
                key={element.id}
              >
                
                {/* Main Image */}
                <img src={element.image} alt={element.name} />

                {/* Location Text */}
                <div className="location_text">
                  <span>{element.location}</span>
                  <span><RxDot /></span>
                  <span>{element.category}</span>
                </div>

                {/* Title */}
                <div className="title_text">{element.name}</div>

                {/* Specifications */}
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

                {/* Pricing Badge */}
                <div className="badge">
                  From <span>${element.dailyRent} / Day</span>
                </div>

              </Link>
            );
          })}
        </div>
        
      </div>
    </>
  )
}

export default Villas
