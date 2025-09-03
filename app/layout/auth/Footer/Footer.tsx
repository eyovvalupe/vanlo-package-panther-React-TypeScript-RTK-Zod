import React from "react";
import "./Footer.scss";
import pawBottom from "./paw-bottom.svg";

const Footer = () => {
  return (
    <div className="auth-footer">
      <div className="footer-content">
        <div>© {new Date().getFullYear()} Package Panther</div>
        <div className="links">
          <a href="#">Privacy policy</a>
          <a href="#">Terms of use</a>
          <a href="#">Support</a>
        </div>
      </div>

      {/* Bottom paw decoration */}
      <div className="footer-paw-decoration">
        <img src={pawBottom} alt="" className="paw-bottom" />
      </div>
    </div>
  );
};

export default Footer;
