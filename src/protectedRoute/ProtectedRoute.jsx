import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { StoreContext } from "../Context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isLogedIn } = useContext(StoreContext);
  return isLogedIn ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
