import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import JobList from "./components/JobList";
import AddJob from "./components/AddJob";
import JobDetails from "./components/JobDetails";
import jobsData from "./data/jobs";

function App() {
  const [jobs, setJobs] = useState(jobsData);

  const addJob = (job) => {
    setJobs([...jobs, job]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<JobList jobs={jobs} />} />
        <Route path="/add" element={<AddJob addJob={addJob} />} />
        <Route path="/job/:id" element={<JobDetails jobs={jobs} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;