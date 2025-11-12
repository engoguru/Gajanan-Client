import React, { useState, useMemo, useEffect } from "react";

export const Jobtabs = ({ jobs, onSelect, selectedJobId }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = useMemo(() => {
    const cats = jobs ? [...new Set(jobs.map(job => job.category))] : [];
    return ["All", ...cats];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs?.filter((job) => {
      const matchesCategory =
        selectedCategory === "All" || job.category === selectedCategory;
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.employerProfile?.fullName || "unknown").toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [jobs, selectedCategory, searchTerm]);

  useEffect(() => {
    if (filteredJobs && filteredJobs.length > 0) {
      if (!selectedJobId) {
        onSelect(filteredJobs[0]);
      }
    }
  }, [filteredJobs, selectedJobId, onSelect]);

  return (
    <div className="p-4 space-y-8 max-w-2xl mx-auto">
      {/* Search Bar */}
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
        <input
          type="text"
          placeholder="Search jobs by title, location, or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-200 bg-gray-50 rounded-full pl-12 pr-5 py-3 shadow focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder:text-[12px]"
        />
      </div>

    {/* Categories Tabs */}
<div className="flex flex-wrap gap-3 border-b border-gray-200 pb-2">
  {categories?.map((cat) => (
    <button
      key={cat}
      onClick={() => setSelectedCategory(cat)}
      className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all
        ${selectedCategory === cat
          ? 'bg-blue-600 text-white shadow'
          : 'bg-gray-100 text-gray-700 hover:bg-blue-50'
        }`}
    >
      {cat.toUpperCase()} {/* Corrected to toUpperCase() */}
      {selectedCategory === cat && (
        <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2/3 h-1 bg-blue-400 rounded-full"></span>
      )}
    </button>
  ))}
</div>


      {/* Jobs List */}
      <div className="space-y-6">
        {filteredJobs && filteredJobs.length > 0 ? (
          filteredJobs?.map((job) => {
            const jobId = job._id || job.id;
            const employerName = job.employerProfile?.fullName || "Unknown Company";
            return (
              <div
                key={jobId}
                onClick={() => onSelect(job)}
                className={`group p-6 rounded-2xl cursor-pointer transition-all border shadow-md hover:shadow-xl bg-white relative
                  ${jobId === selectedJobId
                    ? 'border-blue-600 ring-2 ring-blue-200'
                    : 'border-gray-200'
                  }
                `}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 text-blue-600 rounded-full w-10 h-10 flex items-center justify-center text-[12px] font-bold">
                      {employerName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-lg font-medium text-gray-800 group-hover:text-blue-700 transition">{job.title}</h3>
                      <p className="text-gray-500 text-[10px]">{employerName} &middot; {job.location}</p>
                    </div>
                  </div>
                  <span className={`px-0 py-1 text-[10px] rounded-full font-medium
                    ${job.jobType === "Full-Time"
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                    }`}>
                    {job.jobType || "N/A"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 mt-4 text-[12px] text-gray-600 ">
                  <span className="inline-flex items-center gap-1 bg-gray-100 rounded px-3 py-1">
                    💰 <span className="font-medium">Salary:</span> {job.salary || "N/A"}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-gray-100 rounded px-3 py-1">
                    🎓 <span className="font-medium">Education:</span> {job.education || "N/A"}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-gray-100 rounded px-3 py-1">
                    📅 <span className="font-medium ">Deadline:</span> {job.deadline ? new Date(job.deadline).toLocaleDateString() : "N/A"}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center py-12">
            <span className="text-5xl mb-3">🔎</span>
            <p className="text-gray-500 text-lg font-medium">No jobs found for selected category or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};
