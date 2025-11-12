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
  <h2 className="text-xl font-bold mb-10 text-dark border-b-4 border-blue-600 inline-block pb-1">
    Job Responses
  </h2>

  {application?.length ? (
    <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {application?.map((app) => (
        <div
          key={app._id}
          className="relative bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          {/* Decorative Top Accent */}
          <div className="h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-t-2xl" />

          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                {app.job?.title || "Untitled Job"}
              </h3>
              <span
                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full capitalize ${
                  app.status === "applied"
                    ? "bg-blue-100 text-blue-700"
                    : app.status === "shortlisted"
                    ? "bg-green-100 text-green-700"
                    : app.status === "rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {app.status || "Pending"}
              </span>
            </div>

            {/* Job Details */}
            <div className="space-y-2 text-gray-700 text-sm mb-5">
              <p>
                <span className="font-semibold text-gray-900">📍 Location:</span>{" "}
                {app.job?.location || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-gray-900">💼 Category:</span>{" "}
                {app.job?.category || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-gray-900">💰 Salary:</span>{" "}
                {app.job?.salary || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-gray-900">🕒 Applied on:</span>{" "}
                {new Date(app.appliedAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>

            {/* Resume Button */}
            {app.resume && (
              <div className="mt-auto">
                <a
                  href={app.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full shadow-md transition-all duration-300"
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
              </div>
            )}
          </div>

          {/* Footer Tag */}
          <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow">
            ID: {app._id.slice(-6)}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="text-center py-20 text-gray-500">
      <p className="text-lg font-medium">No job responses yet.</p>
      <p className="text-sm mt-1">You’ll see updates here once someone responds.</p>
    </div>
  )}
</div>

    );
};

export default Statustab;
