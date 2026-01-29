import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddJob({ addJob }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob({
      id: Date.now(),
      title,
      company,
      location,
      description: "New Job"
    });
    navigate("/");
  };

  return (
    <div className="container">
      <h3>Post a Job</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Job Title" onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Company" onChange={(e) => setCompany(e.target.value)} />
        <input placeholder="Location" onChange={(e) => setLocation(e.target.value)} />
        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJob;