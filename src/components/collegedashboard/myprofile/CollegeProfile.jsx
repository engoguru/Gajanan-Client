import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCollegeProfile } from '../../../redux/CollegeSlice/CollegeSlice';
import {
  School2, Mail, Phone, Globe, User, Award, BookOpen, MapPin,
  FileText, FileBadge2, Link2, CheckCircle, XCircle
} from "lucide-react";

// File preview for images and PDFs
const FilePreview = ({ label, url }) => {
  if (!url) return null;
  const isImage = /\.(jpeg|jpg|png|gif|webp)$/i.test(url);
  const isPdf = /\.pdf$/i.test(url);

  return (
    <div className="mt-3 flex items-center gap-3">
      <FileText className="w-4 h-4 text-purple-600" />
      <span className="text-xs font-medium text-gray-600">{label}</span>
      {isImage ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img
            src={url}
            alt={label}
            className="w-28 h-16 rounded-md shadow border object-contain bg-white hover:scale-105 transition-transform"
            onError={(e) => { e.target.onerror = null; e.target.src = "/placeholder.png"; }}
          />
        </a>
      ) : isPdf ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 rounded shadow hover:bg-purple-100 transition"
        >
          <FileBadge2 className="w-4 h-4" />
          View PDF
        </a>
      ) : (
        <span className="italic text-gray-400">Unsupported file</span>
      )}
    </div>
  );
};

export default function CollegeProfilePage() {
  const dispatch = useDispatch();
  const { collegeProfile: profile, loading } = useSelector((state) => state.collegeProfile);

  useEffect(() => {
    dispatch(fetchCollegeProfile());
  }, [dispatch]);

  // 🌀 Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-purple-600"></span>
      </div>
    );
  }

  // ❌ Empty profile state
  if (!profile || Object.keys(profile).length === 0) {
    return (
      <div className="text-center text-gray-600 mt-20">
        <p className="text-lg font-medium">You haven’t created your college profile yet.</p>
        <p className="text-sm text-gray-500">Complete your profile to unlock all features.</p>
        <div className="flex justify-center mt-6">
          <button
            onClick={() => (window.location.href = "/college/dashboard")}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow hover:bg-purple-700 transition"
          >
            Complete Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 px-4 md:w-4/5 mb-10">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-purple-700 via-purple-600 to-purple-400 rounded-t-2xl p-1 sm:p-7 flex items-center gap-2 sm:gap-6 shadow-lg backdrop-blur-md">
        {/* Edit Button */}
        <button
          onClick={() => (window.location.href = "/colleges/dashboard")}
          className="absolute top-4 right-1 sm:right-5 bg-white text-purple-700 font-semibold px-1 md:px-4 py-1 text-sm rounded-lg shadow hover:bg-purple-50 transition z-10"
        >
          Edit Profile
        </button>

        {/* Logo */}
        <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-2xl uppercase overflow-hidden shadow border-2 border-white">
          {profile.logo ? (
            <img src={profile.logo} alt="Logo" className="w-full h-full object-cover rounded-full" />
          ) : (
            <School2 className="w-12 h-12 text-white" />
          )}
        </div>

        {/* Info */}
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-1">
            {profile.fullName ?? "Institution"}
            {profile.isVerifiedByAdmin ? (
              <CheckCircle className="w-3 h-4 text-green-300" title="Verified" />
            ) : (
              <XCircle className="w-3 h-4 text-yellow-300" title="Not Verified" />
            )}
          </h2>
          <div className="flex items-center gap-2 text-purple-100 mt-2 text-xs md:text-sm">
            <Mail className="w-4 h-4" /> {profile.email}
            <Phone className="w-4 h-4 ml-4" /> {profile.phone}
          </div>
          <span className="inline-block mt-2 px-2 py-1 rounded text-xs font-semibold bg-white/25 text-white border border-white">
            {profile.registerAs}
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-b-2xl shadow-lg p-8 space-y-10">
        {/* Institution Info */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <School2 className="w-5 h-5" /> Institution Info
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-700">
            <p><span className="font-medium">Name:</span> {profile.institutionName || "N/A"}</p>
            <p><span className="font-medium">Type:</span> {profile.institutionType || "N/A"}</p>
            <p><span className="font-medium">Year Established:</span> {profile.yearEstablished || "N/A"}</p>
            <p>
              <span className="font-medium">Website:</span>{" "}
              {profile.website ? (
                <a href={profile.website} target="_blank" className="text-blue-600 hover:underline">{profile.website}</a>
              ) : "N/A"}
            </p>
            <p><span className="font-medium">Placement Stats:</span> {profile.placementStats || "N/A"}</p>
          </div>
        </section>

        {/* Legal & Contact */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <FileText className="w-5 h-5" /> Legal & Contact
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-700">
            <p><Mail className="inline w-4 h-4 mr-1" /> <span className="font-medium">Official Email:</span> {profile.officialEmail || "N/A"}</p>
            <p><Phone className="inline w-4 h-4 mr-1" /> <span className="font-medium">Contact Number:</span> {profile.contactNumber || "N/A"}</p>
            <p><MapPin className="inline w-4 h-4 mr-1" /> <span className="font-medium">Address:</span> {profile.address || "N/A"}</p>
          </div>
          <div className="flex flex-wrap gap-6 mt-3">
            <FilePreview label="Recognition Certificate" url={profile.recognitionCert} />
            <FilePreview label="PAN Card" url={profile.panCard} />
          </div>
        </section>

        {/* Placement Contact */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <User className="w-5 h-5" /> Placement Contact
          </h3>
          {profile.placementContact ? (
            <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-700">
              <p><span className="font-medium">Name:</span> {profile.placementContact.officerName || "N/A"}</p>
              <p><span className="font-medium">Designation:</span> {profile.placementContact.designation || "N/A"}</p>
              <p><span className="font-medium">Email:</span> {profile.placementContact.email || "N/A"}</p>
              <p><span className="font-medium">Mobile:</span> {profile.placementContact.mobile || "N/A"}</p>
            </div>
          ) : (
            <p className="text-gray-500">No placement contact info available.</p>
          )}
        </section>

        {/* Accreditation */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <Award className="w-5 h-5" /> Accreditation
          </h3>
          {profile.accreditation?.length ? (
            <ul className="list-disc list-inside text-gray-700 text-sm">
              {profile.accreditation.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No accreditations provided.</p>
          )}
        </section>

        {/* Courses Offered */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <BookOpen className="w-5 h-5" /> Courses Offered
          </h3>
          {profile.coursesOffered?.length ? (
            <ul className="list-disc list-inside text-gray-700 text-sm">
              {profile.coursesOffered.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No courses offered listed.</p>
          )}
        </section>

        {/* Social Links */}
        <section>
          <h3 className="text-lg font-semibold text-purple-700 flex items-center gap-2 mb-4 border-b border-purple-200 pb-1">
            <Link2 className="w-5 h-5" /> Social Links
          </h3>
          {profile.social?.length ? (
            <ul className="list-disc list-inside text-gray-700 text-sm">
              {profile.social.map((link, idx) => (
                <li key={idx}>
                  <a href={link} target="_blank" className="text-blue-600 hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No social links provided.</p>
          )}
        </section>
      </div>
    </div>
  );
}
