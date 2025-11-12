import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createAgencyProfile,
  updateAgencyProfile,
  fetchAgencyProfile,
} from "../../../redux/agencySlice/AgencySlice";
import { ArrowLeft, ArrowRight, PlusCircle, UploadCloud, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  { label: "Organization Details", icon: <FileText className="w-5 h-5" /> },
  { label: "Legal & Location", icon: <UploadCloud className="w-5 h-5" /> },
  { label: "Additional Info", icon: <PlusCircle className="w-5 h-5" /> },
];

const initialForm = {
  organizationName: "",
  organizationType: "",
  pan: null,
  tan: null,
  gst: "",
  centersLocation: "",
  projectName: "",
  organizationAddress: "",
  placementCount: "",
  trade: "",
  otherInfo: "",
};

export default function AgencyProfileForm() {
  const dispatch = useDispatch();
  const { agencyProfile: profile, loading, error } = useSelector(
    (state) => state.agencyProfile
  );

  // Single state for all fields (not using Formik)
  const [form, setForm] = useState(initialForm);
  const [currentStep, setCurrentStep] = useState(0);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    dispatch(fetchAgencyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setForm({ ...initialForm, ...profile, pan: null, tan: null }); // files not stored
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleFile = (name, file) => {
    setForm((prev) => ({
      ...prev,
      [name]: file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if ((key === "pan" || key === "tan") && value instanceof File) {
        formData.append(key, value);
      } else if (key !== "pan" && key !== "tan") {
        formData.append(key, value ?? "");
      }
    });

    try {
      if (profile && profile._id) {
        await dispatch(updateAgencyProfile({ id: profile._id, formData })).unwrap();
        setSuccess("Profile updated successfully!");
      } else {
        await dispatch(createAgencyProfile(formData)).unwrap();
        setSuccess("Profile created successfully!");
      }
    } catch (err) {
      setSuccess(null);
    }
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  // Step fields, animated
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Section title="Organization Details" desc="Basic information about your agency." key="org">
            <FieldGrid>
              <FloatingInput
                label="Organization Name"
                name="organizationName"
                value={form.organizationName}
                onChange={handleChange}
                required
              />
              <FloatingInput
                label="Organization Type"
                name="organizationType"
                value={form.organizationType}
                onChange={handleChange}
                required
              />
              <FloatingInput
                label="Project Name"
                name="projectName"
                value={form.projectName}
                onChange={handleChange}
              />
              <FloatingInput
                label="Placement Count"
                name="placementCount"
                value={form.placementCount}
                onChange={handleChange}
                type="number"
                min="0"
              />
            </FieldGrid>
          </Section>
        );
      case 1:
        return (
          <Section title="Legal & Location" desc="Agency's official documents and addresses." key="legal">
            <FieldGrid>
              <FloatingInput
                label="GST Number"
                name="gst"
                value={form.gst}
                onChange={handleChange}
              />
              <FloatingInput
                label="Centers Location"
                name="centersLocation"
                value={form.centersLocation}
                onChange={handleChange}
                placeholder="e.g. Delhi, Mumbai"
              />
              <FloatingInput
                label="Organization Address"
                name="organizationAddress"
                value={form.organizationAddress}
                onChange={handleChange}
                multiline
              />
              <FileInput
                label="PAN File (PDF or Image)"
                name="pan"
                file={form.pan}
                onChange={(file) => handleFile("pan", file)}
                accept=".pdf,image/*"
                helper="Max size: 2MB"
              />
              <FileInput
                label="TAN File (PDF or Image)"
                name="tan"
                file={form.tan}
                onChange={(file) => handleFile("tan", file)}
                accept=".pdf,image/*"
                helper="Max size: 2MB"
              />
            </FieldGrid>
          </Section>
        );
      case 2:
        return (
          <Section title="Additional Info" desc="Add your trade category and any other relevant info." key="add">
            <FieldGrid>
              <FloatingInput
                label="Trade"
                name="trade"
                value={form.trade}
                onChange={handleChange}
              />
              <FloatingInput
                label="Other Info"
                name="otherInfo"
                value={form.otherInfo}
                onChange={handleChange}
                multiline
              />
            </FieldGrid>
          </Section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-2">
      <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur rounded-2xl shadow-2xl border border-gray-100 p-0 md:p-8 overflow-hidden">
        <Stepper currentStep={currentStep} steps={steps} />
        <div className="p-4 md:p-0 mt-5">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 64, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -64, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 mt-8">
              <button
                type="button"
                className={btnClass}
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="w-5 h-5 mr-1" /> Back
              </button>
              {currentStep < steps.length - 1 ? (
                <button type="button" className={btnPrimary} onClick={nextStep}>
                  Next <ArrowRight className="w-5 h-5 ml-1" />
                </button>
              ) : (
                <button type="submit" className={btnPrimary} disabled={loading}>
                  <PlusCircle className="w-5 h-5 mr-1" />
                  {loading ? "Submitting..." : profile ? "Update Profile" : "Create Profile"}
                </button>
              )}
            </div>
            <div className="min-h-8 py-2">
              {error && (
                <div className="text-red-600 text-center text-sm">{error}</div>
              )}
              {success && (
                <div className="text-green-600 text-center text-sm">{success}</div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- Components (same as before) ---

function Stepper({ currentStep, steps }) {
  return (
    <div className="flex items-center justify-center md:justify-between gap-1 px-4 md:px-0 py-6 bg-gradient-to-r from-purple-100/70 via-white to-blue-100/60">
      {steps.map((step, i) => (
        <React.Fragment key={step.label}>
          <div className="flex flex-col items-center w-20 md:w-auto">
            <div
              className={`rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold ${
                i === currentStep
                  ? "bg-purple-600 text-white shadow-lg scale-105"
                  : "bg-gray-200 text-gray-500"
              } transition`}
            >
              {step.icon}
            </div>
            <span
              className={`mt-1 text-xs font-medium ${
                i === currentStep ? "text-purple-700" : "text-gray-400"
              }`}
              style={{ minHeight: 18 }}
            >
              {step.label}
            </span>
          </div>
          {i !== steps.length - 1 && (
            <div className="hidden md:block flex-1 border-t-2 border-dashed border-gray-300 mx-2"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function Section({ title, desc, children }) {
  return (
    <section className="bg-white/80 border border-gray-100 rounded-xl shadow p-6 md:p-8 mb-2 animate-fadeIn">
      <h2 className="text-xl font-bold mb-1 text-purple-700 tracking-tight">{title}</h2>
      {desc && <p className="text-gray-500 text-sm mb-4">{desc}</p>}
      {children}
    </section>
  );
}

function FieldGrid({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gap-y-6">{children}</div>
  );
}

function FloatingInput({ label, multiline, ...props }) {
  return (
    <div className="relative mb-2">
      {multiline ? (
        <textarea
          {...props}
          id={props.name}
          rows={3}
          className={inputStyle + " min-h-[3.3rem] resize-none"}
          autoComplete="off"
        />
      ) : (
        <input
          {...props}
          id={props.name}
          className={inputStyle}
          autoComplete="off"
        />
      )}
      <label
        htmlFor={props.name}
        className="absolute left-3 top-2 text-gray-500 text-[0.97rem] bg-white/70 px-1 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-purple-600 pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

function FileInput({ label, file, onChange, accept, helper }) {
  const fileInput = useRef();
  const isImg = file && file.type?.startsWith("image/");
  const isPdf = file && file.type === "application/pdf";
  return (
    <div>
      <label className="block text-sm font-semibold mb-1">{label}</label>
      <div
        className="flex items-center gap-2 bg-white rounded-xl border border-dashed border-gray-300 p-3 hover:bg-purple-50 cursor-pointer transition"
        onClick={() => fileInput.current?.click()}
        tabIndex={0}
        onKeyDown={e =>
          (e.key === "Enter" || e.key === " ") && fileInput.current?.click()
        }
        role="button"
        aria-label={`Select file for ${label}`}
      >
        <UploadCloud className="w-5 h-5 text-purple-400 shrink-0" />
        <span className="truncate text-gray-700">
          {file ? file.name || "File Selected" : "Choose file"}
        </span>
        <input
          ref={fileInput}
          type="file"
          className="hidden"
          onChange={e => onChange(e.target.files[0])}
          accept={accept}
        />
      </div>
      {file && (
        <div className="text-xs mt-2 text-gray-500 flex items-center gap-2">
          {isImg && (
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="h-7 w-7 object-cover rounded border"
            />
          )}
          {isPdf && (
            <span className="inline-flex items-center gap-1 text-xs">
              <FileText className="w-4 h-4 text-gray-400" /> PDF File
            </span>
          )}
          <span className="truncate">{file.name}</span>
        </div>
      )}
      {helper && <div className="text-xs text-gray-400 mt-1">{helper}</div>}
    </div>
  );
}

// Styles
const inputStyle =
  "w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 text-base transition peer placeholder-transparent";
const btnClass =
  "px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 font-medium text-gray-700 transition flex items-center justify-center disabled:opacity-60";
const btnPrimary =
  "px-5 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 font-semibold transition flex items-center justify-center disabled:opacity-60";
