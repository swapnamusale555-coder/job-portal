/*import { useState } from "react";
import JobForm from "../components/JobForm";

function EditJob() {

  const [formData, setFormData] = useState({
    title: "Frontend Developer",
    industry: "IT",
    salary: "6 LPA",
    experience: "2 Years",
    joiningDate: "2026-06-01",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Job Updated Successfully");
  };

  return (
    <div className="container">

      <h1 className="heading">Edit Job</h1>

      <JobForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        btnText="Update Job"
      />
    </div>
  );
}

export default EditJob;*/



import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import JobForm from "../components/JobForm";

function EditJob({ jobs, setJobs }) {

  const navigate = useNavigate();

  const { id } = useParams();

  const currentJob = jobs.find(
    (job) => job.id === Number(id)
  );

  const [formData, setFormData] = useState(currentJob);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const updatedJobs = jobs.map((job) =>
      job.id === Number(id)
        ? formData
        : job
    );

    setJobs(updatedJobs);

    alert("Job Updated Successfully");

    navigate("/");
  };

  return (
    <div className="container">

      <h1 className="heading">
        Edit Job
      </h1>

      <JobForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        btnText="Update Job"
      />

    </div>
  );
}

export default EditJob;