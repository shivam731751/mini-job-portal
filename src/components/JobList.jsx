import AdminApplications from "./AdminApplications";
import { useEffect, useState } from "react";
import JobCard from "./JobCard";

const API = "http://localhost:5000/api";

function JobList() {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applyingJob, setApplyingJob] = useState(null);

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All");
    const [jobType, setJobType] = useState("All");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isAdmin = user?.role === "admin";

    // Jobs aur user's applications MongoDB se load karo
    useEffect(() => {
        async function fetchData() {
            try {
                const [jobsResponse, applicationsResponse] =
                    await Promise.all([
                        fetch(`${API}/jobs`, {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }),
                        fetch(`${API}/applications/my`, {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }),
                    ]);

                if (!jobsResponse.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                if (!applicationsResponse.ok) {
                    throw new Error("Failed to fetch applications");
                }

                const jobsData = await jobsResponse.json();
                const applicationsData =
                    await applicationsResponse.json();

                setJobs(jobsData);
                setApplications(applicationsData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [token]);

    // MongoDB mein job application save karo
    async function handleApply(job) {
        if (isAdmin) return;

        try {
            setApplyingJob(job._id);

            const response = await fetch(`${API}/applications`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    jobId: job._id,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Application failed");
            }

            setApplications((prev) => [
                ...prev,
                data.application,
            ]);

            alert("Application submitted successfully!");
        } catch (err) {
            alert(err.message);
        } finally {
            setApplyingJob(null);
        }
    }

    // Admin job delete karega
    async function handleDelete(jobId) {
        try {
            const response = await fetch(
                `${API}/jobs/${jobId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete job");
            }

            setJobs((prev) =>
                prev.filter((job) => job._id !== jobId)
            );
        } catch (err) {
            alert(err.message);
        }
    }


    // if (isAdmin) {
    //     return <AdminApplications />;
    // }


    if (loading) {
        return <p>Loading jobs...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const filteredJobs = jobs.filter((job) => {
        const query = search.toLowerCase();

        const matchesSearch =
            job.title?.toLowerCase().includes(query) ||
            job.company?.toLowerCase().includes(query);

        const matchesLocation =
            location === "All" || job.location === location;

        const matchesJobType =
            jobType === "All" || job.jobType === jobType;

        return matchesSearch && matchesLocation && matchesJobType;
    });

    return (
        <section className="job-list">
            <h2>Find Your Dream Job</h2>

            <input
                type="text"
                placeholder="Search by job title or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            >
                <option value="All">All Locations</option>

                {[...new Set(jobs.map((job) => job.location))]
                    .filter(Boolean)
                    .map((loc) => (
                        <option key={loc} value={loc}>
                            {loc}
                        </option>
                    ))}
            </select>

            <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
            >
                <option value="All">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Part-time">Part-time</option>
            </select>

            {jobs.length === 0 ? (
                <p>No jobs available yet.</p>
            ) : filteredJobs.length === 0 ? (
                <p>No matching jobs found.</p>
            ) : (
                <div className="job-list">
                    {filteredJobs.map((job) => {
                        const isApplied = applications.some(
                            (application) =>
                                application.job?._id === job._id ||
                                application.job === job._id
                        );

                        return (
                            <JobCard
                                key={job._id}
                                job={job}
                                onApply={handleApply}
                                isApplied={isApplied}
                                onDelete={handleDelete}
                                isAdmin={isAdmin}
                                isApplying={applyingJob === job._id}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default JobList;
