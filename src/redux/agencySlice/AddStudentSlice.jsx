import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const BASE_URL = `${Base_url}/api/agency-students`;

const getAuthToken = () => localStorage.getItem('token');

// Create Student Profile
export const createStudent = createAsyncThunk(
    'agencyStudentProfile/create',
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
            return rejectWithValue(err.response?.data || { message: 'Failed to create student profile' });
        }
    }
);

// Update Student Profile
export const updateStudentProfile = createAsyncThunk(
    'agencyStudentProfile/update',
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
            return rejectWithValue(err.response?.data || { message: 'Failed to update student profile' });
        }
    }
);

// Remove Student Profile
export const removeStudentProfile = createAsyncThunk(
    'agencyStudentProfile/remove',
    async ({ id }, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            await axios.delete(`${BASE_URL}/delete/${id}`, {
                withCredentials: true,
                headers: { Authorization: `Bearer ${token}` },
            });
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to delete student profile' });
        }
    }
);

// Fetch All Student Profiles
export const fetchStudentProfile = createAsyncThunk(
    'agencyStudentProfile/fetchall',
    async (_, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.get(
                `${BASE_URL}/all`,
                {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return res?.data?.profiles;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to fetch student profile' });
        }
    }
);

// Get Single Student by ID
export const getStudentById = createAsyncThunk(
    'agencyStudentProfile/getById',
    async (id, { rejectWithValue }) => {
        try {
            const token = getAuthToken();
            const res = await axios.get(
                `${BASE_URL}/single/${id}`,
                {
                    withCredentials: true,
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return res.data.profile;
        } catch (err) {
            return rejectWithValue(err.response?.data || { message: 'Failed to fetch student by id' });
        }
    }
);

const initialState = {
    agencyStudentProfile: [],
    loading: false,
    error: null,
    singleStudent: null,
};

const StudentSlice = createSlice({
    name: 'agencyStudentProfile',
    initialState,
    reducers: {
        setStep: (state, action) => { state.step = action.payload; },
        clearError: (state) => { state.error = null; },
        agencyStudentProfileCreated: (state, action) => { 
            state.agencyStudentProfile = [
                ...state.agencyStudentProfile,
                action.payload,
            ];
        },
        agencyStudentProfileUpdated: (state, action) => {
            state.agencyStudentProfile = state.agencyStudentProfile.map(student =>
                student._id === action.payload._id ? { ...student, ...action.payload } : student
            );
        },
        agencyStudentProfileDeleted: (state, action) => {
            state.agencyStudentProfile = state.agencyStudentProfile.filter(
                (student) => student._id !== action.payload
            );
        },
    },
    extraReducers: (builder) => {
        builder
            // CREATE
            .addCase(createStudent.pending, (state) => { state.loading = true; })
            .addCase(createStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.agencyStudentProfile = [...state.agencyStudentProfile, action.payload];
                state.error = null;
            })
            .addCase(createStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to create student profile';
            })
            // UPDATE
            .addCase(updateStudentProfile.pending, (state) => { state.loading = true; })
            .addCase(updateStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.agencyStudentProfile = state.agencyStudentProfile.map(student =>
                    student._id === action.payload._id ? { ...student, ...action.payload } : student
                );
                state.error = null;
            })
            .addCase(updateStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to update student profile';
            })
            // DELETE
            .addCase(removeStudentProfile.pending, (state) => { state.loading = true; })
            .addCase(removeStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.agencyStudentProfile = state.agencyStudentProfile.filter(
                    (student) => student._id !== action.payload
                );
            })
            .addCase(removeStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to delete student profile';
            })
            // FETCH ALL
            .addCase(fetchStudentProfile.pending, (state) => { state.loading = true; })
            .addCase(fetchStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.agencyStudentProfile = action.payload || [];
                state.error = null;
            })
            .addCase(fetchStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to fetch student profile';
            })
            // FETCH SINGLE
            .addCase(getStudentById.pending, (state) => {
                state.loading = true;
                state.singleStudent = null;
            })
            .addCase(getStudentById.fulfilled, (state, action) => {
                state.loading = false;
                state.singleStudent = action.payload;
                state.error = null;
            })
            .addCase(getStudentById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to fetch student by id';
                state.singleStudent = null;
            });
    },
});

export const {
    setStep,
    clearError,
    agencyStudentProfileCreated,
    agencyStudentProfileUpdated,
    agencyStudentProfileDeleted,
} = StudentSlice.actions;

export default StudentSlice.reducer;
