// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Base_url } from "../../utils/Baseurl";
// import { fetchJobSeekerProfile } from "../../redux/slice/jobSeekerProfileSlice";
// import { useDispatch,useSelector } from "react-redux";
// import { toast } from 'react-toastify';
// export const JobDetails = ({ job }) => {
//   const dispatch=useDispatch()
//   const [applying, setApplying] = useState(false);
//   const [message, setMessage] = useState(null);
//   const [coverLetter, setCoverLetter] = useState("");
//   const [resumeFile, setResumeFile] = useState(null);

//   const{profile}=useSelector((state)=>state?.jobSeekerProfile)
//   useEffect(()=>{
//     dispatch(fetchJobSeekerProfile())
//   },[])
// console.log(profile,"jgdru")
//   if (!job) {
//     return (
//       <div className="p-6 text-center bg-white rounded-xl shadow text-gray-500">
//         Select a job to see details
//       </div>
//     );
//   }

//   const employer = job.employerProfile?.fullName || "Unknown Company";

//   const handleApply = async () => {
// //  if (!profile) {
// //       // If profile is not found, show error toast and stop the process
// //       toast.error("Please complete your profile first!");
// //       return;
// //     }
//     try {
//       setApplying(true);
//       setMessage(null);

//       const formData = new FormData();
//       formData.append("jobId", job._id);
//       if (coverLetter) formData.append("coverLetter", coverLetter);
//       if (resumeFile) formData.append("file", resumeFile);

//       await axios.post(`${Base_url}/api/jobs/apply`, formData, {
//         withCredentials: true,
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       setMessage({ type: "success", text: "✅ Application submitted successfully!" });
//       setCoverLetter("");
//       setResumeFile(null);
//     } catch (err) {
//       setMessage({
//         type: "error",
//         text: `❌ ${err.response?.data?.message || "Failed to apply for this job."}`,
//       });
//     } finally {
//       setApplying(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-6 space-y-6">
//       {/* Job Title & Employer */}
//       <div>
//         <h2 className="text-3xl font-bold text-gray-800">{job.title}</h2>
//         <p className="text-gray-600 text-lg mt-1">
//           {employer} &middot; {job.location || "Location N/A"}
//         </p>
//       </div>

//       {/* Job Highlights */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
//         {[
//           { icon: "💼", label: "Job Type", value: job.jobType },
//           { icon: "💰", label: "Salary", value: job.salary },
//           { icon: "🎓", label: "Education", value: job.education },
//           { icon: "🧑‍🤝‍🧑", label: "Openings", value: job.openings },
//           {
//             icon: "📅",
//             label: "Deadline",
//             value: job.deadline ? new Date(job.deadline).toLocaleDateString() : "N/A",
//           },
//         ].map(({ icon, label, value }, idx) => (
//           <div key={idx} className="bg-gray-100 rounded px-3 py-2">
//             <span className="block text-gray-700 font-medium">
//               {icon} {label}:
//             </span>
//             <span className="text-gray-600">{value || "N/A"}</span>
//           </div>
//         ))}
//       </div>

//       {/* Skills */}
//       {job.skillsRequired?.length > 0 && (
//         <div>
//           <h4 className="text-lg font-semibold text-gray-800 mb-2">Skills Required:</h4>
//           <div className="flex flex-wrap gap-2">
//             {job.skillsRequired.map((skill, idx) => (
//               <span
//                 key={idx}
//                 className="inline-block bg-blue-100 text-blue-700 rounded px-3 py-1 text-sm"
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Requirements */}
//       {job.requirements && (
//         <div>
//           <h4 className="text-lg font-semibold text-gray-800 mb-2">Requirements:</h4>
//           <p className="text-gray-600 whitespace-pre-wrap">{job.requirements}</p>
//         </div>
//       )}

//       {/* Description */}
//       {job.description && (
//         <div>
//           <h4 className="text-lg font-semibold text-gray-800 mb-2">Job Description:</h4>
//           <p className="text-gray-600 whitespace-pre-wrap">{job.description}</p>
//         </div>
//       )}

//       {/* Apply Section */}
//       <div className="border-t pt-6">
//         <h4 className="text-xl font-semibold text-gray-800 mb-4">Apply for this Job</h4>

//         <div className="mb-4">
//           <label className="block mb-1 text-gray-700 font-medium">Cover Letter (Optional):</label>
//           <textarea
//             className="w-full border rounded p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
//             rows={4}
//             placeholder="Write your cover letter..."
//             value={coverLetter}
//             onChange={(e) => setCoverLetter(e.target.value)}
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block mb-1 text-gray-700 font-medium">Upload Resume:</label>
//           <input
//             type="file"
//             accept=".pdf,.doc,.docx"
//             onChange={(e) => setResumeFile(e.target.files[0])}
//             className="block w-full text-sm file:mr-4 file:py-2 file:px-4
//               file:rounded file:border-0
//               file:text-sm file:font-semibold
//               file:bg-blue-50 file:text-blue-700
//               hover:file:bg-blue-100"
//           />
//         </div>

//         <button
//           onClick={handleApply}
//           disabled={applying}
//           className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
//         >
//           {applying ? "Applying..." : "Apply Now"}
//         </button>

//         {message && (
//           <div
//             className={`mt-4 text-sm p-3 rounded-md ${
//               message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
//             }`}
//           >
//             {message.text}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Base_url } from "../../utils/Baseurl";
import { fetchJobSeekerProfile } from "../../redux/slice/jobSeekerProfileSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from 'react-toastify';

export const JobDetails = ({ job }) => {
  const dispatch = useDispatch();
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState(null);

  // Fetch job seeker profile from redux store
  const { profile } = useSelector((state) => state?.jobSeekerProfile);

  useEffect(() => {
    dispatch(fetchJobSeekerProfile());
  }, [dispatch]);

  // If no job is provided, show a message
  if (!job) {
    return (
      <div className="p-6 text-center bg-white rounded-xl shadow text-gray-500">
        Select a job to see details
      </div>
    );
  }

  const employer = job?.employerProfile?.fullName || "Unknown Company";

  const handleApply = async () => {
      // Check if resume file is selected
  if (!resumeFile) {
    toast.error("Please upload your resume before applying!");
    return;
  }
    // Check if the profile exists
  if (!profile) {
    toast.error("Please complete your profile first!");
    return;
  }
    try {
      setApplying(true); // Indicate that application is in progress
      setMessage(null); // Reset previous messages

      // Prepare form data to send in the POST request
      const formData = new FormData();
      formData.append("jobId", job._id);
      if (coverLetter) formData.append("coverLetter", coverLetter);
      if (resumeFile) formData.append("file", resumeFile);

      // Send POST request to apply for the job
      await axios.post(`${Base_url}/api/jobs/apply`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // If successful, show success message and clear form fields
      setMessage({ type: "success", text: "✅ Application submitted successfully!" });
      setCoverLetter("");
      setResumeFile(null);

      // Optionally, show a success toast
      toast.success("Application submitted successfully!");
    } catch (err) {
      // If error occurs, show error message
      setMessage({
        type: "error",
        text: `❌ ${err.response?.data?.message || "Failed to apply for this job."}`,
      });

      // Show error toast
      toast.error(err.response?.data?.message || "Failed to apply for this job.");
    } finally {
      setApplying(false); // Reset applying state
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      {/* Job Title & Employer */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
        <p className="text-gray-600 text-md mt-1">
          {employer} &middot; {job.location || "Location N/A"}
        </p>
      </div>

      {/* Job Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
        {[{ icon: "💼", label: "Job Type", value: job.jobType },
          { icon: "💰", label: "Salary", value: job.salary },
          { icon: "🎓", label: "Education", value: job.education },
          { icon: "🧑‍🤝‍🧑", label: "Openings", value: job.openings },
          {
            icon: "📅",
            label: "Deadline",
            value: job.deadline ? new Date(job.deadline).toLocaleDateString() : "N/A",
          },
        ].map(({ icon, label, value }, idx) => (
          <div key={idx} className="bg-gray-100 rounded px-1 py-2">
            <span className=" text-gray-700 font-medium">
              {icon} {label}: 
            </span>
            <span className="text-gray-600">{value || "N/A"}</span>
          </div>
        ))}
      </div>

      {/* Skills */}
      {job?.skillsRequired?.length > 0 && (
        <div>
          <h4 className="text-md font-semibold text-gray-800 mb-2">Skills Required:</h4>
          <div className="flex flex-wrap gap-2">
            {job?.skillsRequired?.map((skill, idx) => (
              <span
                key={idx}
                className="inline-block bg-blue-100 text-blue-700 rounded px-3 py-1 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Requirements */}
      {job.requirements && (
        <div>
          <h4 className="text-md font-semibold text-gray-800 mb-2">Requirements:</h4>
          <p className="text-gray-600 whitespace-pre-wrap text-sm">{job.requirements}</p>
        </div>
      )}

      {/* Description */}
      {job.description && (
        <div>
          <h4 className="text-md font-semibold text-gray-800 mb-2">Job Description:</h4>
          <p className="text-gray-600 whitespace-pre-wrap text-sm">{job.description}</p>
        </div>
      )}

      {/* Apply Section */}
      <div className="border-t pt-6">
        <h4 className="text-md font-semibold text-gray-800 mb-4">Apply for this Job</h4>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium">Cover Letter <span className="text-sm">(Optional)</span></label>
          <textarea
            className="w-full border rounded p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
            rows={4}
            placeholder="Write your cover letter..."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium">Upload Resume:</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            required
            onChange={(e) => setResumeFile(e.target.files[0])}
            className="block w-full text-sm file:mr-4 file:py-2 file:px-4
              file:rounded file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100"
          />
        </div>

        <button
          onClick={handleApply}
          disabled={applying}
          className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {applying ? "Applying..." : "Apply Now"}
        </button>

        {message && (
          <div
            className={`mt-4 text-sm p-3 rounded-md ${
              message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};
