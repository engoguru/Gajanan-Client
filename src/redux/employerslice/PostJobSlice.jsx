import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const POST_JOB_BASE_URL = `${Base_url}/api/jobs`;

const getAuthToken = () => localStorage.getItem('token');

// Thunk: Create Post Job
export const createPostJob = createAsyncThunk(
    'postjobs/create',
    async (jobData, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.post(`${POST_JOB_BASE_URL}/create`, jobData, {
                withCredentials: true,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return res.data.job;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to create post job' });
        }
    }
);

export const fetchAllPostJobs = createAsyncThunk(
  'postjobs/fetchAllById',
  async (id, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const res = await axios.get(`${POST_JOB_BASE_URL}/my-jobs`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.jobs;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to fetch post jobs' });
    }
  }
);


// Initial State
const postJobInitialState = {
    postJobs: [],
    postJobLoading: false,
    postJobError: null,
};

// Slice
const PostJobSlice = createSlice({
    name: 'postjobs',
    initialState: postJobInitialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createPostJob.pending, (state) => {
                state.postJobLoading = true;
            })
            .addCase(createPostJob.fulfilled, (state, action) => {
                state.postJobLoading = false;
                state.postJobs.push(action.payload);
                state.postJobError = null;
            })
            .addCase(createPostJob.rejected, (state, action) => {
                state.postJobLoading = false;
                state.postJobError = action.payload?.message || 'Failed to create post job';
            })
            .addCase(fetchAllPostJobs.pending, (state) => {
                state.postJobLoading = true;
            })
            .addCase(fetchAllPostJobs.fulfilled, (state, action) => {
                state.postJobLoading = false;
                state.postJobs = action.payload;
                state.postJobError = null;
            })
            .addCase(fetchAllPostJobs.rejected, (state, action) => {
                state.postJobLoading = false;
                state.postJobError = action.payload?.message || 'Failed to fetch post jobs';
            });
    },
});

// Export reducer
export const postJobReducer = PostJobSlice.reducer;
export default postJobReducer;