import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosinstance } from "../../utility/Axios_interceptor";
import { setAlert } from "./alert.Slice";

const initialState = {
    isLoading: false,
    courses: [],
    sections: [],
    quizzesByCourse: [],
    error: null
};

export const getAllCourses = createAsyncThunk(
    'course/getAllCourses',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosinstance.get('course/getAllCourse');
            if (response.data.success) return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Error fetching courses");
        }
    }
);

export const addCourse = createAsyncThunk(
    'course/addCourse',
    async (data, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.post('course/addCourse', data);
            if (response.data.success) {
                dispatch(setAlert({ text: response.data.message || "Course added!", variant: "success" }));
                return response.data.data;
            }
        } catch (error) {
            const msg = error.response?.data?.message || "Error adding course";
            dispatch(setAlert({ text: msg, variant: "error" }));
            return rejectWithValue(msg);
        }
    }
);

export const getAllSections = createAsyncThunk(
    'course/getAllSections',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosinstance.get('section/getAllSection');
            if (response.data.sucess || response.data.success) return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Error fetching sections");
        }
    }
);

export const addSection = createAsyncThunk(
    'course/addSection',
    async (data, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.post('section/addSection', data);
            if (response.data.success) {
                dispatch(setAlert({ text: response.data.message || "Section added!", variant: "success" }));
                return response.data.data;
            }
        } catch (error) {
            const msg = error.response?.data?.message || "Error adding section";
            dispatch(setAlert({ text: msg, variant: "error" }));
            return rejectWithValue(msg);
        }
    }
);

export const getQuizzesByCourse = createAsyncThunk(
    'course/getQuizzesByCourse',
    async (courseId, { rejectWithValue }) => {
        try {
            const response = await axiosinstance.get(`quiz/getByCourse/${courseId}`);
            if (response.data.success) return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Error fetching sections for course");
        }
    }
);

const courseSlice = createSlice({
    name: 'course',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllCourses.pending, (state) => { state.isLoading = true; })
            .addCase(getAllCourses.fulfilled, (state, action) => {
                state.isLoading = false;
                state.courses = action.payload || [];
            })
            .addCase(getAllCourses.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(addCourse.pending, (state) => { state.isLoading = true; })
            .addCase(addCourse.fulfilled, (state, action) => {
                state.isLoading = false;
                if (action.payload) state.courses.push(action.payload);
            })
            .addCase(addCourse.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(getAllSections.pending, (state) => { state.isLoading = true; })
            .addCase(getAllSections.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sections = action.payload || [];
            })
            .addCase(getAllSections.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(addSection.pending, (state) => { state.isLoading = true; })
            .addCase(addSection.fulfilled, (state, action) => {
                state.isLoading = false;
                if (action.payload) state.sections.push(action.payload);
            })
            .addCase(addSection.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(getQuizzesByCourse.pending, (state) => { state.isLoading = true; })
            .addCase(getQuizzesByCourse.fulfilled, (state, action) => {
                state.isLoading = false;
                state.quizzesByCourse = action.payload || [];
            })
            .addCase(getQuizzesByCourse.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
});

export default courseSlice.reducer;
