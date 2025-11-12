import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPostJob } from "../../../redux/employerslice/PostJobSlice";

const jobTypes = ["Full-Time", "Part-Time", "Internship", "Contract"];

const Postjob = () => {
  const dispatch = useDispatch();
  const { postJobLoading, postJobError } = useSelector(
    (state) => state.postjobs
  );

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    skillsRequired: "",
    jobType: "Full-Time",
    location: "",
    salary: "",
    category: "",
    education: "",
    openings: 1,
    deadline: "",
  });

  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "openings" ? parseInt(value, 10) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const postData = {
      ...formData,
      skillsRequired: formData.skillsRequired
        .split(",")
        .map((skill) => skill.trim()),
    };
    dispatch(createPostJob(postData))
      .unwrap()
      .then(() => {
        setSuccessMessage("Job posted successfully!");
        setFormData({
          title: "",
          description: "",
          requirements: "",
          skillsRequired: "",
          jobType: "Full-Time",
          location: "",
          salary: "",
          category: "",
          education: "",
          openings: 1,
          deadline: "",
        });
        setTimeout(() => setSuccessMessage(null), 3000);
      });
  };

  return (
    <div className="max-w-4xl mx-auto mt-3 bg-white shadow-lg rounded-lg p-5 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold text-blue-600 flex items-center gap-2">
          🚀 Post a New Job
        </h2>
      </div>

      <hr className="mb-6" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Job Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Job Type
            </label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {jobTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Salary
            </label>
            <input
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Education
            </label>
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Openings
            </label>
            <input
              type="number"
              name="openings"
              value={formData.openings}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Skills Required (comma separated)
          </label>
          <input
            type="text"
            name="skillsRequired"
            value={formData.skillsRequired}
            onChange={handleChange}
            placeholder="e.g., React, Node.js, MongoDB"
            className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Job Requirements
          </label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            rows="2"
            placeholder="List any specific requirements..."
            className="w-full border border-gray-300 rounded-lg px-4 py-21focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Job Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Describe responsibilities, goals, and expectations..."
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={postJobLoading}
          className={`w-full py-3 font-semibold text-white rounded-lg transition-all duration-300 ${
            postJobLoading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {postJobLoading ? "Posting..." : "Post Job"}
        </button>

        {/* Success & Error Messages */}
        {successMessage && (
          <div className="mt-4 bg-green-100 text-green-800 px-4 py-2 rounded-lg text-center">
            {successMessage}
          </div>
        )}
        {postJobError && (
          <div className="mt-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg text-center">
            {postJobError}
          </div>
        )}
      </form>
    </div>
  );
};

export default Postjob;
