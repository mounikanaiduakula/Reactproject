import React, { useState } from "react";
import JobCard from "./JobCard";

function JobList({ jobs, deleteJob }) {
  const [searchTerm, setSearchTerm] = useState("");

  // filter jobs based on search input
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h3>Available Jobs</h3>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by job title, company, or location..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            deleteJob={deleteJob}
          />
        ))
      ) : (
        <p>No jobs found</p>
      )}
    </div>
  );
}

export default JobList;