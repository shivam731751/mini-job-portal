import { useState } from "react";

function AddJobForm({ onJobAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          salary: Number(formData.salary),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add job");
      }

      const newJob = await response.json();

      onJobAdded(newJob);

      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        jobType: "Full-time",
        description: "",
      });

      alert("Job added successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a Job</h2>

      <input name="title" placeholder="Job title" value={formData.title} onChange={handleChange} required />
      <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <input name="salary" type="number" min="1" placeholder="Annual salary in INR" value={formData.salary} onChange={handleChange} required />

      <select name="jobType" value={formData.jobType} onChange={handleChange}>
        <option value="Full-time">Full-time</option>
        <option value="Internship">Internship</option>
        <option value="Part-time">Part-time</option>
      </select>

      <textarea name="description" placeholder="Job description" value={formData.description} onChange={handleChange} required />

      <button type="submit">Add Job</button>
    </form>
  );
}

export default AddJobForm;