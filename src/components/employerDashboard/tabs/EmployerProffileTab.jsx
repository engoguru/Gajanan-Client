import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createEmployerProfile,
  updateEmployerProfile,
  fetchEmployerProfile,
} from "../../../redux/employerslice/EmployerSlice";

import {
  FaBuilding,
  FaFileAlt,
  FaUserTie,
  FaInfoCircle,
  FaCheck,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const steps = [
  { label: "Company Info", icon: FaBuilding },
  { label: "Legal Details", icon: FaFileAlt },
  { label: "Contact Person", icon: FaUserTie },
  { label: "Description & Social", icon: FaInfoCircle },
];

const initialForm = {
  companyName: "", organizationType: "", industry: "",
  companySize: "", yearEstablished: "", description: "",
  website: "", social: "", officialEmail: "", contactNumber: "", address: "",
  gstin: "", cin: "", licenseFile: null, panCardFile: null, logoFile: null,
  contactPerson: { name: "", designation: "", mobile: "", email: "" },
};

export default function EmployerProfileTabs() {
  const dispatch = useDispatch();
  const { profile, loading } = useSelector((state) => state.employerProfile);

  const [form, setForm] = useState(initialForm);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => { dispatch(fetchEmployerProfile()); }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setForm({
        ...initialForm,
        ...profile,
        social: profile.social?.join(", ") || "",
        contactPerson: {
          name: profile.contactPerson?.name ?? "",
          designation: profile.contactPerson?.designation ?? "",
          mobile: profile.contactPerson?.mobile ?? "",
          email: profile.contactPerson?.email ?? "",
        },
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name.startsWith("contactPerson.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        contactPerson: { ...prev.contactPerson, [key]: value },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: files ? files[0] : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    [
      "companyName", "organizationType", "industry",
      "companySize", "yearEstablished", "description", "website",
      "officialEmail", "contactNumber", "address", "gstin", "cin"
    ].forEach(key => fd.append(key, form[key] ?? ""));

    fd.append("contactPerson[name]", form.contactPerson.name);
    fd.append("contactPerson[designation]", form.contactPerson.designation);
    fd.append("contactPerson[mobile]", form.contactPerson.mobile);
    fd.append("contactPerson[email]", form.contactPerson.email);

    form.social.split(",").map(s => s.trim()).filter(Boolean)
      .forEach(s => fd.append("social[]", s));

    if (form.logoFile instanceof File) fd.append("logo", form.logoFile);
    if (form.licenseFile instanceof File) fd.append("license", form.licenseFile);
    if (form.panCardFile instanceof File) fd.append("panCard", form.panCardFile);

    try {
      if (profile && profile._id) {
        await dispatch(updateEmployerProfile({ id: profile._id, formData: fd })).unwrap();
        toast.success("Profile updated successfully!");
      } else {
        await dispatch(createEmployerProfile(fd)).unwrap();
        toast.success("Profile created successfully!");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error(err);
    }
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Section title="Company Info">
          <Input label="Company Name" name="companyName" value={form.companyName} onChange={handleChange} />
          <Input label="Organization Type" name="organizationType" value={form.organizationType} onChange={handleChange} />
          <Input label="Industry" name="industry" value={form.industry} onChange={handleChange} />
          <Input label="Company Size" name="companySize" value={form.companySize} onChange={handleChange} />
          <Input label="Year Established" name="yearEstablished" value={form.yearEstablished} onChange={handleChange} />
          <Input label="Upload Logo" name="logoFile" type="file" onChange={handleChange} />
        </Section>;
      case 1:
        return <Section title="Legal Details">
          <Input label="Official Email" name="officialEmail" value={form.officialEmail} onChange={handleChange} />
          <Input label="Contact Number" name="contactNumber" value={form.contactNumber} onChange={handleChange} />
          <Input label="Address" name="address" value={form.address} onChange={handleChange} />
          <Input label="GSTIN" name="gstin" value={form.gstin} onChange={handleChange} />
          <Input label="CIN" name="cin" value={form.cin} onChange={handleChange} />
          <Input label="PAN Card File" name="panCardFile" type="file" onChange={handleChange} />
          <Input label="License File" name="licenseFile" type="file" onChange={handleChange} />
        </Section>;
      case 2:
        return <Section title="Contact Person">
          <Input label="Name" name="contactPerson.name" value={form.contactPerson.name} onChange={handleChange} />
          <Input label="Designation" name="contactPerson.designation" value={form.contactPerson.designation} onChange={handleChange} />
          <Input label="Mobile" name="contactPerson.mobile" value={form.contactPerson.mobile} onChange={handleChange} />
          <Input label="Email" name="contactPerson.email" value={form.contactPerson.email} onChange={handleChange} />
        </Section>;
      case 3:
        return <Section title="Description & Social">
          <Input label="Description" name="description" value={form.description} onChange={handleChange} />
          <Input label="Website" name="website" value={form.website} onChange={handleChange} />
          <Input label="Social Links (comma-separated)" name="social" value={form.social} onChange={handleChange} />
        </Section>;
      default:
        return null;
    }
  };

  if (loading) return <div className="text-center py-20">Loading profile...</div>;

  return (
    <div className=" mx-auto py-10 px-6 sm:px-10 bg-white rounded-2xl shadow-lg transition-all duration-300">
      <ProgressBar currentStep={currentStep} steps={steps} />
      <form onSubmit={handleSubmit} className="space-y-10">
        {renderStep()}
        <div className="flex justify-between gap-4 mt-8">
          <button
            type="button"
            className={btnClass}
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            Back
          </button>
          {currentStep < steps.length - 1 ? (
            <button type="button" className={btnPrimary} onClick={nextStep}>
              Next
            </button>
          ) : (
            <button type="submit" className={btnPrimary} disabled={loading}>
              {loading ? "Submitting..." : profile ? "Update Profile" : "Create Profile"}
            </button>
          )}
        </div>
      </form>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar closeOnClick />
    </div>
  );
}

// 🔹 Progress Bar with Icons
const ProgressBar = ({ currentStep, steps }) => {
  const percentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="mb-8">
      <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="absolute top-0 left-0 h-2 bg-blue-500 transition-all duration-300" style={{ width: `${percentage}%` }} />
      </div>
      <div className="flex justify-between mt-4">
        {steps.map(({ label, icon: Icon }, i) => {
          const isActive = i === currentStep;
          const isCompleted = i < currentStep;
          return (
            <div key={i} className="flex flex-col items-center w-20 sm:w-28">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-2 transition 
                ${isCompleted ? "bg-blue-600 text-white" :
                  isActive ? "bg-blue-100 text-blue-600 border border-blue-500" :
                    "bg-gray-100 text-gray-400"}`}
              >
                {isCompleted ? <FaCheck /> : <Icon />}
              </div>
              <span className={`text-xs font-medium text-center ${isActive ? "text-blue-700" : isCompleted ? "text-blue-600" : "text-gray-500"}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 🔹 Section Layout
const Section = ({ title, children }) => (
  <section>
    <h2 className="text-xl font-semibold mb-4 text-gray-800">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
  </section>
);

// 🔹 Attractive Input
const Input = React.forwardRef(({ label, type = "text", name, value, onChange, ...props }, ref) => {
  const isFile = type === "file";
  const isFilled = !isFile && value?.toString().length > 0;

  return (
    <div className="relative w-full">
      {isFile ? (
        <>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            ref={ref}
            type="file"
            name={name}
            onChange={onChange}
            className="block w-full text-sm text-gray-700 border border-gray-300 rounded-xl cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            {...props}
          />
        </>
      ) : (
        <div className="relative z-0">
          <input
            ref={ref}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder=" "
            className="peer w-full px-4 pt-5 pb-2 text-sm bg-white border border-gray-300 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            {...props}
          />
          <label
            htmlFor={name}
            className={`absolute left-4 top-2 text-sm text-gray-500 transition-all transform scale-90 origin-[0] 
              peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-gray-400 
              peer-focus:scale-90 peer-focus:-translate-y-1 peer-focus:text-blue-600`}
          >
            {label}
          </label>
        </div>
      )}
    </div>
  );
});

const btnClass = "px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold text-sm transition";
const btnPrimary = "px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-semibold text-sm transition";
