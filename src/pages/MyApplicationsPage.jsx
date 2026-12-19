
import { useEffect, useState } from "react";

function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchApplications() {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/applications/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch applications");
        }

        setApplications(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  if (loading) {
    return <p>Loading your applications...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="page-container">
      <h1>My Applications</h1>
      <p>Jobs you have applied for.</p>

      {applications.length === 0 ? (
        <p>You have not applied for any jobs yet.</p>
      ) : (
        applications.map((application) => {
          const job = application.job;

          if (!job) return null;

          return (
            <div className="application-card" key={application._id}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Salary: ₹{Number(job.salary || 0).toLocaleString("en-IN")}/year</p>
              <p>Type: {job.jobType}</p>
              <p>Status: {application.status}</p>
              <p>
                Applied On:{" "}
                {new Date(application.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          );
        })
      )}
    </section>
  );
}

export default MyApplicationsPage;
