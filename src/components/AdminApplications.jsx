
import { useEffect, useState } from "react";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    async function fetchApplications() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/applications/admin",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load applications");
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

  if (loading) return <p>Loading applicants...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="job-list">
      <h2>Job Applications</h2>

      {applications.length === 0 ? (
        <p>No users have applied yet.</p>
      ) : (
        applications.map((application) => {
          const applicant = application.user;
          const job = application.job;

          if (!applicant || !job) return null;

          return (
            <div className="job-card" key={application._id}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>

              <hr />

              <h4>Applicant Details</h4>
              <p>Name: {applicant.name}</p>
              <p>Email: {applicant.email}</p>
              <p>Phone: {applicant.phone || "Not provided"}</p>
              <p>Location: {applicant.location || "Not provided"}</p>
              <p>College: {applicant.college || "Not provided"}</p>
              <p>Degree: {applicant.degree || "Not provided"}</p>
              <p>Skills: {applicant.skills || "Not provided"}</p>
              <p>Applied On: {new Date(application.createdAt).toLocaleString()}</p>
              <p>Status: {application.status}</p>

              {applicant.profilePhoto && (
                <img
                  src={`http://localhost:5000${applicant.profilePhoto}`}
                  alt="Applicant"
                  width="90"
                  height="90"
                  style={{ objectFit: "cover", borderRadius: "50%" }}
                />
              )}

              {applicant.resume && (
                <p>
                  <a
                    href={`http://localhost:5000${applicant.resume}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Resume
                  </a>
                </p>
              )}
            </div>
          );
        })
      )}
    </section>
  );
}

export default AdminApplications;

