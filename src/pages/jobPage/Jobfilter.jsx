import React, { useState } from "react";
import { FaFilter } from "react-icons/fa";

const Jobfilter = ({ filters, setFilters }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [tempFilters, setTempFilters] = useState(filters);

  // 🔹 Apply filter when user clicks "Apply"
  const handleApply = () => {
    setFilters(tempFilters);
    setShowFilters(false);
  };

  // 🔹 Reset filter
  const handleReset = () => {
    const reset = { search: "", category: "", jobType: "", experience: "", salary: "" };
    setTempFilters(reset);
    setFilters(reset);
    setShowFilters(false);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md flex flex-col gap-4 mb-6">
      {/*  Search Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <input
          type="text"
          placeholder="Search here..."
          value={tempFilters.search}
          onChange={(e) =>
            setTempFilters({ ...tempFilters, search: e.target.value })
          }
          className="border border-gray-300 px-4 py-1 rounded-md w-full sm:w-2/3 focus:ring-2 focus:ring-teal-400 outline-none"
        />

        {/* Toggle Filter Button for small screens */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600 transition-all sm:hidden"
        >
          <FaFilter /> {showFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      {/*  Filters Section */}
      <div
        className={`${
          showFilters ? "flex" : "hidden"
        } sm:flex flex-wrap gap-3 items-center justify-between mt-3`}
      >
        {/* Category */}
        <select
          value={tempFilters.category}
          onChange={(e) =>
            setTempFilters({ ...tempFilters, category: e.target.value })
          }
          className="border border-gray-300 px-3 py-1 text-sm rounded-md w-full sm:w-auto"
        >
          <option value="">All Categories</option>
          <option value="IT">IT</option>
          <option value="Marketing">Marketing</option>
          <option value="Design">Design</option>
          <option value="Medical">Medical</option>
          <option value="Finance">Finance</option>
        </select>

        {/* Job Type */}
        <select
          value={tempFilters.jobType}
          onChange={(e) =>
            setTempFilters({ ...tempFilters, jobType: e.target.value })
          }
          className="border border-gray-300 px-3 py-1 text-sm rounded-md w-full sm:w-auto"
        >
          <option value="">All Types</option>
          <option value="Full-Time">Full Time</option>
          <option value="Part-Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>

        {/* Experience */}
        {/* <select
          value={tempFilters.experience}
          onChange={(e) =>
            setTempFilters({ ...tempFilters, experience: e.target.value })
          }
          className="border border-gray-300 px-3 py-1 text-sm rounded-md w-full sm:w-auto"
        >
          <option value="">All Experience</option>
          <option value="Fresher">Fresher</option>
          <option value="1-3 Years">1-3 Years</option>
          <option value="3-5 Years">3-5 Years</option>
          <option value="5+ Years">5+ Years</option>
        </select> */}

        {/* Salary */}
        <select
          value={tempFilters.salary}
          onChange={(e) =>
            setTempFilters({ ...tempFilters, salary: e.target.value })
          }
          className="border border-gray-300 px-3 py-1 text-sm rounded-md w-full sm:w-auto"
        >
          <option value="">Any Salary</option>
          <option value="20000">₹20,000+</option>
          <option value="40000">₹40,000+</option>
          <option value="60000">₹60,000+</option>
          <option value="100000">₹1,00,000+</option>
        </select>

        {/* Apply & Reset Buttons */}
        <div className="flex gap-3 mt-2 sm:mt-0">
          <button
            onClick={handleApply}
            className="bg-teal-600 text-white px-4 py-1 text-sm rounded-md hover:bg-teal-700 transition"
          >
            Apply Filters
          </button>
          <button
            onClick={handleReset}
            className="border border-gray-400 px-4 py-1 text-sm rounded-md text-gray-700 hover:bg-gray-100 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Jobfilter;
