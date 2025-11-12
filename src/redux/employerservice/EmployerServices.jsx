import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const employerendpoint = `${Base_url}/api/employers`;

export const getAllJobs = async () => {
    const response = await axios.get(`${employerendpoint}/all`);
    console.log('[getAllJobs] Response data:', response.data);
    return response.data.jobs;
};

export const getJobById = async (id) => {
    const response = await axios.get(`${employerendpoint}/single/${id}`, { withCredentials: true });
    console.log('[getJobById] Response data:', response.data);
    return response.data.job;
};

export const getapplicationbyid = async (id) => {
    const response = await axios.get(`${employerendpoint}/jobseeker/${id}/applications`, { withCredentials: true });
    return response.data.applications;
}
