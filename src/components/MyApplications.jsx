function MyApplications({ applications }) {
  return (
    <section className="applications">
      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p>You have not applied for any jobs yet.</p>
      ) : (
        applications.map((job) => (
          <div className="application-card" key={job._id}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <p>Status: Applied</p>
          </div>
        ))
      )}
    </section>
  );
}

export default MyApplications;