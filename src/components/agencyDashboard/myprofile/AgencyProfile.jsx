import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAgencyProfile } from "../../../redux/agencySlice/AgencySlice";
import { CheckCircle, XCircle, Building2, Mail, Phone, User } from "lucide-react";

const InfoRow = ({ icon: Icon, label, value, isFile }) => {
  // Helper to detect file type by URL extension
  const getFileType = (fileUrl) => {
    if (!fileUrl) return null;
    const ext = fileUrl.split('.').pop().toLowerCase();
    if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) return 'image';
    if (ext === 'pdf') return 'pdf';
    return null;
  };

  if (isFile && value) {
    const fileType = getFileType(value);
    if (fileType === 'image') {
      return (
        <div className="flex items-center gap-3 py-2">
          {Icon && <Icon className="w-5 h-5 text-purple-600" />}
          <span className="font-medium text-gray-700 min-w-[120px]">{label}:</span>
          <a href={value} target="_blank" rel="noopener noreferrer">
            <img
              src={value}
              alt={label}
              className="h-10 max-w-[80px] rounded shadow border object-contain bg-white"
            />
          </a>
        </div>
      );
    }
    if (fileType === 'pdf') {
      return (
        <div className="flex items-center gap-3 py-2">
          {Icon && <Icon className="w-5 h-5 text-purple-600" />}
          <span className="font-medium text-gray-700 min-w-[120px]">{label}:</span>
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-purple-600 underline"
          >
            {/* Simple PDF icon */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 2h9l5 5v15a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" />
              <text x="9" y="17" fontSize="6" fill="currentColor">PDF</text>
            </svg>
            View PDF
          </a>
        </div>
      );
    }
  }

  return (
    <div className="flex items-center gap-3 py-2">
      {Icon && <Icon className="w-5 h-5 text-purple-600" />}
      <span className="font-medium text-gray-700 min-w-[120px]">{label}:</span>
      <span className="text-gray-900">
        {value || <span className="italic text-gray-400">—</span>}
      </span>
    </div>
  );
};

export default function AgencyProfilePage() {
  const dispatch = useDispatch();
  const { agencyProfile: profile, loading } = useSelector((state) => state.agencyProfile);

  useEffect(() => {
    dispatch(fetchAgencyProfile());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!profile || Object.keys(profile).length === 0) {
    return (
      <div className="text-center text-gray-600 mt-20">
        You haven’t created your agency profile yet. Please complete your profile to unlock full features.
        <div className="flex justify-center mt-4">
          <button
            onClick={() => window.location.href = "/trainees/dashboard"}
            className="bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700 transition"
          >
            Complete Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto my-8 p-6 bg-white shadow-lg rounded-2xl border border-gray-100">
      <div className="flex flex-col sm:flex-row gap-6 items-center mb-8">
        <div className="bg-purple-100 p-4 rounded-full">
          <Building2 className="w-10 h-10 text-purple-600" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            {profile.organizationName || "—"}
            {profile.isVerifiedByAdmin ? (
              <CheckCircle className="w-5 h-5 text-green-500" title="Verified" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" title="Not Verified" />
            )}
          </h2>
          <div className="text-gray-500">{profile.organizationType || "—"}</div>
        </div>
        <div>
          <a
            href="/agency/edit-profile"
            className="bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700 transition"
          >
            Edit Profile
          </a>
        </div>
      </div>

      {/* User Info */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-4 rounded-xl">
          <div className="text-lg font-semibold mb-3 flex items-center gap-2">
            <User className="w-5 h-5" /> Contact Person
          </div>
          <InfoRow icon={User} label="Full Name" value={profile.fullName} />
          <InfoRow icon={Mail} label="Email" value={profile.email} />
          <InfoRow icon={Phone} label="Phone" value={profile.phone} />
          <InfoRow label="Registered As" value={profile.registerAs} />
        </div>
        {/* Organization Details */}
        <div className="bg-gray-50 p-4 rounded-xl">
          <div className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Building2 className="w-5 h-5" /> Organization Details
          </div>
          <InfoRow label="Address" value={profile.organizationAddress} />
          <InfoRow label="Locations" value={profile.centersLocation} />
          <InfoRow label="Trade" value={profile.trade} />
          <InfoRow label="Other Info" value={profile.otherInfo} />
        </div>
      </div>

      {/* Registration & Legal */}
      <div className="mb-6 bg-gray-50 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoRow label="PAN" value={profile.pan} isFile />
        <InfoRow label="TAN" value={profile.tan} isFile />
        <InfoRow label="GST" value={profile.gst} />
        <InfoRow label="Project Name" value={profile.projectName} />
        <InfoRow label="Placement Count" value={profile.placementCount} />
      </div>

      {/* Meta */}
      <div className="text-right text-xs text-gray-400 mt-4">
        Created: {new Date(profile.createdAt).toLocaleDateString()} | Updated: {new Date(profile.updatedAt).toLocaleDateString()}
      </div>
    </div>
  );
};
