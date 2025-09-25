import React, { useState, useContext, createContext } from "react";
import api from "../utils/axios";
import { useNavigate } from "react-router-dom";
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
  const insertPoll = (title, options) => {
    api
      .post("/polls/create", { title, options })
      .then((response) => {
        console.log("poll created", response.data);
        return response.data;
      })
      .catch((error) => {
        console.log("insert poll error", error);
      });
  };
 const insertVote = (pollId,optionId) => {
    api
      .post("/vote/insert", { pollId, optionId })
      .then((response) => {
        console.log("vote created", response.data);
        alert("Vote submitted successfully!");
        return response.data;
      })
      .catch((error) => {
        console.log("insert poll error", error);
      });
  };
  const values = {
    polls,
    setPolls,
    getPolls,
    currentPoll,
    setCurrentPoll,
    insertPoll,
    insertVote
  };

  return <PollContext.Provider value={values}>{children}</PollContext.Provider>;
};

export const usePolls = () => useContext(PollContext);
