import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchapplicationbyId } from '../../../redux/slice/Jobsslice';

const Statustab = () => {
  const dispatch = useDispatch();

  const { application, loading, error } = useSelector(
    state => state?.application || {}
  );

  useEffect(() => {
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    if (user && user.id) {
      dispatch(fetchapplicationbyId(user.id));
    } else {
      console.error("User or user.id not found in localStorage");
    }
  }, [dispatch]);

  if (loading) {
    return <div className="p-6 text-center text-lg">Loading your applications...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500 text-center">Error: {error}</div>;
  }

  if (!application || application.length === 0) {
    return <div className="p-6 text-center text-gray-600">You have not applied to any jobs yet.</div>;
  }

  return (
    <div className="p-6 max-w-7xl font-Gilroy mx-auto">
      <h2 className="text-lg font-bold mb-8 underline text-start text-gray-800">
        My Applications
      </h2>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
    {application?.map((app) => (
  <div
    key={app._id}
    className="relative bg-white border border-gray-200 rounded-2xl shadow-md p-6 mb-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
      <div>
        <h3 className="text-lg font-bold text-gray-900">
          {app?.job?.title || "Untitled Job"}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Applied on{" "}
          <span className="font-medium text-gray-700">
            {new Date(app.appliedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </p>
      </div>

      {/* Resume Button */}
      {app.resume && (
        <a
          href={app.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 sm:mt-0 inline-flex items-center justify-center text-[11px] font-medium text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full shadow transition"
        >
          View Resume
          <svg
            className="ml-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      )}
    </div>

    {/* Job Info */}
    <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-700">
      <div className="bg-gray-100 px-3 py-1.5 rounded-full">
        <span className="font-medium text-gray-800">📍 Location:</span>{" "}
        {app?.job?.location || "N/A"}
      </div>
      <div className="bg-gray-100 px-3 py-1.5 rounded-full">
        <span className="font-medium text-gray-800">💼 Category:</span>{" "}
        {app?.job?.category || "N/A"}
      </div>
      <div className="bg-gray-100 px-3 py-1.5 rounded-full">
        <span className="font-medium text-gray-800">💰 Salary:</span>{" "}
        {app?.job?.salary || "N/A"}
      </div>
    </div>
  </div>
))}

      </div>
    </div>
  );
};

export default Statustab;
