import React from "react";
import ProcessSteps from "./Process";

// Define college steps
const collegeSteps = [
  { title: "Sign Up", desc: "Register your institution.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M8 12h32v28H8z"/></svg> },
  { title: "Upload Student Data", desc: "Add your students’ profiles.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M16 20h16M16 28h16"/></svg> },
  { title: "Collaborate with Companies", desc: "Get placement opportunities.", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><circle cx="24" cy="24" r="8"/><path d="M32 16l8-8"/></svg> },
  { title: "Place Students", desc: "Celebrate successful placements!", icon: <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48"><path d="M8 24h32M16 16l8-8 8 8"/></svg> },
];

const CollegeProcess = () => (
  <ProcessSteps
    title="College Placement Process"
    description="Step-by-step process for campus placements."
    steps={collegeSteps}
  />
);

export default CollegeProcess;
