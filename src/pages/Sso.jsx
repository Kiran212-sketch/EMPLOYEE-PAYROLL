import React from "react";
import character from "../images/image.png";
import "../styles/Sso.css";
 
function Sso() {
  return (
    <div className="container">
      <div className="top">
        <img src={character} alt="Illustration" className="illustration" />
      </div>
      <div className="bottom">
        <div className="form-container">
          <p>Log in using your SSO credentials.</p>
          <input type="email" placeholder="Email Address" />
          <button>Next</button>
          <a href="/" className="alt-login">
            Log in without SSO
          </a>
        </div>
      </div>
    </div>
  );
}
 
export default Sso;