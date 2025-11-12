import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllPostJobs } from '../../../redux/employerslice/PostJobSlice';

const ViewAllJobs = () => {
  const dispatch = useDispatch();
  const { postJobs, postJobLoading, postJobError } = useSelector((state) => state?.postjobs);

  useEffect(() => {
    dispatch(fetchAllPostJobs());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        📋 Your Posted Jobs
      </h2>

      {postJobLoading ? (
        <p className="text-gray-500">Loading jobs...</p>
      ) : postJobError ? (
        <p className="text-red-600">Error: {postJobError}</p>
      ) : postJobs.length === 0 ? (
        <p className="text-gray-600">No jobs found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {postJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition-shadow p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-blue-800">{job.title}</h3>
                  <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {job.applicants?.length || 0} applicants
                  </span>
                </div>

                <ul className="text-sm text-gray-600 space-y-1">
                  <li><strong>📍 Location:</strong> {job.location || 'Remote'}</li>
                  <li><strong>📂 Category:</strong> {job.category || 'N/A'}</li>
                  <li><strong>💼 Type:</strong> {job.jobType || 'N/A'}</li>
                  <li><strong>🎯 Openings:</strong> {job.openings || 'N/A'}</li>
                  <li><strong>🎓 Education:</strong> {job.education || 'N/A'}</li>
                  <li><strong>💰 Salary:</strong> {job.salary || 'Not specified'}</li>
                  <li><strong>📅 Deadline:</strong> {job.deadline ? new Date(job.deadline).toLocaleDateString() : 'N/A'}</li>
                </ul>

                <p className="mt-4 text-sm text-gray-700 line-clamp-3">
                  <strong>Description:</strong><br />
                  {job.description || 'No description provided.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewAllJobs;
