import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobSeekerProfile } from '../../../redux/slice/jobSeekerProfileSlice';
import {
  User2, Mail, Phone, Home, Info, BadgeCheck, Star,
  Briefcase, GraduationCap, Heart, CheckCircle, XCircle
} from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
 

// Reusable section block
const ProfileSection = ({ icon: Icon, title, children }) => (
  
  <div className="bg-white rounded-xl shadow-md p-6">
    <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-4">
      <Icon className="text-blue-500 w-5 h-5" />
      {title}
    </h3>
    {children}
  </div>
);

// Reusable key-value row
const ProfileItem = ({ label, value, icon: Icon }) => (
  <div className="text-gray-700 text-sm mb-1 flex items-center gap-1">
    {Icon && <Icon className="w-4 h-4 text-gray-500" />}
    <span className="font-medium">{label}:</span> <span>{value}</span>
  </div>
);

export default function ProfilePage() {
   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile, loading } = useSelector((state) => state.jobSeekerProfile);

  useEffect(() => {
    dispatch(fetchJobSeekerProfile());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!profile) {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;

    if (!user) {
      return (
        <div className="text-center text-gray-600 mt-20">
          No profile found and no user info available. Please login again.
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto p-4 sm:p-8 bg-white rounded-xl shadow-xl mt-12 text-center ">
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center text-3xl text-white font-bold shadow-lg">
            {user.fullName?.charAt(0).toUpperCase() ?? "?"}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{user.fullName ?? "User"}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-600">{user.phone}</p>
          </div>
        </div>
        <p className="mt-6 text-gray-500">
          You haven't created your profile yet. Please complete your profile to unlock full dashboard features.
        </p>
        <button
          onClick={() => window.location.href = "/jobseeker/dashboard"}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
        >
          Complete Profile
        </button>
      </div>
    );
  }

  return (
 <div className="max-w-7xl mx-auto mt-12 px-4 sm:px-6 lg:px-10 font-Gilroy">
  {/* Profile Header */}
  <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-xl h-48 sm:h-56 mb-24">
    <div className="absolute inset-x-0 top-full flex justify-center transform -translate-y-1/2">
      <img
        src={profile?.profilePhoto || "/placeholder.png"}
        alt="Profile"
        className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white shadow-lg object-cover bg-white"
      />
    </div>
  </div>

  {/* Name, Title, Resume & Edit */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb- text-center sm:text-left gap-4">
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 flex items-center justify-center sm:justify-start gap-2">
        {profile.fullName || "User Name"}
        {profile.isVerifiedByAdmin ? (
          <CheckCircle className="text-green-500 w-6 h-6" />
        ) : (
          <XCircle className="text-yellow-500 w-6 h-6" />
        )}
      </h1>
      <p className="text-blue-600 text-lg mt-1">{profile.jobTitle || "Job Title"}</p>

      <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
        {profile.registerAs && (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            {profile.registerAs}
          </span>
        )}
        {profile.resume && (
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition"
          >
            View Resume
          </a>
        )}
      </div>
    </div>

    <div className='flex flex-col gap-2'>
      {/* Edit Profile Button */}
      <Link
        to="/jobseeker/dashboard"
        className="bg-blue-600 text-white px-5 py-2 rounded-md font-medium shadow hover:bg-blue-700 transition"
      >
        Edit Profile
      </Link>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)} // Go back to previous page
        className="bg-gray-500 text-white px-5 py-2 rounded-md font-medium shadow hover:bg-gray-600 transition"
      >
        Back
      </button>
    </div>
  </div>

  {/* Profile Sections */}
  <div className="space-y-5">
    {/* Contact & Personal Info */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <ProfileSection icon={Mail} title="Contact Info">
        <ProfileItem label="Email" value={profile.email} icon={Mail} />
        <ProfileItem label="Phone" value={profile.phone} icon={Phone} />
      </ProfileSection>

      <ProfileSection icon={User2} title="Personal Info">
        <ProfileItem label="Gender" value={profile.gender} />
        <ProfileItem
          label="Date of Birth"
          value={
            profile.dob
              ? new Date(profile.dob).toLocaleDateString()
              : "N/A"
          }
        />
      </ProfileSection>
    </div>

    {/* Address & Other Details */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <ProfileSection icon={Home} title="Address">
        <ProfileItem label="Current" value={profile.address?.current} />
        <ProfileItem label="Permanent" value={profile.address?.permanent} />
      </ProfileSection>

      <ProfileSection icon={Info} title="Other Details">
        <ProfileItem label="PAN" value={profile.panNumber} />
        <ProfileItem label="Industry" value={profile.industry} />
      </ProfileSection>
    </div>

    {/* Aadhaar */}
    <ProfileSection icon={BadgeCheck} title="Aadhaar Card">
      <img
        src={profile.idDocs?.aadhaar || "/placeholder.png"}
        alt="Aadhaar"
        className="w-full sm:w-72 h-36 object-cover rounded-xl border mx-auto shadow-sm"
      />
    </ProfileSection>

    {/* Skills */}
    <ProfileSection icon={Star} title="Skills">
      {profile.skills?.length ? (
        <div className="flex flex-wrap gap-3">
          {profile.skills.map((skill, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-200 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No skills added</p>
      )}
    </ProfileSection>

    {/* Employment History */}
    <ProfileSection icon={Briefcase} title="Employment History">
      {profile.employmentHistory?.length ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {profile.employmentHistory.map((job) => (
            <div
              key={job._id}
              className="p-4 bg-gray-50 rounded-lg border shadow-sm hover:shadow-md transition"
            >
              <div className="font-medium text-gray-800">
                {job.position}{" "}
                <span className="text-blue-700">@ {job.company}</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {job.duration}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No employment history added</p>
      )}
    </ProfileSection>

    {/* Education */}
    <ProfileSection icon={GraduationCap} title="Education">
      {profile.education?.length ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {profile.education.map((edu) => (
            <div
              key={edu._id}
              className="p-4 bg-gray-50 rounded-lg border shadow-sm hover:shadow-md transition"
            >
              <div className="font-semibold text-gray-800">
                {edu.qualification} - {edu.degree}
              </div>
              <div className="text-sm text-gray-600">{edu.institution}</div>
              <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-4">
                <span>🎓 {edu.graduationYear}</span>
                <span>📊 {edu.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No education added</p>
      )}
    </ProfileSection>

    {/* Job Preferences */}
    <ProfileSection icon={Heart} title="Job Preferences">
      {profile.jobTypePreferences?.length ? (
        <div className="flex flex-wrap gap-3">
          {profile.jobTypePreferences.map((type, idx) => (
            <span
              key={idx}
              className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-green-200 transition"
            >
              {type}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No preferences set</p>
      )}
    </ProfileSection>
  </div>
</div>

  );
}
