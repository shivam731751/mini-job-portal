
function JobCard({
  job,
  onApply,
  isApplied,
  onDelete,
  isAdmin,
  isApplying,
}) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>Company: {job.company}</p>
      <p>Location: {job.location}</p>
      <p>
        Salary: ₹{Number(job.salary || 0).toLocaleString("en-IN")}/year
      </p>
      <p>Type: {job.jobType}</p>
      <p>{job.description}</p>

      {isAdmin ? (
        <button onClick={() => onDelete(job._id)}>
          Delete Job
        </button>
      ) : (
        <button
          onClick={() => onApply(job)}
          disabled={isApplied || isApplying}
        >
          {isApplying
            ? "Applying..."
            : isApplied
              ? "Applied"
              : "Apply Now"}
        </button>
      )}
    </div>
  );
}

export default JobCard;
