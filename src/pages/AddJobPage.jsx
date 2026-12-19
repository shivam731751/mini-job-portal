
import AddJobForm from "../components/AddJobForm";

function AddJobPage() {
  return (
    <section className="page-container">
      <h1>Add a Job</h1>
      <p>Fill in the details to post a new job.</p>

      <AddJobForm
        onJobAdded={(newJob) => {
          alert("Job added successfully!");
        }}
      />
    </section>
  );
}

export default AddJobPage;
