import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import {
  createCollegeProfile,
  updateCollegeProfile,
  fetchCollegeProfile,
} from "../../../redux/CollegeSlice/CollegeSlice";
import { FaUniversity, FaFileAlt, FaUserTie, FaListAlt, FaCheck } from "react-icons/fa";

const steps = [
  { label: "Institution Info", icon: FaUniversity },
  { label: "Legal & Contact", icon: FaFileAlt },
  { label: "Placement Contact", icon: FaUserTie },
  { label: "Courses & Social", icon: FaListAlt },
];

const initialForm = {
  institutionName: "",
  institutionType: "",
  yearEstablished: "",
  logo: null,
  accreditation: "",
  officialEmail: "",
  contactNumber: "",
  address: "",
  recognitionCert: null,
  panCard: null,
  placementContact: {
    officerName: "",
    designation: "",
    email: "",
    mobile: "",
  },
  coursesOffered: "",
  placementStats: "",
  website: "",
  social: "",
};

export default function CollegeProfileForm() {
  const dispatch = useDispatch();
  const { collegeProfile: profile, loading, error } = useSelector(
    (state) => state.collegeProfile
  );

  const logoRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    dispatch(fetchCollegeProfile());
  }, [dispatch]);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const formData = new FormData();
      formData.append("institutionName", values.institutionName);
      formData.append("institutionType", values.institutionType);
      formData.append("yearEstablished", values.yearEstablished);
      formData.append("officialEmail", values.officialEmail);
      formData.append("contactNumber", values.contactNumber);
      formData.append("address", values.address);
      formData.append("placementStats", values.placementStats);
      formData.append("website", values.website);

      // ✅ Safe .split() calls
      (values.accreditation || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => formData.append("accreditation[]", s));

      (values.coursesOffered || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => formData.append("coursesOffered[]", s));

      (values.social || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => formData.append("social[]", s));

      // Placement contact
      formData.append(
        "placementContact.officerName",
        values.placementContact.officerName
      );
      formData.append(
        "placementContact.designation",
        values.placementContact.designation
      );
      formData.append("placementContact.email", values.placementContact.email);
      formData.append("placementContact.mobile", values.placementContact.mobile);

      // Files
      if (values.logo instanceof File) formData.append("logo", values.logo);
      if (values.recognitionCert instanceof File)
        formData.append("recognitionCert", values.recognitionCert);
      if (values.panCard instanceof File) formData.append("panCard", values.panCard);

      // Dispatch Redux
      if (profile && profile._id) {
        await dispatch(
          updateCollegeProfile({ id: profile._id, formData })
        ).unwrap();
        setSuccess("Profile updated successfully!");
      } else {
        await dispatch(createCollegeProfile(formData)).unwrap();
        setSuccess("Profile created successfully!");
      }
    } catch (err) {
      console.error("Profile submit error:", err);
      setSuccess(null);
    } finally {
      setSubmitting(false);
    }
  };

  const nextStep = () =>
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () =>
    setCurrentStep((prev) => Math.max(prev - 1, 0));

  const renderStep = (values, handleChange, setFieldValue) => {
    switch (currentStep) {
      case 0:
        return (
          <Section title="Institution Info">
            <Input label="Institution Name" name="institutionName" value={values.institutionName} onChange={handleChange} />
            <Input label="Institution Type" name="institutionType" value={values.institutionType} onChange={handleChange} />
            <Input label="Year Established" name="yearEstablished" value={values.yearEstablished} onChange={handleChange} />
            <Input label="Accreditation (comma-separated)" name="accreditation" value={values.accreditation} onChange={handleChange} />
            <Input label="Logo File" name="logo" type="file" onChange={(e) => setFieldValue("logo", e.currentTarget.files[0])} />
          </Section>
        );
      case 1:
        return (
          <Section title="Legal & Contact">
            <Input label="Official Email" name="officialEmail" value={values.officialEmail} onChange={handleChange} />
            <Input label="Contact Number" name="contactNumber" value={values.contactNumber} onChange={handleChange} />
            <Input label="Address" name="address" value={values.address} onChange={handleChange} />
            <Input label="PAN Card File" name="panCard" type="file" onChange={(e) => setFieldValue("panCard", e.currentTarget.files[0])} />
            <Input label="Recognition Certificate File" name="recognitionCert" type="file" onChange={(e) => setFieldValue("recognitionCert", e.currentTarget.files[0])} />
          </Section>
        );
      case 2:
        return (
          <Section title="Placement Contact">
            <Input label="Officer Name" name="placementContact.officerName" value={values.placementContact.officerName} onChange={handleChange} />
            <Input label="Designation" name="placementContact.designation" value={values.placementContact.designation} onChange={handleChange} />
            <Input label="Email" name="placementContact.email" value={values.placementContact.email} onChange={handleChange} />
            <Input label="Mobile" name="placementContact.mobile" value={values.placementContact.mobile} onChange={handleChange} />
          </Section>
        );
      case 3:
        return (
          <Section title="Courses & Social">
            <Input label="Courses Offered (comma-separated)" name="coursesOffered" value={values.coursesOffered} onChange={handleChange} />
            <Input label="Placement Stats" name="placementStats" value={values.placementStats} onChange={handleChange} />
            <Input label="Website" name="website" value={values.website} onChange={handleChange} />
            <Input label="Social Links (comma-separated)" name="social" value={values.social} onChange={handleChange} />
          </Section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto py-8 px-4 sm:px-8 bg-white rounded-2xl shadow-lg">
      <ProgressBar currentStep={currentStep} steps={steps} />
      <Formik
        enableReinitialize
        initialValues={
          profile
            ? {
                ...initialForm,
                ...profile,
                accreditation: profile.accreditation?.join(", ") ?? "",
                coursesOffered: profile.coursesOffered?.join(", ") ?? "",
                social: profile.social?.join(", ") ?? "",
              }
            : initialForm
        }
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue, isSubmitting }) => (
          <Form className="space-y-10">
            {renderStep(values, handleChange, setFieldValue)}

            <div className="flex justify-between gap-4 mt-8">
              <button
                type="button"
                className={btnClass}
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Back
              </button>

              {currentStep < steps.length-1 ? (
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={nextStep}
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className={btnPrimary}
                  disabled={loading || isSubmitting}
                  
                >
                  {loading ? "Submitting..." : profile ? "Update Profile" : "Create Profile"}
                </button>
              )}
            </div>

            {error && (
              <div className="text-red-600 text-center text-sm">{error}</div>
            )}
            {success && (
              <div className="text-green-600 text-center text-sm">{success}</div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}

/* Helper Components */
const ProgressBar = ({ currentStep, steps }) => {
  const progressPercentage = ((currentStep + 1) / steps.length) * 100;
  return (
    <div className="mb-8">
      <div className="relative h-2 bg-gray-200 rounded-full">
        <div
          className="absolute h-2 bg-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <div className="flex justify-between mt-4">
        {steps.map(({ label, icon: Icon }, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          return (
            <div key={index} className="flex flex-col items-center text-center w-20 sm:w-28">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-2
                ${
                  isCompleted
                    ? "bg-blue-600 text-white"
                    : isActive
                    ? "bg-blue-100 text-blue-600 border border-blue-500"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {isCompleted ? <FaCheck /> : <Icon />}
              </div>
              <span
                className={`text-xs font-medium ${
                  isActive
                    ? "text-blue-700"
                    : isCompleted
                    ? "text-blue-600"
                    : "text-gray-500"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-lg font-bold mb-4">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
  </section>
);

const Input = React.forwardRef(({ label, ...props }, ref) => (
  <div>
    {label && <label className="block text-sm font-medium mb-1">{label}</label>}
    <input
      ref={ref}
      {...props}
      className="w-full border p-2 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
));

const btnClass =
  "px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 font-medium transition";
const btnPrimary =
  "px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-medium transition";
