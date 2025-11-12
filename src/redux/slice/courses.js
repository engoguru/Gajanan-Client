import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Base_url } from "../../utils/Baseurl";

const BASE_URL = `${Base_url}/api/courses`;

/* ================================
   🟢 Async Thunks
================================ */

// Get all courses
export const getAllCourses = createAsyncThunk("courses/getAll", async (_, thunkAPI) => {
  try {
    const { data } = await axios.get(BASE_URL);
    return data.course || data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch courses");
  }
});

// Get course by ID
export const getCourseById = createAsyncThunk("courses/getById", async (id, thunkAPI) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/${id}`);
    return data.course || data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Course not found");
  }
});

// Create a new course
export const createCourse = createAsyncThunk("courses/create", async (formData, thunkAPI) => {
  try {
    const { data } = await axios.post(BASE_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.course || data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to create course");
  }
});

// Update course
export const updateCourse = createAsyncThunk("courses/update", async ({ id, formData }, thunkAPI) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.course || data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to update course");
  }
});

// Delete course
export const deleteCourse = createAsyncThunk("courses/delete", async (id, thunkAPI) => {
  try {
    await axios.delete(`${BASE_URL}/${id}`);
    return id; // Return deleted course ID for easy removal from state
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to delete course");
  }
});

/* ================================
   🟣 Slice
================================ */

const courseSlice = createSlice({
  name: "courses",
  initialState: {
    courses: [],
    course: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCourse: (state) => {
      state.course = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all
      .addCase(getAllCourses.pending, (state) => { state.loading = true; })
      .addCase(getAllCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getAllCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get by ID
      .addCase(getCourseById.pending, (state) => { state.loading = true; })
      .addCase(getCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.course = action.payload;
      })
      .addCase(getCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createCourse.pending, (state) => { state.loading = true; })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.courses.push(action.payload);
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateCourse.pending, (state) => { state.loading = true; })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.courses.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) state.courses[index] = action.payload;
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteCourse.pending, (state) => { state.loading = true; })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = state.courses.filter((c) => c._id !== action.payload);
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCourse, clearError } = courseSlice.actions;
export default courseSlice.reducer;
