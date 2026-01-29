import React, { useState } from "react";
import { useParams } from "react-router-dom";

function JobDetails({ jobs }) {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    location: "",
    dob: ""
  });

  const [resume, setResume] = useState(null);
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState("");

  if (!job) {
    return <p>Job not found</p>;
  }

  // Handle input change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Resume validation
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type !== "application/pdf") {
      setError("Please upload PDF file only");
      setResume(null);
      return;
    }

    setError("");
    setResume(file);
  };

  // Apply job
  const handleApply = () => {
    const {
      name,
      email,
      phone,
      address,
      gender,
      location,
      dob
    } = user;

    if (
      !name ||
      !email ||
      !phone ||
      !address ||
      !gender ||
      !location ||
      !dob
    ) {
      setError("Please fill all required details");
      return;
    }

    if (!resume) {
      setError("Please upload your resume");
      return;
    }

    setError("");
    setApplied(true);

    // Save applied job data (for demo)
    console.log("Applied Job Details:", {
      jobId: job.id,
      ...user,
      resume: resume.name
    });
  };

  return (
    <div className="container">
      <h2>{job.title}</h2>

      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Description:</b> {job.description}</p>

      {!applied ? (
        <>
          <h3>Apply for this job</h3>

          {/* User Details */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={user.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={user.address}
            onChange={handleChange}
          />

          {/* Gender */}
          <select
            name="gender"
            value={user.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            name="location"
            placeholder="Present Location"
            value={user.location}
            onChange={handleChange}
          />

          <input
            type="date"
            name="dob"
            value={user.dob}
            onChange={handleChange}
          />

          {/* Resume Upload */}
          <input
            type="file"
            accept=".pdf"
            onChange={handleResumeChange}
          />

          {error && (
            <p style={{ color: "red", marginTop: "10px" }}>
              {error}
            </p>
          )}

          <button onClick={handleApply} style={{ marginTop: "15px" }}>
            Apply Job
          </button>
        </>
      ) : (
        <p style={{ color: "green", fontWeight: "bold", marginTop: "15px" }}>
          ✅ Application submitted successfully!
        </p>
      )}
    </div>
  );
}

export default JobDetails;