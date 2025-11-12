import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"; // ✅ For navigation
import { toast } from "react-toastify"; // ✅ Toast notifications
import "react-toastify/dist/ReactToastify.css";
import {
  createStudent,
  updateStudentProfile,
} from "../../../redux/CollegeSlice/AddStudentSlice";

// ✅ Input Field Component
const InputField = ({ label, name, value, onChange, type = "text", required }) => (
  <div className="flex flex-col">
    <label className="text-gray-700 text-xs font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="px-3 py-1 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
    />
  </div>
);

// ✅ File Upload Component
const FileField = ({ label, name, onChange, accept }) => (
  <div className="flex flex-col">
    <label className="text-gray-700 text-xs font-medium mb-1">{label}</label>
    <input
      type="file"
      name={name}
      accept={accept}
      onChange={onChange}
      className="block w-full py-1 text-xs text-gray-700 border border-gray-300 rounded-lg cursor-pointer focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

const AdminStudentCreate = ({ editData, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const initialState = {
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    nationality: "",
    address: { permanent: "", current: "" },
    aadhaar: "",
    photo: null,
    resume: null,
    course: "",
    department: "",
    collegeRollNo: "",
    yearOfAdmission: "",
    cgpa: "",
    backlogs: "",
    yearOfPassing: "",
    skills: "",
    preferredLocation: "",
    selectionStatus: "pending",
    languages: [{ name: "", proficiency: "" }],
    parentContact: { name: "", phone: "", email: "" },
  };

  const [formData, setFormData] = useState(initialState);

  // ✅ Prefill data when editing
  useEffect(() => {
    if (editData) {
      const { address = {}, parentContact = {}, languages = [], ...rest } = editData;
      setFormData((prev) => ({
        ...prev,
        ...rest,
        address: { ...prev.address, ...address },
        parentContact: { ...prev.parentContact, ...parentContact },
        languages: languages.length ? languages : [{ name: "", proficiency: "" }],
        photo: null,
        resume: null,
      }));
    }
  }, [editData]);

  // ✅ Input Handlers
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNestedChange = (e, section) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [name]: value },
    }));
  };

  const handleLanguagesChange = (index, field, value) => {
    const updated = [...formData.languages];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, languages: updated }));
  };

  const addLanguageField = () => {
    setFormData((prev) => ({
      ...prev,
      languages: [...prev.languages, { name: "", proficiency: "" }],
    }));
  };

  // ✅ Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const submissionData = new FormData();
    const isEdit = !!editData;
    const editId = isEdit ? editData._id : null;

    // Convert object data to FormData
    for (const key in formData) {
      const val = formData[key];
      if (val instanceof File) {
        submissionData.append(key, val);
      } else if (Array.isArray(val)) {
        val.forEach((item, i) => {
          if (typeof item === "object") {
            for (const sub in item) {
              submissionData.append(`${key}[${i}][${sub}]`, item[sub]);
            }
          } else {
            submissionData.append(`${key}[${i}]`, item);
          }
        });
      } else if (typeof val === "object" && val !== null) {
        for (const sub in val) {
          submissionData.append(`${key}[${sub}]`, val[sub]);
        }
      } else {
        submissionData.append(key, val);
      }
    }

    const action = isEdit
      ? updateStudentProfile({ id: editId, formData: submissionData })
      : createStudent(submissionData);

    dispatch(action)
      .unwrap()
      .then(() => {
        toast.success(isEdit ? "Student updated successfully!" : "Student created successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
        // console.log("hello jndffgvvgoidhfoi;waehffo;isashdco")
        // ✅ Reset form
        setFormData(initialState);

        // ✅ Navigate to All Students
        navigate("/colleges/dashboard");

        if (onClose) onClose();
      })
      .catch(() => {
        toast.error("Something went wrong. Please try again.", { position: "top-right" });
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-xl space-y-6"
      encType="multipart/form-data"
    >
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
        {editData ? "Update Student" : "Create Student"}
      </h2>

      {/* PERSONAL INFORMATION */}
      <section>
        <h3 className="text-base font-semibold text-blue-700 mb-2">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
          <InputField label="Email" name="email" value={formData.email} onChange={handleChange} required />
          <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
          <InputField label="DOB" name="dob" type="date" value={formData.dob} onChange={handleChange} />
          <InputField label="Gender" name="gender" value={formData.gender} onChange={handleChange} />
          <InputField label="Nationality" name="nationality" value={formData.nationality} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <InputField
            label="Permanent Address"
            name="permanent"
            value={formData.address.permanent}
            onChange={(e) => handleNestedChange(e, "address")}
          />
          <InputField
            label="Current Address"
            name="current"
            value={formData.address.current}
            onChange={(e) => handleNestedChange(e, "address")}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
          <InputField label="Aadhaar" name="aadhaar" value={formData.aadhaar} onChange={handleChange} />
          <FileField label="Photo" name="photo" onChange={handleChange} accept="image/*" />
          <FileField label="Resume" name="resume" onChange={handleChange} accept="application/pdf" />
        </div>
      </section>

      {/* ACADEMIC INFORMATION */}
      <section>
        <h3 className="text-base font-semibold text-blue-700 mb-2">Academic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="flex flex-col">
            <label className="text-gray-700 text-xs font-medium mb-1">Course</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="border border-gray-300 text-xs rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
              <option value="MBA">MBA</option>
              <option value="B.Sc">B.Sc</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 text-xs font-medium mb-1">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="border border-gray-300 text-xs rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
              <option value="IT">IT</option>
            </select>
          </div>

          <InputField label="Roll No" name="collegeRollNo" value={formData.collegeRollNo} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          <InputField label="Admission Year" name="yearOfAdmission" value={formData.yearOfAdmission} onChange={handleChange} />
          <InputField label="CGPA" name="cgpa" value={formData.cgpa} onChange={handleChange} />
          <InputField label="Backlogs" name="backlogs" value={formData.backlogs} onChange={handleChange} />
          <InputField label="Passing Year" name="yearOfPassing" value={formData.yearOfPassing} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <InputField label="Skills" name="skills" value={formData.skills} onChange={handleChange} />
          <div className="flex flex-col">
            <label className="text-gray-700 text-xs font-medium mb-1">Preferred Location</label>
            <select
              name="preferredLocation"
              value={formData.preferredLocation}
              onChange={handleChange}
              className="border border-gray-300 text-xs rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Chennai">Chennai</option>
              <option value="Pune">Pune</option>
              <option value="Delhi">Delhi</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section>
        <h3 className="text-base font-semibold text-blue-700 mb-2">Languages Known</h3>
        {formData.languages.map((lang, index) => (
          <div key={index} className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-2">
            <input
              className="px-3 py-1 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-400"
              placeholder="Language"
              value={lang.name}
              onChange={(e) => handleLanguagesChange(index, "name", e.target.value)}
            />
            <input
              className="px-3 py-1 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-400"
              placeholder="Proficiency"
              value={lang.proficiency}
              onChange={(e) => handleLanguagesChange(index, "proficiency", e.target.value)}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={addLanguageField}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          + Add Another
        </button>
      </section>

      {/* PARENT CONTACT */}
      <section>
        <h3 className="text-base font-semibold text-blue-700 mb-2">Parent Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <InputField
            label="Name"
            name="name"
            value={formData.parentContact.name}
            onChange={(e) => handleNestedChange(e, "parentContact")}
          />
          <InputField
            label="Phone"
            name="phone"
            value={formData.parentContact.phone}
            onChange={(e) => handleNestedChange(e, "parentContact")}
          />
          <InputField
            label="Email"
            name="email"
            value={formData.parentContact.email}
            onChange={(e) => handleNestedChange(e, "parentContact")}
          />
        </div>
      </section>

      {/* SELECTION STATUS */}
      <section>
        <label className="block text-gray-700 text-xs font-medium mb-1">Selection Status</label>
        <select
          name="selectionStatus"
          value={formData.selectionStatus}
          onChange={handleChange}
          className="w-full text-xs border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-400"
        >
          <option value="selected">Selected</option>
          <option value="not selected">Not Selected</option>
          <option value="pending">Pending</option>
          <option value="other">Other</option>
        </select>
      </section>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="submit"
          className="px-5 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
        >
          {editData ? "Update" : "Create"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-1 bg-gray-300 text-gray-800 text-sm rounded-lg hover:bg-gray-400 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AdminStudentCreate;
