import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const jobsEndpoint = `${Base_url}/api/jobs`;

export const getAllJobs = async (filters) => {
    console.log(filters,"filtersss")
    const response = await axios.get(`${jobsEndpoint}/all`, { params: filters });
    console.log('[getAllJobs] Response data:', response.data);
    return response.data.jobs;
};

export const getJobById = async (id) => {
    const response = await axios.get(`${jobsEndpoint}/single/${id}`, { withCredentials: true });
    console.log('[getJobById] Response data:', response.data);
    return response.data.job;
};

export const getapplicationbyid = async (id) => {
    const response = await axios.get(`${jobsEndpoint}/jobseeker/${id}/applications`, { withCredentials: true });
    return response.data.applications;
}
