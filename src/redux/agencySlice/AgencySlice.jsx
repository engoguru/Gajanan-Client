import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const BASE_URL = `${Base_url}/api/agencies`;

const getAuthToken = () => localStorage.getItem('token');

export const createAgencyProfile = createAsyncThunk(
    'agencyProfile/create',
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
            return rejectWithValue(err.response?.data || { message: 'Failed to create agency profile' });
        }
    }
);

export const updateAgencyProfile = createAsyncThunk(
    'agencyProfile/update',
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
            return rejectWithValue(err.response?.data || { message: 'Failed to update agency profile' });
        }
    }
);


export const fetchAgencyProfile = createAsyncThunk(
    'agencyProfile/fetchSingle',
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
            return rejectWithValue(err.response?.data || { message: 'Failed to fetch agency profile' });
        }
    }
);

const initialState = {
    agencyProfile: null,
    loading: false,
    error: null,
    step: 0,
};

const AgencyProfileSlice = createSlice({
    name: 'agencyProfile',
    initialState,
    reducers: {
        setStep: (state, action) => { state.step = action.payload; },
        clearError: (state) => { state.error = null; },
        agencyProfileCreated: (state, action) => { state.agencyProfile = action.payload; },
        agencyProfileUpdated: (state, action) => {
            if (state.agencyProfile && state.agencyProfile._id === action.payload.id) {
                state.agencyProfile = { ...state.agencyProfile, ...action.payload };
            }
        },
        agencyProfileDeleted: (state, action) => {
            if (state.agencyProfile && state.agencyProfile._id === action.payload) {
                state.agencyProfile = null;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createAgencyProfile.pending, (state) => { state.loading = true; })
            .addCase(createAgencyProfile.fulfilled, (state, action) => {
                state.loading = false; state.agencyProfile = action.payload; state.error = null;
            })
            .addCase(createAgencyProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to create agency profile';
            })
            .addCase(updateAgencyProfile.pending, (state) => { state.loading = true; })
            .addCase(updateAgencyProfile.fulfilled, (state, action) => {
                state.loading = false; state.agencyProfile = action.payload; state.error = null;
            })
            .addCase(updateAgencyProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to update agency profile';
            })
            .addCase(fetchAgencyProfile.pending, (state) => { state.loading = true; })
            .addCase(fetchAgencyProfile.fulfilled, (state, action) => {
                state.loading = false; state.agencyProfile = action.payload; state.error = null;
            })
            .addCase(fetchAgencyProfile.rejected, (state, action) => {
                state.loading = false; state.error = action.payload?.message || 'Failed to fetch agency profile';
            });
    },
});

export const {
    setStep,
    clearError,
    agencyProfileCreated,
    agencyProfileUpdated,
    agencyProfileDeleted,
} = AgencyProfileSlice.actions;

export default AgencyProfileSlice.reducer;
