import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Base_url } from "../../utils/Baseurl";

const JobList = ({ jobs, loading }) => {
  const navigate = useNavigate();

  // Redux states
  const { user, loading: userLoading } = useSelector((state) => state.userLogged);
  const { profile } = useSelector((state) => state?.jobSeekerProfile);

  // Local states
  const [applyingJobId, setApplyingJobId] = useState(null);
  const [isSigninOpen, setIsSigninOpen] = useState(false);

  // ✅ Handle Apply Click
  const handleApplyClick = async (job) => {
    if (userLoading) return toast.info("Checking user status...");

    // User not logged in
    if (!user) {
      toast.info("Please sign in to apply for this job.");
      setIsSigninOpen(true);
      return;
    }

    // Profile not completed
    if (!profile?._id) {
      toast.error("Please complete your job seeker profile before applying!");
      navigate("/jobseeker/profile");
      return;
    }

    try {
      setApplyingJobId(job._id);

      const payload = {
        jobId: job._id,
      };

      const res = await axios.post(`${Base_url}/api/jobs/apply`, payload, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("Application submitted successfully! 🎉");
        navigate("/jobseeker/dashboard");
      } else {
        toast.error(res.data.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("Apply Error:", err);
      toast.error(err.response?.data?.message || "Failed to apply. Try again later.");
    } finally {
      setApplyingJobId(null);
    }
  };

  // ✅ Loading & Empty States
  if (loading)
    return <p className="text-center text-gray-500">Loading jobs...</p>;

  if (!jobs?.length)
    return <p className="text-center text-gray-500">No jobs found.</p>;

  // ✅ Render Job Cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {jobs.map((job, i) => (
        <motion.div
          key={job._id || i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
          whileHover={{
            scale: 1.03,
            boxShadow: "0 8px 24px rgba(0,0,0,0.09)",
          }}
        >
          <div className="border border-gray-200 rounded-xl shadow-md bg-white flex flex-col py-6 hover:shadow-xl transition-shadow duration-300">
            <div className="p-5 flex-1 flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-teal-100">
                  <span className="font-bold text-lg text-teal-600">
                    {job.title?.[0]?.toUpperCase() || "J"}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
                  <p className="text-xs text-gray-500">
                    {job.employerProfile?.fullName || "Company"} • Deadline:{" "}
                    {new Date(job.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Job Details */}
              <ul className="text-gray-700 text-sm mt-2 space-y-2 flex-1">
                <li>
                  <span className="font-semibold">💰 Salary:</span> ₹{job.salary}
                </li>
                <li>
                  <span className="font-semibold">🎓 Education:</span>{" "}
                  {job.education || "Not Specified"}
                </li>
                <li>
                  <span className="font-semibold">📍 Location:</span> {job.location}
                </li>
                <li>
                  <span className="font-semibold">🏢 Company Size:</span>{" "}
                  {job.employerProfile?.companySize || "N/A"}
                </li>
                <li>
                  <span className="font-semibold">📅 Established:</span>{" "}
                  {job.employerProfile?.yearEstablished || "N/A"}
                </li>
                <li>
                  <span className="font-semibold">👥 Applicants:</span>{" "}
                  {job.applicants?.length || 0}
                </li>
              </ul>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6">
                <span className="rounded-md px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700">
                  {job.jobType}
                </span>

                <div className="flex items-center gap-3">
                  {/* Apply Button */}
                  <button
                    onClick={() => handleApplyClick(job)}
                    disabled={applyingJobId === job._id}
                    className={`text-teal-600 text-sm font-semibold flex items-center gap-1 hover:underline ${
                      applyingJobId === job._id ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {applyingJobId === job._id ? "Applying..." : "Apply Now"}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" />
                    </svg>
                  </button>

                  {/* View Detail Button */}
                  <button
                    onClick={() => navigate(`/job-view-detail/${job._id}`)}
                    className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:underline"
                  >
                    View Detail
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default JobList;
