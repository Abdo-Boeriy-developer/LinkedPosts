import React, { createContext, useEffect, useState } from "react";
import { getUserDataApi } from "../Services/authServices";

export const StoreContext = createContext(null);

const AuthContext = ({ children }) => {
  const [isLogedIn, setIsLogedIn] = useState(
    localStorage.getItem("token") != null
  );
  const [userData, setUserData] = useState(null);

  const getLoagedUserData = async () => {
    const response = await getUserDataApi();
    if (response.message) {
      setUserData(response.user);
    }
  };

  useEffect(() => {
    if (isLogedIn) {
      getLoagedUserData();
    }
  }, [isLogedIn]);

  const value = {
    isLogedIn,
    setIsLogedIn,
    userData,
    setUserData,
  };
  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export default AuthContext;
