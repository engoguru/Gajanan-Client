import { configureStore } from '@reduxjs/toolkit';
import jobssliceReducer from "../redux/slice/Jobsslice"
import applicationSliceReducer from "../redux/slice/Jobsslice"
import jobSeekerProfileReducer from "../redux/slice/jobSeekerProfileSlice"
import employerProfileReducer from "../redux/employerslice/EmployerSlice"
import postJobReducer from "../redux/employerslice/PostJobSlice"
import collegeProfileReducer from "../redux/CollegeSlice/CollegeSlice"
import studentProfileReducer from "../redux/CollegeSlice/AddStudentSlice"
import agencyProfileReducer from "../redux/agencySlice/AgencySlice"
import agencyStudentProfileReducer from "../redux/agencySlice/AddStudentSlice"

import userData from "../redux/userSlice/user";


import coursesData from "../redux/slice/courses"

const store = configureStore({
    reducer: {
        jobs: jobssliceReducer,
        postjobs: postJobReducer,
        application: applicationSliceReducer,
        jobSeekerProfile: jobSeekerProfileReducer,
        employerProfile: employerProfileReducer,
        collegeProfile: collegeProfileReducer,
        studentProfile : studentProfileReducer,
        agencyProfile: agencyProfileReducer,
        agencyStudentProfile : agencyStudentProfileReducer,

        userLogged:userData,

        paidCourse:coursesData

    }
});

export default store;
