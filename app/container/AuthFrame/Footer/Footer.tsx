import React from "react";
import "./Footer.scss";

const Footer = () => {
  return (
    <div className="auth-footer">
      <div>© {new Date().getFullYear()} Package Panther</div>
      <div className="links">
        <a href="#">Privacy policy</a>
        <a href="#">Terms of use</a>
        <a href="#">Support</a>
      </div>
    </div>
  );
};

export default Footer;


