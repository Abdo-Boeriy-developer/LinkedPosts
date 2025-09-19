import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Context/AuthContext";

const Navbar = () => {
  const { isLogedIn, setIsLogedIn, setUserData } = useContext(StoreContext);

  const navigate = useNavigate();

  function logOut() {
    localStorage.removeItem("token");
    setIsLogedIn(null);
    setUserData(null);
    navigate("/login");
  }

  return (
    <div className="p-5 bg-gray-500 text-white">
      <div className="container flex justify-between items-center px-5">
        <div className="logo">
          <h2>Social App</h2>
        </div>
        <Link to="/profilePage">Profile Page</Link>
        <div className="flex items-center gap-5">
          {isLogedIn ? (
            <button
              className="bg-red-400 cursor-pointer p-2 rounded-2xl px-4"
              onClick={logOut}
            >
              Log Out
            </button>
          ) : (
            <>
              <Link to="/login">
                <button className="bg-amber-400 p-2 rounded-2xl px-4 cursor-pointer">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="bg-red-200 p-2 rounded-2xl px-4 cursor-pointer">
                  SingUp
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
