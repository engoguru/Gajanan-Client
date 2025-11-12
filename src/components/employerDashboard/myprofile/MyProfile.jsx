import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployerProfile } from '../../../redux/employerslice/EmployerSlice';

// File preview component
const FilePreview = ({ label, url }) => {
  if (!url) return null;
  const isImage = /\.(jpeg|jpg|png|gif|webp)$/i.test(url);
  const isPdf = /\.pdf$/i.test(url);

  return (
    <div className="mt-2">
      <div className="text-sm font-medium text-gray-600 mb-1">{label}</div>
      {isImage ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img
            src={url}
            alt={label}
            className="w-40 h-28 rounded shadow-md border object-contain bg-white hover:scale-105 transition-transform"
            onError={e => { e.target.onerror = null; e.target.src = "/placeholder.png"; }}
          />
        </a>
      ) : isPdf ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 mt-1 bg-purple-50 text-purple-700 rounded shadow hover:bg-purple-100 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 2h9l5 5v15a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" />
          </svg>
          View PDF
        </a>
      ) : (
        <div className="text-gray-400 italic text-sm">Unsupported file format</div>
      )}
    </div>
  );
};

export default function EmployerProfilePage() {
  const dispatch = useDispatch();
  const { profile: employerProfile, loading } = useSelector((state) => state.employerProfile);

  useEffect(() => {
    dispatch(fetchEmployerProfile());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  const isProfileEmpty = !employerProfile || Object.keys(employerProfile).length === 0;
  if (isProfileEmpty) {
    return (
      <div className="text-center text-gray-600 mt-20">
        You haven’t created your employer profile yet. Please complete your profile to unlock full features.
        <div className="flex justify-center mt-4">
          <button
            onClick={() => window.location.href = "/employer/dashboard"}
            className="bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700 transition"
          >
            Complete Profile
          </button>
        </div>
      </div>
    );
  }

  const profile = employerProfile;

  return (
    <div className="  mt-5  space-y-8  sm:px-6 ">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-purple-600 to-purple-500 rounded-lg p-6 text-white flex items-center gap-6 shadow-lg">
        {/* Logo or Initial */}
        <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl uppercase overflow-hidden shadow border border-white">
          {profile.logo ? (
            <img src={profile.logo} alt="Logo" className="w-full h-full object-cover rounded-full" />
          ) : (
            profile.fullName?.charAt(0) ?? "?"
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold">{profile.fullName || "User"}</h2>
          <p className="text-purple-100">{profile.email}</p>
          <p className="text-purple-100">{profile.phone}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className={`px-3 py-1 rounded text-xs font-semibold ${profile.isVerifiedByAdmin ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {profile.isVerifiedByAdmin ? 'Verified' : 'Not Verified'}
            </span>
            <span className="px-3 py-1 rounded bg-white/20 text-white border border-white text-xs">
              {profile.registerAs}
            </span>
          </div>
        </div>

        {/* Edit Button */}
        <div className="absolute top-4 right-6">
          <button
            onClick={() => window.location.href = "/employer/dashboard"}
            className="bg-white text-purple-700 font-semibold px-4 py-2 text-sm rounded shadow hover:bg-purple-50 transition"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="bg-white rounded-lg shadow p-6 space-y-8">

        {/* Company Info */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">🏢 Company Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p><strong>Company Name:</strong> {profile.companyName || "N/A"}</p>
            <p><strong>Organization Type:</strong> {profile.organizationType || "N/A"}</p>
            <p><strong>Industry:</strong> {profile.industry || "N/A"}</p>
            <p><strong>Company Size:</strong> {profile.companySize || "N/A"}</p>
            <p><strong>Year Established:</strong> {profile.yearEstablished || "N/A"}</p>
            <p><strong>Website:</strong> {profile.website || "N/A"}</p>
            <p><strong>Description:</strong> {profile.description || "N/A"}</p>
          </div>
        </section>

        {/* Legal Details */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">📑 Legal Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p><strong>Official Email:</strong> {profile.officialEmail || "N/A"}</p>
            <p><strong>Contact Number:</strong> {profile.contactNumber || "N/A"}</p>
            <p><strong>Address:</strong> {profile.address || "N/A"}</p>
            <p><strong>GSTIN:</strong> {profile.gstin || "N/A"}</p>
            <p><strong>CIN:</strong> {profile.cin || "N/A"}</p>
            <p><strong>License:</strong> {profile.license ? (
              <a href={profile.license} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">View License</a>
            ) : "N/A"}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 mt-4 gap-4">
            <FilePreview label="License File" url={profile.license} />
            <FilePreview label="PAN Card File" url={profile.panCard} />
          </div>
        </section>

        {/* Contact Person */}
        {profile.contactPerson && (
          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-3">📞 Contact Person</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
              <p><strong>Name:</strong> {profile.contactPerson.name || "N/A"}</p>
              <p><strong>Designation:</strong> {profile.contactPerson.designation || "N/A"}</p>
              <p><strong>Mobile:</strong> {profile.contactPerson.mobile || "N/A"}</p>
              <p><strong>Email:</strong> {profile.contactPerson.email || "N/A"}</p>
            </div>
          </section>
        )}

        {/* Social Links */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">🔗 Social Links</h3>
          {profile.social?.length > 0 ? (
            <ul className="list-disc list-inside text-blue-600 space-y-1">
              {profile.social.map((link, idx) => (
                <li key={idx}>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No social links provided.</p>
          )}
        </section>

        {/* Meta */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">🗓️ Meta Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p><strong>Profile ID:</strong> {profile._id}</p>
            <p><strong>User ID:</strong> {profile.user}</p>
            <p><strong>Created At:</strong> {new Date(profile.createdAt).toLocaleString()}</p>
            <p><strong>Updated At:</strong> {new Date(profile.updatedAt).toLocaleString()}</p>
            <p><strong>__v:</strong> {profile.__v}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
