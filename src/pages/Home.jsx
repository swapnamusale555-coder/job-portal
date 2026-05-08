import JobCard from "../components/JobCard";

function Home({ jobs, setJobs }) {

  const deleteJob = (id) => {

    alert("Job Deleted Successfully");

    const filteredJobs = jobs.filter(
      (job) => job.id !== id
    );

    setJobs(filteredJobs);
  };

  return (

    <div className="container">

      <h1 className="heading">
        Available Jobs
      </h1>

      <div className="job-grid">

      {
  jobs.map((job) => (

    <JobCard
      key={job.id}
      job={job}
      deleteJob={deleteJob}
    />

  ))
}

      </div>

    </div>
  );
}

export default Home;