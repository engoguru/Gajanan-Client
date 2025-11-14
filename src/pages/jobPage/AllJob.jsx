import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Jobfilter from "./Jobfilter";
import JobList from "./JobList";
import { fetchJobs } from "../../redux/slice/Jobsslice";
import { useSearchParams } from "react-router-dom";

const AllJob = () => {
  const dispatch = useDispatch();
 const [searchParams] = useSearchParams();
const queryValue = searchParams.get("query");
  const { items, loading } = useSelector((state) => state?.jobs);
console.log(query,"erhf")
  // 🔹 Filters (controlled by JobFilter)
  const [filters, setFilters] = useState({
    category: "",
    search: "",
    jobType: "",
  });

  // ✅ Fetch jobs whenever filters change
  useEffect(() => {
    dispatch(fetchJobs(filters));
  }, [dispatch, filters]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-10 px-4 md:px-10 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl mb-5 text-center">
        <h2 className="text-3xl font-semibold mb-2">
          Explore All <span className="text-teal-500 font-bold">Jobs</span>
        </h2>
        <p className="text-gray-500 text-base">
          Filter and find jobs that match your skills and location.
        </p>
      </div>

      {/* Filters */}
      <div className="w-full max-w-6xl mb-6">
        <Jobfilter filters={filters} setFilters={setFilters} />
      </div>

      {/* Job List */}
      <div className="w-full max-w-6xl">
        <JobList jobs={items} loading={loading} />
      </div>
    </div>
  );
};

export default AllJob;
