import React from "react";
import { RiFacebookBoxLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
      <section id="contact">
        <h1>CONTACT US</h1>

        <p>
          We’re here to help you find your next rental home with confidence.
          Whether you have questions, need support, or want to learn more about
          UrbanLease, our team is always ready to assist.
        </p>

        <p>
          Reach out to us anytime — your comfort and convenience are our top
          priorities.
        </p>

        <div className="container">
          <img src="/about.jpg" alt="about" />

          <div className="content">
            <h3>Let's Connect</h3>

            <div>
              <p>Phone</p>
              <span>+1 (347) 555-8920</span>
            </div>

            <div>
              <p>Email</p>
              <span>support@urbanlease.com</span>
            </div>

            <div>
              <p>Address</p>
              <span>New York, USA · Manhattan Office</span>
            </div>

            <ul>
              <Link to="https://facebook.com" target="_blank">
                <RiFacebookBoxLine />
              </Link>
              <Link to="https://facebook.com" target="_blank">
                <RiFacebookBoxLine />
              </Link>
              <Link to="https://facebook.com" target="_blank">
                <RiFacebookBoxLine />
              </Link>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
