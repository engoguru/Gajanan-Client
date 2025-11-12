import React,{useEffect} from 'react';
import './App.css';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from './components/scrollTop/Scrollontop';
import { Navigate, Route, Routes } from 'react-router-dom';
import AboutUs from './pages/aboutUs/AboutUs';
import Layout from './components/layout/Layout';
import Hompage from './pages/Hompage/Hompage';
import JobseekerDashboard from './components/Jobseekerdashboard/DashboardJobseeker';
import ProfilePage from './components/Jobseekerdashboard/mypofile/Myprofile';
import DashboardLayout from './components/layout/DasboardLayout';
import JobseekerPrivateRoute from './route/JobseekerPrivateroute';
import { useAuth } from './auth/Auth';
import EmployerPrivateRoute from './route/EmployerPrivateRoute';
import EmployerLayout from './components/layout/EmployerLayout';
import EmployerDashboard from './components/employerDashboard/EmployerDashboard';
import ContactUs from './pages/Workwithus';
import BlogDetails from './components/blogSection/Blogdetails';
import BlogPage from './components/blogSection/BlogPage';
import GovernmentJobDetail from './components/GovermentJobs/GovermentJobsdetailspage';
import Govermentjobs from './components/GovermentJobs/Govermentjobs';
import PaidCourse from './components/paidCourses/PaidCourse';
import PaidCourseDetail from './components/paidCourses/PaidCoursedetail';
import EmployerPorfilePage from './components/employerDashboard/myprofile/MyProfile';
import CollegePrivateRoute from './route/CollegesPricvateRoute';
import CollegeLayout from './components/layout/CollegeLayout';
import CollegeDashboard from './components/collegedashboard/CollegeDashboard';
import CollegeProfileTabs from './components/collegedashboard/tabs/CollegeProfileTabs';
import CollegeProfilePage from './components/collegedashboard/myprofile/CollegeProfile';
import AgencyPrivateRoute from './route/AgencyPrivateRoute';
import AgencyLayout from './components/layout/AgencyLayout';
import AgencyProfilePage from './components/agencyDashboard/myprofile/AgencyProfile';
import AgencyDashboard from './components/agencyDashboard/AgencyDashboard';


import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from './redux/userSlice/user';
import AllJob from './pages/jobPage/AllJob';
import ViewJobDetail from './pages/jobPage/ViewJobDetail';

function App() {
  const { loading } = useAuth();

    const dispatch = useDispatch();
 const { user, loading:userloading, error } = useSelector(state => state.userLogged);


  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-lg font-semibold">Loading authentication...</div>
      </div>
    );
  }
// console.log(user,"userdetails")
  return (
    <>
      <Toaster />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Hompage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/blogs" element={<BlogPage />} />
          <Route path="/govjobs" element={<Govermentjobs />} />
          <Route path="/paidcourse" element={<PaidCourse />} />
          <Route path="/government-job/:id" element={<GovernmentJobDetail />} />
          <Route path="/paid-course/:id" element={<PaidCourseDetail />} />
          <Route path='/all-job' element={<AllJob/>}/>
          <Route path="/job-view-detail/:id" element={<ViewJobDetail/>}/>
        </Route>

        {/* Jobseeker dashboard routes   */}

        <Route path="/dashboard" element={<Navigate to="/jobseeker/dashboard" replace />} />
        <Route path="jobseeker/*" element={<JobseekerPrivateRoute />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard/*" element={<DashboardLayout />}>
            <Route index element={<JobseekerDashboard />} />
            <Route path="myprofile" element={<ProfilePage />} />
          </Route>
        </Route>

        {/* Employer dashboard routes   */}
        <Route path="/employer" element={<Navigate to="/employer/dashboard" replace />} />
        <Route path="employer/*" element={<EmployerPrivateRoute />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard/*" element={<EmployerLayout />}>
            <Route index element={<EmployerDashboard />} />
            <Route path="myprofile" element={<EmployerPorfilePage />} />
          </Route>
        </Route>

        {/* Colleges dashboard routes   */}

        <Route path="/colleges" element={<Navigate to="/colleges/dashboard" replace />} />
        <Route path="colleges/*" element={<CollegePrivateRoute />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard/*" element={<CollegeLayout />}>
            <Route index element={<CollegeDashboard />} />
            <Route path="myprofile" element={<CollegeProfilePage />} />
          </Route>
        </Route>

        {/* Agency or trainees  Dashboard Routes */}
        <Route path="/trainees" element={<Navigate to="/trainees/dashboard" replace />} />
        <Route path="trainees/*" element={<AgencyPrivateRoute />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard/*" element={<AgencyLayout />}>
            <Route index element={<AgencyDashboard />} />
            <Route path="myprofile" element={<AgencyProfilePage />} />
          </Route>
        </Route>


      </Routes>
    </>
  );
}

export default App;
