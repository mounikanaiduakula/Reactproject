import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function JobCard({ job }) {

  useEffect(() => {
    if (!job?.title || !job?.company || !job?.location) {
      alert("Job details are incomplete. Please fill all required fields.");
    }
  }, [job]);

  if (!job?.title || !job?.company || !job?.location) {
    return null; // do not render card if data is missing
  }

  return (
    <div className="card">
      <h4>{job.title}</h4>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <Link to={`/job/${job.id}`}>View Details</Link>
    </div>
  );
}

export default JobCard;