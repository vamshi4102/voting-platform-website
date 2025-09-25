import React from "react";
import { usePolls } from "../context/PollContext";

import "./styles/poll.css";
function PollDetails() {
  const { currentPoll,insertVote,setCurrentPoll } = usePolls();
  
  const updatePoll = (id) => { 
    const newPoll = {...currentPoll};
    newPoll.isVoted = id;
    setCurrentPoll(newPoll);
   }
  return (
    <div className="container mt-5 d-flex justify-items-center">
      <div className="col-md-8">
        <h1>poll details</h1>
        <div className="header p-3">
          <h5 className="">{currentPoll?.title}</h5>
          {currentPoll?.options?.map((option,index) => 
          <button disabled={currentPoll?.isVoted} className={`btn ${!currentPoll?.isVoted?"bg-white":currentPoll?.isVoted === option?._id ?"bg-primary":"bg-white" } d-flex w-100 my-2` } key={index} onClick={()=>{updatePoll(option._id),insertVote(currentPoll._id,option._id)}}>
            {option?.text}
          </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PollDetails;
