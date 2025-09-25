import React, { useState, useContext, createContext,useEffect } from "react";
import api from "../utils/axios";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState("");


  useEffect(() => {
    const token =  localStorage.getItem("authToken");
    setToken(token);
  }, [])
  

  const loginNow = (credentials) => {
    api
      .post("/user/login", credentials)
      .then((response) => {
        const the_token = response?.data?.token;
        setToken(the_token)
        localStorage.setItem("authToken", the_token);
      })
      .catch((error) => {
        console.log("login error", error);
      });
  };
  const createAccount = (credentials) => {
    api
      .post("/user/register", credentials)
      .then((response) => {
        const the_token = response?.data?.token;
        setToken(the_token)
        localStorage.setItem("authToken", the_token);
      })
      .catch((error) => {
        console.log("login error", error);
      });
  };

  return (
    <AuthContext.Provider value={{ token, setToken, loginNow, createAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
