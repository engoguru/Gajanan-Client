import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    createJobSeekerProfile,
    fetchJobSeekerProfile,
    updateJobSeekerProfile,
} from "../../../redux/slice/jobSeekerProfileSlice";
import { Sidebar } from "../Sidebar";

const steps = [
    "Personal Info",
    "Address & IDs",
    "Professional",
    "Education",
    "Resume & Social",
];

const initialForm = {
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    addressPermanent: "",
    addressCurrent: "",
    panNumber: "",
    aadhaar: null,
    profilePhoto: null,
    jobTitle: "",
    experience: "",
    skills: "",
    industry: "",
    jobTypePreferences: "",
    employmentHistory: [{ company: "", position: "", duration: "" }],
    resume: null,
};

const initialEducation = [
    { qualification: "", institution: "", degree: "", graduationYear: "", percentage: "" },
];

const ProfileTabs = ({ setSelectedTab }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.userLogged);
    const { profile, error, loading } = useSelector((state) => state.jobSeekerProfile);

    const [form, setForm] = useState(initialForm);
    const [education, setEducation] = useState(initialEducation);
    const [currentStep, setCurrentStep] = useState(0);
    const [success, setSuccess] = useState(null);

    const profilePhotoRef = useRef(null);
    const resumeRef = useRef(null);
    const aadhaarRef = useRef(null);

    const [previews, setPreviews] = useState({
        profilePhoto: "",
        aadhaar: "",
        resume: "",
    });

    // Fetch profile on mount
    useEffect(() => {
        dispatch(fetchJobSeekerProfile("my-profile"));
    }, [dispatch]);

    // Pre-fill form from profile
    useEffect(() => {
        if (profile) {
            setForm({
                ...initialForm,
                fullName: profile.fullName || "",
                email: profile.email || "",
                phone: profile.phone || "",
                dob: profile.dob || "",
                gender: profile.gender || "",
                addressPermanent: profile.address?.permanent || "",
                addressCurrent: profile.address?.current || "",
                panNumber: profile.panNumber || "",
                jobTitle: profile.jobTitle || "",
                experience: profile.experience || "",
                skills: profile.skills?.join(", ") || "",
                industry: profile.industry || "",
                jobTypePreferences: profile.jobTypePreferences?.join(", ") || "",
                employmentHistory:
                    profile.employmentHistory || [{ company: "", position: "", duration: "" }],
                resume: profile.resume || null,
                profilePhoto: profile.profilePhoto || null,
                aadhaar: profile.idDocs?.aadhaar || null,
            });

            setEducation(profile.education || initialEducation);

            setPreviews({
                profilePhoto: profile.profilePhoto || "",
                aadhaar: profile.idDocs?.aadhaar || "",
                resume: profile.resume || "",
            });
        }
    }, [profile]);

    // Pre-fill from logged user info
    useEffect(() => {
        setForm((prev) => ({
            ...prev,
            fullName: user?.fullName || "",
            email: user?.email || "",
            phone: user?.phone || "",
        }));
    }, [user]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (files) {
            setForm((prev) => ({ ...prev, [name]: files[0] }));
            setPreviews((prev) => ({
                ...prev,
                [name]: URL.createObjectURL(files[0]),
            }));
        } else {
            setForm((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleEmploymentChange = (index, e) => {
        const { name, value } = e.target;
        setForm((prev) => {
            const updated = [...prev.employmentHistory];
            updated[index][name] = value;
            return { ...prev, employmentHistory: updated };
        });
    };

    const addEmployment = () =>
        setForm((prev) => ({
            ...prev,
            employmentHistory: [...prev.employmentHistory, { company: "", position: "", duration: "" }],
        }));

    const removeEmployment = (index) =>
        setForm((prev) => ({
            ...prev,
            employmentHistory:
                prev.employmentHistory.length > 1
                    ? prev.employmentHistory.filter((_, i) => i !== index)
                    : prev.employmentHistory,
        }));

    const handleEducationChange = (index, e) => {
        const { name, value } = e.target;
        setEducation((prev) => {
            const updated = [...prev];
            updated[index][name] = value;
            return updated;
        });
    };

    const addEducation = () =>
        setEducation((prev) => [
            ...prev,
            { qualification: "", institution: "", degree: "", graduationYear: "", percentage: "" },
        ]);

    const removeEducation = (index) =>
        setEducation((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev));

    const validateStep = () => {
        switch (currentStep) {
            case 0:
                return form.fullName && form.email && form.phone && form.dob && form.gender;
            case 1:
                return form.addressPermanent && form.addressCurrent && form.panNumber && (form.aadhaar || previews.aadhaar);
            case 2:
                return (
                    form.jobTitle &&
                    form.experience &&
                    form.skills &&
                    form.industry &&
                    form.jobTypePreferences &&
                    form.employmentHistory.every((job) => job.company && job.position && job.duration)
                );
            case 3:
                return education.every(
                    (edu) => edu.qualification && edu.institution && edu.degree && edu.graduationYear && edu.percentage
                );
            case 4:
                return (form.profilePhoto || previews.profilePhoto) && (form.resume || previews.resume);
            default:
                return true;
        }
    };

    const nextStep = () => {
        if (validateStep()) {
            setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
        } else {
            alert("Please fill in all required fields before moving to the next step.");
        }
    };

    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

    const handleSubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData();

        Object.entries(form).forEach(([k, v]) => {
            if (["skills", "jobTypePreferences"].includes(k)) {
                v?.split(",").map((i) => i.trim()).forEach((item) => fd.append(`${k}[]`, item));
            } else if (Array.isArray(v)) {
                // employment handled separately
            } else if (["addressPermanent", "addressCurrent"].includes(k)) {
                // handled separately
            } else if (v !== null && v !== undefined) {
                fd.append(k, v);
            }
        });

        fd.append("address[permanent]", form.addressPermanent || "");
        fd.append("address[current]", form.addressCurrent || "");

        form.employmentHistory.forEach((job, idx) => {
            Object.entries(job).forEach(([k, v]) => {
                fd.append(`employmentHistory[${idx}][${k}]`, v);
            });
        });

        education.forEach((edu, idx) => {
            Object.entries(edu).forEach(([k, v]) => {
                fd.append(`education[${idx}][${k}]`, v);
            });
        });

        try {
            if (profile && profile._id) {
                await dispatch(updateJobSeekerProfile({ id: profile._id, formData: fd })).unwrap();
                setSuccess("Profile updated successfully!");
                setTimeout(() => {
                    setSelectedTab("jobs");
                }, 1000);
            } else {
                await dispatch(createJobSeekerProfile(fd)).unwrap();
                setSuccess("Profile created successfully!");
                setTimeout(() => {
                    setSelectedTab("jobs");
                }, 1000);
            }

        } catch (err) {
            console.error("Profile submit error:", err);
            setSuccess(null);
        }
    };

    // ====== Render Helpers ======
    const renderEmployment = () => (
        <div className="space-y-4">
            {form.employmentHistory.map((job, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                    <Input placeholder="Company" name="company" value={job.company} onChange={(e) => handleEmploymentChange(idx, e)} />
                    <Input placeholder="Position" name="position" value={job.position} onChange={(e) => handleEmploymentChange(idx, e)} />
                    <Input placeholder="Duration" name="duration" value={job.duration} onChange={(e) => handleEmploymentChange(idx, e)} />
                    {form.employmentHistory.length > 1 && (
                        <button type="button" onClick={() => removeEmployment(idx)} className="text-red-600 text-sm hover:underline">
                            Remove
                        </button>
                    )}
                </div>
            ))}
            <button type="button" onClick={addEmployment} className={btnSecondary}>
                Add Employment
            </button>
        </div>
    );

    const renderEducation = () => (
        <div className="space-y-4">
            {education.map((edu, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
                    <Input placeholder="Qualification" name="qualification" value={edu.qualification} onChange={(e) => handleEducationChange(idx, e)} />
                    <Input placeholder="Institution" name="institution" value={edu.institution} onChange={(e) => handleEducationChange(idx, e)} />
                    <Input placeholder="Degree" name="degree" value={edu.degree} onChange={(e) => handleEducationChange(idx, e)} />
                    <Input placeholder="Year" name="graduationYear" value={edu.graduationYear} maxLength={4} onChange={(e) => handleEducationChange(idx, e)} />
                    <Input placeholder="%" name="percentage" value={edu.percentage} onChange={(e) => handleEducationChange(idx, e)} />
                    {education.length > 1 && (
                        <button type="button" onClick={() => removeEducation(idx)} className="text-red-600 text-sm hover:underline ml-2">
                            Remove
                        </button>
                    )}
                </div>
            ))}
            <button type="button" onClick={addEducation} className={btnSecondary}>
                Add Education
            </button>
        </div>
    );

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return (
                    <Section title="Personal Info">
                        <Input label="Full Name*" name="fullName" value={form.fullName} onChange={handleChange} />
                        <Input label="Email*" name="email" value={form.email} onChange={handleChange} />
                        <Input label="Phone*" name="phone" value={form.phone} onChange={handleChange} />
                        <Input label="Date of Birth*" name="dob" type="date" value={form.dob} onChange={handleChange} />
                        <Select label="Gender*" name="gender" value={form.gender} onChange={handleChange}>
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </Select>
                    </Section>
                );
            case 1:
                return (
                    <Section title="Address & IDs">
                        <Input label="Permanent Address*" name="addressPermanent" value={form.addressPermanent} onChange={handleChange} />
                        <Input label="Current Address*" name="addressCurrent" value={form.addressCurrent} onChange={handleChange} />
                        <Input label="PAN Number*" name="panNumber" value={form.panNumber} onChange={handleChange} />
                        <Input label="Aadhaar Card*" name="aadhaar" type="file" ref={aadhaarRef} onChange={handleChange} />
                        {previews?.aadhaar && (
                            <div className="mt-2 text-sm text-gray-600">
                                <img src={previews.aadhaar} alt="aadhar" className="w-32 h-32 object-cover mt-2 rounded" />
                            </div>
                        )}
                    </Section>
                );
            case 2:
                return (
                    <Section title="Professional">
                        <Input label="Job Title*" name="jobTitle" value={form.jobTitle} onChange={handleChange} />
                        <Input label="Experience*" name="experience" value={form.experience} onChange={handleChange} />
                        <Input label="Skills (comma-separated)*" name="skills" value={form.skills} onChange={handleChange} />
                        <Input label="Industry*" name="industry" value={form.industry} onChange={handleChange} />
                        <Input label="Job Type Preferences*" name="jobTypePreferences" value={form.jobTypePreferences} onChange={handleChange} />
                        {renderEmployment()}
                    </Section>
                );
            case 3:
                return <Section title="Education">{renderEducation()}</Section>;
            case 4:
                return (
                    <Section title="Resume & Social">
                        <Input label="Profile Photo*" name="profilePhoto" type="file" ref={profilePhotoRef} onChange={handleChange} />
                        {previews.profilePhoto && <img src={previews.profilePhoto} alt="Profile Preview" className="w-32 h-32 object-cover mt-2 rounded" />}
                        <Input label="Resume*" name="resume" type="file" ref={resumeRef} onChange={handleChange} />
                        {previews.resume && (
                            <div className="mt-2 text-sm text-gray-600">
                                <a href={previews.resume} target="_blank" rel="noreferrer">
                                    View Current Resume
                                </a>
                            </div>
                        )}
                    </Section>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-6 sm:px-10 bg-white rounded-2xl shadow-xl">
            <ProgressBar currentStep={currentStep} steps={steps} />
            {/* <form onSubmit={handleSubmit} className="space-y-8"> */}
            {renderStep()}
            <div className="flex justify-between gap-4 mt-6">
                <button type="button" className={btnSecondary} onClick={prevStep} disabled={currentStep === 0}>
                    Back
                </button>
                {currentStep < steps.length - 1 ? (
                    <button type="button" className={btnPrimary} onClick={nextStep}>
                        Next
                    </button>
                ) : (
                    <button type="submit" onClick={handleSubmit} className={btnPrimary}>
                        {profile ? "Update Profile" : "Create Profile"}
                    </button>
                )}
            </div>
            {success && <div className="text-green-600 mt-2">{success}</div>}
            {error && <div className="text-red-600 mt-2">{error}</div>}
            {/* </form> */}
        </div>
    );
};

// ====== Helper Components ======
const Input = ({ label, ...props }) => (
    <div className="flex flex-col">
        {label && <label className="mb-1 font-semibold text-gray-700">{label}</label>}
        <input {...props} className="border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200" />
    </div>
);

const Select = ({ label, children, ...props }) => (
    <div className="flex flex-col">
        {label && <label className="mb-1 font-semibold text-gray-700">{label}</label>}
        <select {...props} className="border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200">
            {children}
        </select>
    </div>
);

const Section = ({ title, children }) => (
    <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        {children}
    </div>
);

const ProgressBar = ({ currentStep, steps }) => (
    <div className="flex items-center mb-6">
        {steps.map((step, idx) => (
            <div key={idx} className="flex-1">
                <div
                    className={`w-full h-2 rounded-full ${idx <= currentStep ? "bg-blue-500" : "bg-gray-200"}`}
                ></div>
                <div className="text-xs text-center mt-1">{step}</div>
            </div>
        ))}
    </div>
);

const btnPrimary = "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition";
const btnSecondary = "px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition";

export default ProfileTabs;
