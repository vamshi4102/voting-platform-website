import React from "react";
import { Link } from "react-router-dom";
import { usePolls } from "../context/PollContext";

function PollCard({ poll }) {
  const { setCurrentPoll } = usePolls();
  const options = poll?.options;
  const totalVotes = options.reduce((sum, item) => sum + item.votes, 0);
  return (
    <div className="border my-1 p-3">
      <h6 className="">{poll?.title}</h6>
      <p>Votes: {totalVotes || 0}</p>
      <button
        className="btn bg-light align-self-end d-flex ms-auto"
        onClick={() => setCurrentPoll(poll)}
      >
        <Link to={"/poll"}>view</Link>
      </button>
    </div>
  );
}

export default PollCard;
