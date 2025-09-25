import React, { useState, useContext, createContext } from "react";
import api from "../utils/axios";
const PollContext = createContext();

export const PollProvider = ({ children }) => {
  const [polls, setPolls] = useState([]);
  const [currentPoll, setCurrentPoll] = useState("");

  const getPolls = () => {
    api
      .get("/polls/list?limit=10")
      .then((response) => {
        setPolls(response?.data);
      })
      .catch((error) => {
        console.log("get polls error", error);
      });
  };

  const values = { polls, setPolls, getPolls, currentPoll, setCurrentPoll };
  
  return <PollContext.Provider value={values}>{children}</PollContext.Provider>;
};

export const usePolls = () => useContext(PollContext);
