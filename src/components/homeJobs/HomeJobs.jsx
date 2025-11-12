import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import SignupModal from "../signup/SignupModal";
import SignInModal from "../signup/SignInModal";
import { toast } from "react-toastify";
import axios from "axios";
import { fetchJobs } from "../../redux/slice/Jobsslice";
import { fetchJobSeekerProfile } from "../../redux/slice/jobSeekerProfileSlice";
import { Base_url } from "../../utils/Baseurl";

const HomeJobs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, loading: userLoading } = useSelector(
    (state) => state.userLogged
  );
  const { profile } = useSelector((state) => state?.jobSeekerProfile);
  const { items, loading } = useSelector((state) => state.jobs);

  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isSigninOpen, setIsSigninOpen] = useState(false);
  const [jobType, setJobType] = useState("All");
  const [applyingJobId, setApplyingJobId] = useState(null);

  useEffect(() => {
    dispatch(fetchJobs());
    dispatch(fetchJobSeekerProfile());
  }, [dispatch]);

  //  Handle Apply
  const handleApplyClick = async (job) => {
    console.log(job,"job")
    if (userLoading) return toast.info("Checking user status...");

    // Not logged in — ask to sign in
    if (!user) {
      toast.info("Please sign in to apply for this job.");
      setIsSigninOpen(true);
      return;
    }

    // No profile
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
      toast.error(
        err.response?.data?.message || "Failed to apply. Try again later."
      );
    } finally {
      setApplyingJobId(null);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#F5F5F5] py-20 px-2 md:px-10 flex flex-col items-center">
        <div className="w-full max-w-5xl flex flex-col items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-center">
            Latest <span className="text-teal-500 font-bold">Featured</span> Jobs
          </h2>
          <p className="text-gray-500 text-center mb-6 text-base">
            Choose your dream job &amp; make your future bright.
          </p>

          <div className="flex flex-wrap gap-3 mb-2">
            {["All", "IT", "Marketing", "Technology", "Medical"].map((type) => (
              <button
                key={type}
                onClick={() => setJobType(type)}
                className={`rounded-full px-4 py-1 text-sm shadow transition ${
                  jobType === type
                    ? "bg-teal-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards */}
        <div className="w-full max-w-6xl">
          <div className="flex justify-end mb-4">
            <Link
              to="/all-job"
              className="text-teal-600 font-semibold hover:underline flex items-center gap-1"
            >
              View More
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-500 text-center">Loading jobs...</p>
          ) : items?.length === 0 ? (
            <p className="text-gray-500 text-center">No jobs found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {items
                ?.filter(
                  (job) => jobType === "All" || job.category === jobType
                )
                .slice(0, 6)
                .map((job, i) => (
                  <motion.div
                    key={job._id || i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.1,
                      duration: 0.6,
                      type: "spring",
                    }}
                    whileHover={{
                      scale: 1.03,
                      boxShadow: "0 8px 24px rgba(0,0,0,0.09)",
                    }}
                  >
                    <div className="border-2 border-teal-100 rounded-xl shadow-lg bg-white flex flex-col py-6">
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-teal-100">
                            <span className="font-bold text-xl text-teal-600">
                              {job.title?.[0] || "J"}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-base mb-1">
                              {job.title}
                            </h3>
                            <div className="text-xs text-gray-400">
                              {job.employerProfile?.companyName || "Company"} |{" "}
                              Deadline:{" "}
                              {new Date(job.deadline).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <ul className="text-gray-600 text-[15px] mt-2 space-y-3 flex-1">
                          <li>
                            <span className="font-semibold">Salary:</span> ₹
                            {job.salary}
                          </li>
                          <li>
                            <span className="font-semibold">Education:</span>{" "}
                            {job.education}
                          </li>
                          <li>
                            <span className="font-semibold">Location:</span>{" "}
                            {job.location}
                          </li>
                          <li>
                            <span className="font-semibold">Openings:</span>{" "}
                            {job.openings}
                          </li>
                        </ul>

                        <div className="flex items-center justify-between mt-6">
                          <span className="rounded-md px-3 py-1 text-xs font-medium bg-blue-100">
                            {job.jobType}
                          </span>

                          <button
                            onClick={() => handleApplyClick(job)}
                            disabled={applyingJobId === job?._id}
                            className={`text-sm font-semibold flex items-center gap-1 ${
                              applyingJobId === job._id
                                ? "text-gray-400"
                                : "text-teal-600 hover:underline"
                            }`}
                          >
                            {applyingJobId === job._id
                              ? "Applying..."
                              : "Apply Now"}
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {isSignupOpen && (
        <SignupModal
          onClose={() => setIsSignupOpen(false)}
          openSignIn={() => {
            setIsSignupOpen(false);
            setIsSigninOpen(true);
          }}
        />
      )}

      {isSigninOpen && (
        <SignInModal
          onClose={() => setIsSigninOpen(false)}
          openSignUp={() => {
            setIsSigninOpen(false);
            setIsSignupOpen(true);
          }}
        />
      )}
    </>
  );
};

export default HomeJobs;
