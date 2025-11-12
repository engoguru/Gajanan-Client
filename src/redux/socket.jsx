import { io } from 'socket.io-client';
import store from '../redux/store';
import {
  profileCreated,
  profileUpdated,
  profileDeleted
} from '../redux/slice/jobSeekerProfileSlice';
import {
  employerprofileCreated,
  employerprofileUpdated,
  employerprofileDeleted
} from '../redux/employerslice/EmployerSlice';

import { Base_url } from '../utils/Baseurl';

import { collegeProfileCreated, collegeProfileDeleted, collegeProfileUpdated } from './CollegeSlice/CollegeSlice';
import { studentProfileCreated, studentProfileDeleted, studentProfileUpdated } from './CollegeSlice/AddStudentSlice';

import { agencyProfileCreated, agencyProfileDeleted, agencyProfileUpdated } from './agencySlice/AgencySlice';
import { agencyStudentProfileCreated, agencyStudentProfileDeleted, agencyStudentProfileUpdated } from './agencySlice/AddStudentSlice';


const SOCKET_URL = Base_url;
console.log('SOCKET_URL', SOCKET_URL);

const socket = io(SOCKET_URL, {
  path: '/socket.io',
  transports: ['websocket'],
  secure: true,
  reconnectionAttempts: 5,
  rejectUnauthorized: false,
});

socket.on('connect', () => {
  console.log('Socket connected:', socket.id);
});

socket.on('jobseeker:created', (payload) => {
  console.log('Socket event: jobseeker:created', payload);
  store.dispatch(profileCreated(payload));
});

socket.on('jobseeker:updated', (payload) => {
  console.log('Socket event: jobseeker:updated', payload);
  store.dispatch(profileUpdated(payload));
});

socket.on('jobseeker:deleted', ({ id }) => {
  console.log('Socket event: jobseeker:deleted', id);
  store.dispatch(profileDeleted(id));
});

socket.on('employer:created', (payload) => {
  console.log('Socket event: employer:created', payload);
  store.dispatch(employerprofileCreated(payload));
});

socket.on('employer:updated', (payload) => {
  console.log('Socket event: employer:updated', payload);
  store.dispatch(employerprofileUpdated(payload));
});

socket.on('employer:deleted', ({ id }) => {
  console.log('Socket event: employer:deleted', id);
  store.dispatch(employerprofileDeleted(id));
});

socket.on('college:created', (payload) => {
  console.log('Socket event: college:created', payload);
  store.dispatch(collegeProfileCreated(payload));
});

socket.on('college:updated', (payload) => {
  console.log('Socket event: college:updated', payload);
  store.dispatch(collegeProfileUpdated(payload));
});

socket.on('college:deleted', ({ id }) => {
  console.log('Socket event: college:deleted', id);
  store.dispatch(collegeProfileDeleted(id));
});
socket.on('student:created', (payload) => {
  console.log('Socket event: student:created', payload);
  store.dispatch(studentProfileCreated(payload));
});

socket.on('student:updated', (payload) => {
  store.dispatch(studentProfileUpdated(payload));
});

socket.on('student:deleted', ({ id }) => {
  console.log('Socket event: student:deleted', id);
  store.dispatch(studentProfileDeleted(id));
});


socket.on('agency:created', (payload) => {
  console.log('Socket event: agency:created', payload);
  store.dispatch(agencyProfileCreated(payload));
});

socket.on('agency:updated', (payload) => {
  console.log('Socket event: agency:updated', payload);
  store.dispatch(agencyProfileUpdated(payload));
});

socket.on('agency:deleted', ({ id }) => {
  console.log('Socket event: agency:deleted', id);
  store.dispatch(agencyProfileDeleted(id));
});


socket.on('agencyStudent:created', (payload) => {
  console.log('Socket event: agencyStudent:created', payload);
  store.dispatch(agencyStudentProfileCreated(payload));
});

socket.on('agencyStudent:updated', (payload) => {
  store.dispatch(agencyStudentProfileUpdated(payload));
});

socket.on('agencyStudent:deleted', ({ id }) => {
  console.log('Socket event: agencyStudent:deleted', id);
  store.dispatch(agencyStudentProfileDeleted(id));
});

socket.on('disconnect', (reason) => {
  console.log('Socket disconnected:', reason);
});

export default socket;
