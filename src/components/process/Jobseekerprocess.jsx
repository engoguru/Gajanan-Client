import React from "react";
import ProcessSteps from "./Process";
import { UserPlus, Search, Send, Briefcase } from "lucide-react";

const steps = [
  { title: "Account Create", desc: "Start your profile confidently.", icon: <UserPlus className="text-cyan-400 w-10 h-10" /> },
  { title: "Find Jobs", desc: "Search opportunities easily.", icon: <Search className="text-cyan-400 w-10 h-10" /> },
  { title: "Apply Jobs", desc: "Apply and stand out.", icon: <Send className="text-cyan-400 w-10 h-10" /> },
  { title: "Get Placed", desc: "Land your dream role.", icon: <Briefcase className="text-cyan-400 w-10 h-10" /> },
];

const JobSeekProcess = () => (
  <ProcessSteps
    title="GSL Jobseeker Process"
    description="Step-by-step journey to get hired with GSL."
    steps={steps}
  />
);

export default JobSeekProcess;
