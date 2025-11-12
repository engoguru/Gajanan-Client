import React from "react";
import ProcessSteps from "./Process";

// Define employer steps
const employerSteps = [
  { title: "Register Company", desc: "Sign up & verify details.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M8 12h32v28H8z"/><path d="M16 20h16M16 28h10"/></svg> },
  { title: "Post Jobs", desc: "List open positions easily.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M6 8h36v32H6z"/><path d="M6 16h36"/></svg> },
  { title: "Shortlist Candidates", desc: "Manage applicants effectively.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><circle cx="24" cy="16" r="8"/><path d="M6 40c0-8 7-14 18-14s18 6 18 14"/></svg> },
  { title: "Hire Talent", desc: "Connect & onboard top talent.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M8 24h32"/><path d="M16 16l8-8 8 8"/></svg> },
];

const EmployerProcess = () => (
  <ProcessSteps
    title="Employer Hiring Process"
    description="How to find, shortlist & hire the best talent."
    steps={employerSteps}
  />
);

export default EmployerProcess;
