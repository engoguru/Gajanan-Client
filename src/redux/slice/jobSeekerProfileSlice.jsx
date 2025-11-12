import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const BASE_URL = `${Base_url}/api/jobseekers`;

const getAuthToken = () => localStorage.getItem('token');
// Create profile
export const createJobSeekerProfile = createAsyncThunk(
  'jobSeekerProfile/create',
  async (formData, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const res = await axios.post(BASE_URL, formData, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.profile;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to create profile' });
    }
  }
);


export const updateJobSeekerProfile = createAsyncThunk(
  'jobSeekerProfile/update',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const res = await axios.put(`${BASE_URL}/update/${id}`, formData, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.profile;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to update profile' });
    }
  }
);

// Fetch my profile
export const fetchJobSeekerProfile = createAsyncThunk(
  'jobSeekerProfile/fetchSingle',
  async (_, { rejectWithValue }) => {
    try {
      // const token = getAuthToken();
          const res = await axios.get(`${BASE_URL}/single`, {
        withCredentials: true, // Ensure cookies are sent with the request
      });
      return res.data.profile;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to fetch profile' });
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  error: null,
  step: 0,
};

const jobSeekerProfileSlice = createSlice({
  name: 'jobSeekerProfile',
  initialState,
  reducers: {
    setStep: (state, action) => { state.step = action.payload; },
    clearError: (state) => { state.error = null; },

    profileCreated: (state, action) => {
      state.profile = action.payload;
    },
    profileUpdated: (state, action) => {
      if (state.profile && state.profile._id === action.payload.id) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    profileDeleted: (state, action) => {
      if (state.profile && state.profile._id === action.payload) {
        state.profile = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createJobSeekerProfile.pending, (state) => { state.loading = true; })
      .addCase(createJobSeekerProfile.fulfilled, (state, action) => {
        state.loading = false; state.profile = action.payload; state.error = null;
      })
      .addCase(createJobSeekerProfile.rejected, (state, action) => {
        state.loading = false; state.error = action.payload?.message || 'Failed to create profile';
      })
      .addCase(updateJobSeekerProfile.pending, (state) => { state.loading = true; })
      .addCase(updateJobSeekerProfile.fulfilled, (state, action) => {
        state.loading = false; state.profile = action.payload; state.error = null;
      })
      .addCase(updateJobSeekerProfile.rejected, (state, action) => {
        state.loading = false; state.error = action.payload?.message || 'Failed to update profile';
      })
      .addCase(fetchJobSeekerProfile.pending, (state) => { state.loading = true; })
      .addCase(fetchJobSeekerProfile.fulfilled, (state, action) => {
        state.loading = false; state.profile = action.payload; state.error = null;
      })
      .addCase(fetchJobSeekerProfile.rejected, (state, action) => {
        state.loading = false; state.error = action.payload?.message || 'Failed to fetch profile';
      });
  },
});

export const {
  setStep, clearError, profileCreated, profileUpdated, profileDeleted,
} = jobSeekerProfileSlice.actions;
export default jobSeekerProfileSlice.reducer;
