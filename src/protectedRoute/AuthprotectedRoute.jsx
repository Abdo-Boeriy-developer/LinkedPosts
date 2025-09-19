import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { StoreContext } from "../Context/AuthContext";
import { is } from "zod/locales";

const AuthprotectedRoute = ({ children }) => {
  const { isLogedIn } = useContext(StoreContext);

  if (isLogedIn) {
    <Navigate to={"/login"} />;
  }

  return children;
};

export default AuthprotectedRoute;
