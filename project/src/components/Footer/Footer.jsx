import React from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      <footer className={isHomePage ? "homePage_footer otherPage_footer" : "otherPage_footer"}>
        <div className="container">
          <h4>URBANLEASE RENTALS</h4>

          <p>
            UrbanLease brings you trusted, high-quality rental homes across the USA. 
            Our mission is to make finding your next home simple, transparent, 
            and stress-free with verified listings and modern living options.
          </p>

          <ul>
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <Link to={"/termsandconditions"}>Terms & Conditions</Link>
            </li>
            <li>
              <Link to={"/contact"}>Contact</Link>
            </li>
          </ul>
        </div>

        <div className="container">
          <h4>Connect with Us</h4>

          <p>+1 (347) 555-8920</p>
          <p>support@urbanlease.com</p>
          <p>© {new Date().getFullYear()} UrbanLease. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
