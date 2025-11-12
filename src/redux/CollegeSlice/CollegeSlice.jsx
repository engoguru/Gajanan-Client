import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const BASE_URL = `${Base_url}/api/colleges`;

const getAuthToken = () => localStorage.getItem('token');

export const createCollegeProfile = createAsyncThunk(
    'collegeProfile/create',
    async (formData, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.post(
                BASE_URL,
                formData,
                {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return res.data.profile;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to create college profile' });
        }
    }
);

export const updateCollegeProfile = createAsyncThunk(
    'collegeProfile/update',
    async ({ id, formData }, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.put(
                `${BASE_URL}/update/${id}`,
                formData,
                {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return res.data.profile;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to update college profile' });
        }
    }
);

/**
* Fetch College Profile
 */
export const fetchCollegeProfile = createAsyncThunk(
    'collegeProfile/fetchSingle',
    async (_, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.get(
                `${BASE_URL}/my-profile`,
                {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return res.data.profile;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to fetch college profile' });
        }
    }
);

const initialState = {
    collegeProfile: null,
    loading: false,
    error: null,
    step: 0,
};

const CollegeProfileSlice = createSlice({
    name: 'collegeProfile',
    initialState,
    reducers: {
        setStep: (state, action) => { state.step = action.payload; },
        clearError: (state) => { state.error = null; },
        collegeProfileCreated: (state, action) => { state.collegeProfile = action.payload; },
        collegeProfileUpdated: (state, action) => {
            if (state.collegeProfile && state.collegeProfile._id === action.payload.id) {
                state.collegeProfile = { ...state.collegeProfile, ...action.payload };
            }
        },
        collegeProfileDeleted: (state, action) => {
            if (state.collegeProfile && state.collegeProfile._id === action.payload) {
                state.collegeProfile = null;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createCollegeProfile.pending, (state) => { state.loading = true; })
            .addCase(createCollegeProfile.fulfilled, (state, action) => {
                state.loading = false; state.collegeProfile = action.payload; state.error = null;
            })
            .addCase(createCollegeProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to create college profile';
            })
            .addCase(updateCollegeProfile.pending, (state) => { state.loading = true; })
            .addCase(updateCollegeProfile.fulfilled, (state, action) => {
                state.loading = false; state.collegeProfile = action.payload; state.error = null;
            })
            .addCase(updateCollegeProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to update college profile';
            })
            .addCase(fetchCollegeProfile.pending, (state) => { state.loading = true; })
            .addCase(fetchCollegeProfile.fulfilled, (state, action) => {
                state.loading = false; state.collegeProfile = action.payload; state.error = null;
            })
            .addCase(fetchCollegeProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to fetch college profile';
            });
    },
});

export const {
    setStep,
    clearError,
    collegeProfileCreated,
    collegeProfileUpdated,
    collegeProfileDeleted,
} = CollegeProfileSlice.actions;

export default CollegeProfileSlice.reducer;
