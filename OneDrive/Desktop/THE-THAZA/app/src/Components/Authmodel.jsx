import React from "react";
import "./Authmodel.css";
import Signin from "./Signin";
import Signup from "./Signup";

const Authmodel = ({ type, onClose, switchType }) => {
  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="close-btn" onClick={onClose}>×</button>

        {type === "signin" ? <Signin /> : <Signup />}

        <p className="switch-text">
          {type === "signin" ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => switchType("signup")}>Signup</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => switchType("signin")}>Signin</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Authmodel;
