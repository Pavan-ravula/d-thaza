import React, { useState } from "react";
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import {
//   faLayerGroup,
  faArrowRightToBracket,
  faRightFromBracket,
  faUserPlus,
  faBasketShopping,
  faStore
} from "@fortawesome/free-solid-svg-icons";
import AuthModal from "./Authmodel";

const Navbar = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState("signin");
  const navigate=useNavigate();

  // const token = localStorage.getItem("token");
  const isSignedUp = localStorage.getItem("userSignedUp");
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };
  const gotocart=()=>{
    navigate('/Subcategories');
  }
  const gotoorders=()=>{
    navigate('/Orders');
  }

  return (
    <>
      <nav className="custom-navbar">
        {/* LEFT */}
        <div className="nav-left" onClick={()=>navigate('/')}>
          <img src="./WhatsApp Image 2025-12-20 at 11.08.36 AM.jpeg"alt="" className="logo"/>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <div className="nav-item" onClick={gotocart}>
            <FontAwesomeIcon icon={faBasketShopping} />
            <span className="nav-text">Categories</span>
          </div>
          <div className="nav-item" onClick={gotoorders}>
            <FontAwesomeIcon icon={faStore} />
            <span className="nav-text">My Orders</span>
          </div>
          

           {!isSignedUp && !token && (
                      <div
                        className="nav-item"
                        onClick={() => {
                          setAuthType("signup");
                          setShowAuth(true);
                        }}
                      >
                        <FontAwesomeIcon icon={faUserPlus} />
                        <span className="nav-text">Signup</span>
                      </div>
                    )}
          
                    {/* 🔹 SIGNED UP BUT NOT LOGGED IN → SIGNIN */}
                    {isSignedUp && !token && (
                      <div
                        className="nav-item"
                        onClick={() => {
                          setAuthType("signin");
                          setShowAuth(true);
                        }}
                      >
                        <FontAwesomeIcon icon={faArrowRightToBracket} />
                        <span className="nav-text">Signin</span>
                      </div>
                    )}
          
                    {/* 🔹 LOGGED IN → LOGOUT */}
                    {token && (
                      <div className="nav-item" onClick={handleLogout}>
                        <FontAwesomeIcon icon={faRightFromBracket} />
                        <span className="nav-text">Logout</span>
                      </div>
                    )}
                  </div>
                </nav>

      {showAuth && (
        <AuthModal
          type={authType}
          onClose={() => setShowAuth(false)}
          switchType={(type) => setAuthType(type)}
        />
      )}
    </>
  );
};

export default Navbar;
