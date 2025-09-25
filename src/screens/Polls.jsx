import React, { useEffect } from "react";
import "./styles/poll.css";
import PollCard from "../components/PollCard";
import { usePolls } from "../context/PollContext";
import { Link } from "react-router-dom";
function Polls() {
  const { getPolls, polls } = usePolls();
  console.log("polls--polls", polls);
  useEffect(() => {
    getPolls();
  }, []);

  return (
    <div className="container d-flex justify-items-center">
      <div className="col-md-8">
        <div className="header p-5">
          <h1>Participate in voting</h1>
          <p>Voting is not only our right—it is our power" — Loung Ung.</p>
          <Link to={"/add-poll"}>Add poll</Link>
        </div>
        <div className="body">
          {polls && polls?.posts?.map((poll) => <PollCard poll={poll} />)}
        </div>
      </div>
    </div>
  );
}

export default Polls;
