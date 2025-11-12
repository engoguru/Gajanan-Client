import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createStudent, updateStudentProfile, fetchStudentProfile } from "../../../redux/agencySlice/AddStudentSlice";
import moment from "moment";
// Optional: lucide-react for icons (npm i lucide-react)
import { UploadIcon, XIcon } from "lucide-react";

const initialValues = {
  fullName: "",
  guardianName: "",
  dob: "",
  gender: "",
  mobile: "",
  email: "",
  permanentAddress: "",
  currentAddress: "",
  religion: "",
  maritalStatus: "",
  highestQualification: "",
  tenthMarks: "",
  twelfthMarks: "",
  diplomaDetails: "",
  trainingCourse: "",
  govtProjectName: "",
  batchStartDate: "",
  batchEndDate: "",
  preferredSector: "",
  preferredLocation: [],
  employmentStatus: "Unemployed",
  languages: [],
  computerSkills: false,
  parentContact: { name: "", phone: "", email: "" },
  selectionStatus: "pending",
  aadhaarScan: null,
  photo: null,
};

function FileUploadSection({
  label,
  file,
  setFile,
  accept,
  buttonText = "Upload",
}) {
  const fileInputRef = useRef();
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile ? [selectedFile] : []);
  };
  const handleRemove = () => {
    setFile([]);
    fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col mb-6">
      <label className="mb-2 text-base font-medium text-gray-700">{label}</label>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-blue-600 text-white shadow hover:bg-blue-700 transition"
        >
          <UploadIcon className="w-4 h-4" />
          {buttonText}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
        />
        {file?.[0] && (
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-xl text-sm">
            <span>{file[0].name}</span>
            <button
              type="button"
              onClick={handleRemove}
              className="hover:text-red-500"
              title="Remove"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AddStudentsTab({ studentId, onSuccess, existingStudent }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.agencyStudentProfile);

  // All field state
  const [formValues, setFormValues] = useState(initialValues);
  const [photoFile, setPhotoFile] = useState([]);
  const [aadhaarFile, setAadhaarFile] = useState([]);
  const isUpdate = !!studentId || !!existingStudent;

  // --- Pre-populate for edit ---
  useEffect(() => {
    async function fetchAndSet() {
      if (studentId && !existingStudent) {
        const res = await dispatch(fetchStudentProfile());
        const student = res.payload?.find((std) => std._id === studentId);
        if (student) setInitialFormValues(student);
      } else if (existingStudent) {
        setInitialFormValues(existingStudent);
      } else {
        setFormValues(initialValues);
        setPhotoFile([]);
        setAadhaarFile([]);
      }
    }
    fetchAndSet();
    // eslint-disable-next-line
  }, [studentId, existingStudent]);

  function setInitialFormValues(student) {
    setFormValues({
      ...initialValues,
      ...student,
      dob: student.dob ? student.dob.slice(0, 10) : "",
      batchStartDate: student.batchStartDate ? student.batchStartDate.slice(0, 10) : "",
      batchEndDate: student.batchEndDate ? student.batchEndDate.slice(0, 10) : "",
      computerSkills: !!student.computerSkills,
      parentContact: student.parentContact || { name: "", phone: "", email: "" },
    });
    setPhotoFile(student.photo ? [{ name: student.photo.split("/").pop(), url: student.photo }] : []);
    setAadhaarFile(student.aadhaarScan ? [{ name: student.aadhaarScan.split("/").pop(), url: student.aadhaarScan }] : []);
  }

  // --- Form handlers ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("parentContact.")) {
      const key = name.split(".")[1];
      setFormValues((v) => ({
        ...v,
        parentContact: { ...v.parentContact, [key]: value },
      }));
    } else if (type === "checkbox") {
      setFormValues((v) => ({ ...v, [name]: checked }));
    } else {
      setFormValues((v) => ({ ...v, [name]: value }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormValues((v) => ({ ...v, [name]: value }));
  };

  // For multi-tag fields (languages, preferredLocation)
  const handleTagInput = (name, str) => {
    setFormValues((v) => ({
      ...v,
      [name]: str.split(",").map((s) => s.trim()).filter(Boolean),
    }));
  };

  // Convert data for API
  const buildFormData = () => {
    const data = new FormData();
    Object.entries(formValues).forEach(([key, value]) => {
      if (
        key === "dob" ||
        key === "batchStartDate" ||
        key === "batchEndDate"
      ) {
        if (value) data.append(key, value);
      } else if (key === "parentContact") {
        data.append("parentContact[name]", value.name || "");
        data.append("parentContact[phone]", value.phone || "");
        data.append("parentContact[email]", value.email || "");
      } else if (Array.isArray(value)) {
        value.forEach((item) => data.append(key, item));
      } else if (typeof value === "boolean") {
        data.append(key, value);
      } else if (value !== undefined && value !== null) {
        data.append(key, value);
      }
    });
    if (photoFile && photoFile[0] && photoFile[0].url == null && photoFile[0]) {
      data.append("photo", photoFile[0]);
    }
    if (aadhaarFile && aadhaarFile[0] && aadhaarFile[0].url == null && aadhaarFile[0]) {
      data.append("aadhaarScan", aadhaarFile[0]);
    }
    return data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = buildFormData();
      if (isUpdate) {
        await dispatch(
          updateStudentProfile({
            id: studentId || existingStudent?._id,
            formData: data,
          })
        ).unwrap();
        alert("Student profile updated!");
      } else {
        await dispatch(createStudent(data)).unwrap();
        alert("Student profile created!");
        setFormValues(initialValues);
        setPhotoFile([]);
        setAadhaarFile([]);
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err?.message || "Failed to submit");
    }
  };

  // --- Render ---
  return (
    <div className="max-w-4xl mx-auto mt-6 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">
        {isUpdate ? "Update Student Profile" : "Add New Student"}
      </h2>
      <form onSubmit={handleSubmit}>
        {/* Personal Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Full Name*</label>
            <input
              type="text"
              name="fullName"
              required
              value={formValues.fullName}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Guardian Name</label>
            <input
              type="text"
              name="guardianName"
              value={formValues.guardianName}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">DOB</label>
            <input
              type="date"
              name="dob"
              value={formValues.dob}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Gender</label>
            <select
              name="gender"
              value={formValues.gender}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="font-medium">Mobile*</label>
            <input
              type="text"
              name="mobile"
              required
              value={formValues.mobile}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Permanent Address</label>
            <input
              type="text"
              name="permanentAddress"
              value={formValues.permanentAddress}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Current Address</label>
            <input
              type="text"
              name="currentAddress"
              value={formValues.currentAddress}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
        </div>

        {/* Socio-Economic */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Religion</label>
            <input
              type="text"
              name="religion"
              value={formValues.religion}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Marital Status</label>
            <select
              name="maritalStatus"
              value={formValues.maritalStatus}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            >
              <option value="">Select</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Widowed">Widowed</option>
              <option value="Divorced">Divorced</option>
            </select>
          </div>
        </div>

        {/* Education */}
        <div className="grid md:grid-cols-4 gap-6">
          <div>
            <label className="font-medium">Highest Qualification</label>
            <input
              type="text"
              name="highestQualification"
              value={formValues.highestQualification}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">10th Marks</label>
            <input
              type="text"
              name="tenthMarks"
              value={formValues.tenthMarks}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">12th Marks</label>
            <input
              type="text"
              name="twelfthMarks"
              value={formValues.twelfthMarks}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Diploma Details</label>
            <input
              type="text"
              name="diplomaDetails"
              value={formValues.diplomaDetails}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
        </div>

        {/* Training Program */}
        <div className="grid md:grid-cols-4 gap-6">
          <div>
            <label className="font-medium">Training Course</label>
            <input
              type="text"
              name="trainingCourse"
              value={formValues.trainingCourse}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Govt Project Name</label>
            <input
              type="text"
              name="govtProjectName"
              value={formValues.govtProjectName}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Batch Start Date</label>
            <input
              type="date"
              name="batchStartDate"
              value={formValues.batchStartDate}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Batch End Date</label>
            <input
              type="date"
              name="batchEndDate"
              value={formValues.batchEndDate}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
        </div>

        {/* Employment Preferences */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Preferred Sector</label>
            <input
              type="text"
              name="preferredSector"
              value={formValues.preferredSector}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="font-medium">Preferred Location (comma separated)</label>
            <input
              type="text"
              name="preferredLocation"
              value={formValues.preferredLocation.join(", ")}
              onChange={(e) => handleTagInput("preferredLocation", e.target.value)}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
              placeholder="eg: Delhi, Mumbai"
            />
          </div>
        </div>

        {/* Employment Status */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Employment Status</label>
            <select
              name="employmentStatus"
              value={formValues.employmentStatus}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            >
              <option value="Employed">Employed</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Entrepreneurship">Entrepreneurship</option>
            </select>
          </div>
        </div>

        {/* Additional Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Languages Known (comma separated)</label>
            <input
              type="text"
              name="languages"
              value={formValues.languages.join(", ")}
              onChange={(e) => handleTagInput("languages", e.target.value)}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
              placeholder="eg: Hindi, English"
            />
          </div>
          <div className="flex items-center mt-6">
            <input
              type="checkbox"
              name="computerSkills"
              checked={formValues.computerSkills}
              onChange={handleChange}
              className="mr-2"
              id="computerSkills"
            />
            <label htmlFor="computerSkills" className="font-medium">
              Computer Skills
            </label>
          </div>
        </div>

        {/* Parent Contact */}
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 my-6">
          <div className="font-semibold mb-2">Parent Contact</div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="font-medium">Name</label>
              <input
                type="text"
                name="parentContact.name"
                value={formValues.parentContact.name}
                onChange={handleChange}
                className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="font-medium">Phone</label>
              <input
                type="text"
                name="parentContact.phone"
                value={formValues.parentContact.phone}
                onChange={handleChange}
                className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="font-medium">Email</label>
              <input
                type="email"
                name="parentContact.email"
                value={formValues.parentContact.email}
                onChange={handleChange}
                className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Selection Status */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Selection Status</label>
            <select
              name="selectionStatus"
              value={formValues.selectionStatus}
              onChange={handleChange}
              className="mt-1 mb-4 w-full rounded-xl border border-gray-300 px-3 py-2"
            >
              <option value="selected">Selected</option>
              <option value="not selected">Not Selected</option>
              <option value="pending">Pending</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Uploads */}
        <div className="grid md:grid-cols-2 gap-6">
          <FileUploadSection
            label="Photo"
            file={photoFile}
            setFile={setPhotoFile}
            accept="image/*"
            buttonText="Upload Photo"
          />
          <FileUploadSection
            label="Aadhaar Scan"
            file={aadhaarFile}
            setFile={setAadhaarFile}
            accept="image/*,.pdf"
            buttonText="Upload Aadhaar"
          />
        </div>

        {/* Submit */}
        <div className="mt-8">
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-400 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-500 shadow"
          >
            {isUpdate ? "Update Student" : "Add Student"}
          </button>
          {error && <div className="text-red-500 mt-3">{error}</div>}
        </div>
      </form>
    </div>
  );
}
