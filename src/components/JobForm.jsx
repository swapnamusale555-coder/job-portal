function JobForm({
  formData,
  handleChange,
  handleSubmit,
  btnText,
}) {
  return (
    <form className="form" onSubmit={handleSubmit}>

      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="industry"
        placeholder="Industry"
        value={formData.industry}
        onChange={handleChange}
      />

      <input
        type="text"
        name="salary"
        placeholder="Salary"
        value={formData.salary}
        onChange={handleChange}
      />

      <input
        type="text"
        name="experience"
        placeholder="Experience"
        value={formData.experience}
        onChange={handleChange}
      />

      <input
        type="date"
        name="joiningDate"
        value={formData.joiningDate}
        onChange={handleChange}
      />

      <button>{btnText}</button>
    </form>
  );
}

export default JobForm;