import React from "react";
import { usePolls } from "../context/PollContext";

import "./styles/poll.css";
function PollDetails() {
  const { currentPoll } = usePolls();
  return (
    <div className="container d-flex justify-items-center">
      <div className="col-md-8">
        <h1>poll details</h1>
        <div className="header p-3">
          <h5 className="">{currentPoll?.title}</h5>
          {currentPoll?.options?.map((option) => 
          <button className="btn bg-white d-flex w-100 my-2">
            {option?.text}
          </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PollDetails;
