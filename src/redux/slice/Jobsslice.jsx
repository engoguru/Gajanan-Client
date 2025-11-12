import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllJobs, getapplicationbyid, getJobById } from '../services/Jobservices';

export const fetchJobs = createAsyncThunk(
  'jobs/fetchJobs',
  async (filters, { rejectWithValue }) => {
   
    try {
      const jobs = await getAllJobs(filters);
      return jobs;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchJobById = createAsyncThunk(
  'jobs/fetchJobById',
  async (id, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setJobLoading());
      const job = await getJobById(id);
      return job;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchapplicationbyId = createAsyncThunk(
  "jobs/fetchapplicationbyId",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setappliedLoading());
      const application = await getapplicationbyid(id);
      return application;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  items: [],
  application: [],
  current: null,
  loading: false,
  error: null
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setJobLoading(state) {
      state.loading = true;
      state.current = null;
      state.error = null;
    },
    setappliedLoading(state) {
      state.loading = true;
      state.error = null;
    },
    clearAppliedJob(state) {
      state.loading = true;
      state.error = null;
    },
    setCurrentJob(state, action) {
      state.current = action.payload;
      state.error = null;
    },
    clearCurrentJob(state) {
      state.current = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchJobs.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchapplicationbyId.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchapplicationbyId.fulfilled, (state, action) => {
        state.loading = false;
        state.application = action.payload;
      })
      .addCase(fetchJobById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setJobLoading, clearCurrentJob, setappliedLoading, clearAppliedJob } = jobsSlice.actions;
export default jobsSlice.reducer;
