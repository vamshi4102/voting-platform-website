import React, { useState } from "react";
import "./styles/addPoll.css";
import { usePolls } from "../context/PollContext";
import { useNavigate } from "react-router-dom";

function AddPoll() {
  const { insertPoll } = usePolls();
    const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const removeOption = (index) => {
    let newOptions = [...options];
    if (newOptions.length > 2) {
      newOptions.splice(index, 1);
    }
    setOptions(newOptions);
  };

  const enterOption = (e, index) => {
    const newOptions = [...options];
    newOptions[index] = e.target.value;
    setOptions(newOptions);
  };

  const submitPoll = () => {
    if (title.trim() === "") {
      alert("enter title");
    } else {
      for (let i = 0; i < options.length; i++) {
        if (!options[i].trim()) {
          alert(`Please enter option ${i + 1}`);
          return;
        }
      }
     const insert = insertPoll(title, options);
      navigate("/polls")
    }
  };

  return (
    <div className="container py-5">
      <h1>Add a poll</h1>
      <hr />
      <input
        type="text"
        className="title form-control my-3"
        placeholder="Untitled Poll"
        onChange={(e) => setTitle(e.target.value)}
      />
      <label htmlFor="">Options</label>
      {options.map((option, index) => (
        <div className="d-flex" key={index}>
          <button
            className="btn text-danger"
            onClick={() => removeOption(index)}
          >
            X
          </button>
          <input
            type="text"
            className="form-control my-2"
            placeholder={`Option ${index + 1}`}
            onChange={(e) => enterOption(e, index)}
            value={option}
          />
        </div>
      ))}
      <div className="d-flex justify-content-between">
        <button
          disabled={options.length === 6}
          className={`btn ${
            options.length === 6 ? "btn-outline-secondary" : "btn-outline-info"
          }`}
          onClick={addOption}
        >
          Add Option
        </button>
        <button className="btn btn-primary" onClick={submitPoll}>
          Submit Poll
        </button>
      </div>
    </div>
  );
}

export default AddPoll;
