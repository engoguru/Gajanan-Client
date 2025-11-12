import React, { useState, useEffect } from 'react';

import StatsSection from '../../components/statsSection/StatsSection';
import TrustedCompaniesCarousel from '../../components/trustedCompaniesLogo/TrustedCompaniesCarousel';

import AboutGsl from '../../components/aboutGsl/AboutGsl';
import HomeJobs from '../../components/homeJobs/HomeJobs';
import FindJob from '../../components/findJob/FindJob';
import BlogSection from '../../components/blogSection/BlogSection';
import UserFeedback from '../../components/testimonial/UserFeedback';
import HeroCarousel from '../../components/hero/Herosection';
import EmployerProcess from '../../components/process/Employerprocess';
import CollegeProcess from '../../components/process/Collegeprocess';
import JobSeekProcess from '../../components/process/Jobseekerprocess';

const Home = () => {
  const [activeProcess, setActiveProcess] = useState('jobseeker');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeroCarousel />
      <StatsSection />
      <TrustedCompaniesCarousel />
      <AboutGsl />
      <div style={{ textAlign: 'center', margin: '40px 0' }}>
        <button
          onClick={() => setActiveProcess('jobseeker')}
          style={{
            margin: '0 10px',
            padding: '10px 20px',
            backgroundColor: activeProcess === 'jobseeker' ? 'teal' : '#e0e0e0',
            color: activeProcess === 'jobseeker' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          See Jobseeker
        </button>
        <button
          onClick={() => setActiveProcess('college')}
          style={{
            margin: '0 10px',
            padding: '10px 20px',
            backgroundColor: activeProcess === 'college' ? 'teal' : '#e0e0e0',
            color: activeProcess === 'college' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          See College
        </button>
        <button
          onClick={() => setActiveProcess('employer')}
          style={{
            margin: '0 10px',
            padding: '10px 20px',
            backgroundColor: activeProcess === 'employer' ? 'teal' : '#e0e0e0',
            color: activeProcess === 'employer' ? '#fff' : '#000',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          See Employer
        </button>
      </div>

      {activeProcess === 'jobseeker' && <JobSeekProcess />}
      {activeProcess === 'college' && <CollegeProcess />}
      {activeProcess === 'employer' && <EmployerProcess />}
      <HomeJobs />
      <FindJob />
      <UserFeedback />
      <BlogSection />
    </>
  );
};

export default Home;
