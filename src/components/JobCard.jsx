import { Link } from "react-router-dom";

function JobCard({ job, deleteJob }) {

  const applyJob = () => {

    alert("Applied Successfully");
  };

  return (

    <div className="card">

      <h2>{job.title}</h2>

      <p><b>Industry:</b> {job.industry}</p>

      <p><b>Salary:</b> {job.salary}</p>

      <p><b>Experience:</b> {job.experience}</p>

      <p><b>Joining Date:</b> {job.joiningDate}</p>

      <div className="btns">

        <Link to={`/edit/${job.id}`}>
          <button>Edit</button>
        </Link>

        <button onClick={() => deleteJob(job.id)}>
          Delete
        </button>

        <button onClick={applyJob}>
          Apply
        </button>

      </div>

    </div>
  );
}

export default JobCard;