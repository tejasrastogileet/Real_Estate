import React from "react";
import { useParams } from "react-router-dom";
import { villas } from "../../villas";

const SingleVilla = () => {
  const { id } = useParams();
  const numericId = Number(id);

  const filteredVilla = villas.find((villa) => villa.id === numericId);

  return (
    <>
      <section id="singleVilla" className="page">
        <div className="container">

          {/* Villa Name */}
          <h3>{filteredVilla.name}</h3>

          {/* Images Section */}
          <div className="images">
            <div className="villaImg">
              <img src={filteredVilla.image} alt={filteredVilla.name} />
            </div>

            <div className="otherImgs">
              <div>
                <img src={"/landing.jpg"} alt="villa" />
                <img src={"/people.jpg"} alt="villa" />
              </div>
              <div>
                <img src={"/people2.jpg"} alt="villa" />
                <img src={"/villa10.jpg"} alt="villa" />
              </div>
            </div>
          </div>

          {/* Location */}
          <h4>{filteredVilla.location}, USA</h4>

          {/* Property Specs */}
          <p>
            {filteredVilla.bedrooms} Bedrooms / {filteredVilla.guests} Guests /{" "}
            {filteredVilla.bathrooms} Bathrooms / {filteredVilla.squareMeter} Sq. Ft
          </p>

          {/* Check In - Out */}
          <div className="checkin_out">
            <h5>
              Check In: <span> 9:00 AM</span>
            </h5>
            <h5>
              Check Out: <span> 11:00 PM</span>
            </h5>
          </div>

          {/* Map Location */}
          <div className="location">
            <h4>LOCATION</h4>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.27991433666!2d-74.25987588826885!3d40.69767006363309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQxJzUxLjYiTiA3NMKwMTUnMzYuOCJX!5e0!3m2!1sen!2sus!4v1731860000000!5m2!1sen!2sus"
              style={{ width: "100%", height: "400px", border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>
    </>
  );
};

export default SingleVilla;
