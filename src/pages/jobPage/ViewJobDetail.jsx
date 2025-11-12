import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobById } from "../../redux/slice/Jobsslice";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { Base_url } from "../../utils/Baseurl";

function ViewJobDetail() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { current, loading } = useSelector((state) => state.jobs);
  const { user, loading: userLoading } = useSelector(
    (state) => state.userLogged
  );
  const { profile } = useSelector((state) => state.jobSeekerProfile);

  const [applying, setApplying] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchJobById(id));
  }, [id, dispatch]);

  // ✅ Handle Apply Action
  const handleApply = async () => {
    if (userLoading) return toast.info("Checking user status...");
    if (!user) {
      toast.warn("Please log in to apply for this job.");
      navigate("/login");
      return;
    }

    if (!profile?._id) {
      toast.error("Please complete your job seeker profile before applying!");
      navigate("/jobseeker/profile");
      return;
    }

    try {
      setApplying(true);
      const payload = { jobId: id };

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
      setApplying(false);
    }
  };

  // ✅ Loading state
  if (loading || !current)
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-gray-500 text-lg">Loading job details...</p>
      </div>
    );

  const job = current;

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-8">
      {/* ====== Header ====== */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 border-b pb-4">
        <div className="flex items-center gap-4">
          <img
            src={
              job?.employerProfile?.logo ||
              "https://via.placeholder.com/80x80?text=Logo"
            }
            alt="Company Logo"
            className="w-20 h-20 rounded-lg object-cover border"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {job.title || "Untitled Job"}
            </h1>
            <p className="text-gray-600 text-sm">
              {job.employerProfile?.companyName || "Company Name"} •{" "}
              {job.location}
            </p>
            <p className="text-xs text-gray-500">
              Deadline: {new Date(job.deadline).toLocaleDateString()}
            </p>
          </div>
        </div>

        <button
          onClick={handleApply}
          disabled={applying}
          className={`mt-4 md:mt-0 px-6 py-2 rounded-lg text-white font-medium transition ${
            applying
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-teal-600 hover:bg-teal-700"
          }`}
        >
          {applying ? "Applying..." : "Apply Now"}
        </button>
      </div>

      {/* ====== Job Overview ====== */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <p className="text-gray-700 mb-2">
            <strong>💰 Salary:</strong> ₹{job.salary || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>🎓 Education:</strong> {job.education || "Not specified"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>🏢 Category:</strong> {job.category || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>📅 Type:</strong> {job.jobType || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>👥 Openings:</strong> {job.openings || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>📊 Applicants:</strong> {job.applicants?.length || 0}
          </p>
        </div>

        <div>
          <p className="text-gray-700 mb-2">
            <strong>🌐 Website:</strong>{" "}
            {job.employerProfile?.website ? (
              <a
                href={job.employerProfile.website}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                {job.employerProfile.website}
              </a>
            ) : (
              "N/A"
            )}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>📧 Email:</strong> {job.employerProfile?.officialEmail || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>📞 Contact:</strong> {job.employerProfile?.contactNumber || "N/A"}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>📍 Address:</strong> {job.employerProfile?.address || "N/A"}
          </p>
        </div>
      </div>

      {/* ====== Job Description ====== */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Job Description</h2>
        <p className="text-gray-600 leading-relaxed">
          {job.description || "No description provided."}
        </p>
      </div>

      {/* ====== Requirements ====== */}
      {job.requirements && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Requirements</h2>
          <p className="text-gray-600 leading-relaxed">{job.requirements}</p>
        </div>
      )}

      {/* ====== Skills ====== */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Skills Required</h2>
        <div className="flex flex-wrap gap-2">
          {job.skillsRequired?.length ? (
            job.skillsRequired.map((skill, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-700 px-3 py-1 text-sm rounded-full"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-gray-500">No specific skills listed.</p>
          )}
        </div>
      </div>

      {/* ====== Employer Information ====== */}
      <div className="border-t pt-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">About Employer</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-700 mb-2">
              <strong>👤 Name:</strong> {job.employerProfile?.fullName || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>🏢 Company:</strong> {job.employerProfile?.companyName || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>📞 Contact:</strong>{" "}
              {job.employerProfile?.contactPerson?.mobile || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>✉️ Email:</strong>{" "}
              {job.employerProfile?.contactPerson?.email || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>🏙️ Company Size:</strong>{" "}
              {job.employerProfile?.companySize || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>📆 Year Established:</strong>{" "}
              {job.employerProfile?.yearEstablished || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-gray-700 mb-2">
              <strong>🧾 CIN:</strong> {job.employerProfile?.cin || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>💼 GSTIN:</strong> {job.employerProfile?.gstin || "N/A"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>🔗 Social Links:</strong>
            </p>
            {job.employerProfile?.social?.length ? (
              <ul className="list-disc ml-6 text-blue-600">
                {job.employerProfile.social.map((link, i) => (
                  <li key={i}>
                    <a href={link} target="_blank" rel="noreferrer" className="hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 ml-2">No social links available.</p>
            )}
          </div>
        </div>

        {job.employerProfile?.description && (
          <p className="text-gray-600 mt-4 leading-relaxed">
            {job.employerProfile.description}
          </p>
        )}
      </div>

      {/* ====== Apply Button (Bottom) ====== */}
      <div className="text-center mt-10">
        <button
          onClick={handleApply}
          disabled={applying}
          className={`px-8 py-3 rounded-lg text-lg font-semibold text-white transition ${
            applying
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-teal-600 hover:bg-teal-700"
          }`}
        >
          {applying ? "Applying..." : "Apply Now"}
        </button>
      </div>
    </div>
  );
}

export default ViewJobDetail;
