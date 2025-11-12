import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Base_url } from '../../utils/Baseurl';

const BASE_URL = `${Base_url}/api/college-students`;

const getAuthToken = () => localStorage.getItem('token');

// Create Student Profile
export const createStudent = createAsyncThunk(
    'studentProfile/create',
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
    'studentProfile/update',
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

// Fetch Student Profile
export const fetchStudentProfile = createAsyncThunk(
    'studentProfile/fetchall',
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

// Initial state
// const initialState = {
//     studentProfile: null,
//     loading: false,
//     error: null,
//     step: 0,
// };

// Slice
const StudentSlice = createSlice({
    name: 'studentProfile',
    initialState: {
        studentProfile: null,
        loading: false,
        error: null,
    },
    reducers: {
        setStep: (state, action) => { state.step = action.payload; },
        clearError: (state) => { state.error = null; },
        studentProfileCreated: (state, action) => { state.studentProfile = action.payload; },
        studentProfileUpdated: (state, action) => {
            if (state.studentProfile && state.studentProfile._id === action.payload.id) {
                state.studentProfile = { ...state.studentProfile, ...action.payload };
            }
        },
        studentProfileDeleted: (state, action) => {
            if (state.studentProfile && state.studentProfile._id === action.payload) {
                state.studentProfile = null;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createStudent.pending, (state) => { state.loading = true; })
            .addCase(createStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.studentProfile = action.payload;
                state.error = null;
            })
            .addCase(createStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to create student profile';
            })
            .addCase(updateStudentProfile.pending, (state) => { state.loading = true; })
            .addCase(updateStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.studentProfile = action.payload;
                state.error = null;
            })
            .addCase(updateStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to update student profile';
            })
            .addCase(fetchStudentProfile.pending, (state) => { state.loading = true; })
            .addCase(fetchStudentProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.studentProfile = action.payload;
                state.error = null;
            })
            .addCase(fetchStudentProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to fetch student profile';
            });
    },
});

// Export actions and reducer
export const {
    setStep,
    clearError,
    studentProfileCreated,
    studentProfileUpdated,
    studentProfileDeleted,
} = StudentSlice.actions;

export default StudentSlice.reducer;
