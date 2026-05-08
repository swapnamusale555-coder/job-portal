/*import { useState } from "react";
import JobForm from "../components/JobForm";

function AddJob() {

  const [formData, setFormData] = useState({
    title: "",
    industry: "",
    salary: "",
    experience: "",
    joiningDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Job Added Successfully");

    console.log(formData);

    setFormData({
      title: "",
      industry: "",
      salary: "",
      experience: "",
      joiningDate: "",
    });
  };

  return (
    <div className="container">

      <h1 className="heading">Add Job</h1>

      <JobForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        btnText="Add Job"
      />
    </div>
  );
}

export default AddJob;*/


import { useState } from "react";
import { useNavigate } from "react-router-dom";

import JobForm from "../components/JobForm";

function AddJob({ jobs, setJobs }) {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    industry: "",
    salary: "",
    experience: "",
    joiningDate: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newJob = {
      id: jobs.length + 1,
      ...formData,
    };

    setJobs([...jobs, newJob]);

    alert("Job Added Successfully");

    navigate("/");
  };

  return (
    <div className="container">

      <h1 className="heading">
        Add Job
      </h1>

      <JobForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        btnText="Add Job"
      />

    </div>
  );
}

export default AddJob;