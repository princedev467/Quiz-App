import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosinstance } from "../../utility/Axios_interceptor";
import { setAlert } from "./alert.Slice";

const initialState = {
    isLoading: false,
    quizzes: [],
    quizContents: [],
    error: null
};

// Add a Quiz (Language/Section)
export const addQuiz = createAsyncThunk(
    'quiz/addQuiz',
    async (data, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.post('quiz/addquiz', data);
            if (response.data.success) {
                dispatch(setAlert({ text: response.data.message || "Quiz added successfully", variant: "success" }));
                return response.data.data;
            }
        } catch (error) {
            const message = error.response?.data?.message || "Error adding quiz";
            dispatch(setAlert({ text: message, variant: "error" }));
            return rejectWithValue(message);
        }
    }
);

// Get All Quizzes
export const getAllQuiz = createAsyncThunk(
    'quiz/getAllQuiz',
    async (_, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.get('quiz/getAllquiz');
            if (response.data.success) {
                return response.data.data;
            }
        } catch (error) {
            const message = error.response?.data?.message || "Error fetching quizzes";
            return rejectWithValue(message);
        }
    }
);

// Get All Quiz Content
export const getAllQuizContent = createAsyncThunk(
    'quiz/getAllQuizContent',
    async (_, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.get('quizContent/getAllquizContent');
            if (response.data.success || response.data.sucess) {
                return response.data.data;
            }
        } catch (error) {
            const message = error.response?.data?.message || "Error fetching quiz content";
            return rejectWithValue(message);
        }
    }
);

// Add Quiz Content (Questions)
export const addQuizContent = createAsyncThunk(
    'quiz/addQuizContent',
    async (data, { dispatch, rejectWithValue }) => {
        try {
            const response = await axiosinstance.post('quizContent/addquizContent', data);
            if (response.data.success) {
                dispatch(setAlert({ text: response.data.message || "Question added successfully", variant: "success" }));
                return response.data.data;
            }
        } catch (error) {
            const message = error.response?.data?.message || "Error adding question";
            dispatch(setAlert({ text: message, variant: "error" }));
            return rejectWithValue(message);
        }
    }
);

const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Add Quiz
        builder.addCase(addQuiz.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(addQuiz.fulfilled, (state, action) => {
            state.isLoading = false;
            // Optionally add to list if not fetching again
            if (action.payload) {
                state.quizzes.push(action.payload);
            }
        });
        builder.addCase(addQuiz.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        // Get All Quizzes
        builder.addCase(getAllQuiz.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(getAllQuiz.fulfilled, (state, action) => {
            state.isLoading = false;
            state.quizzes = action.payload;
        });
        builder.addCase(getAllQuiz.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        // Add Quiz Content
        builder.addCase(addQuizContent.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(addQuizContent.fulfilled, (state) => {
            state.isLoading = false;
        });
        builder.addCase(addQuizContent.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        // Get All Quiz Content
        builder.addCase(getAllQuizContent.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(getAllQuizContent.fulfilled, (state, action) => {
            state.isLoading = false;
            state.quizContents = action.payload;
        });
        builder.addCase(getAllQuizContent.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    }
});

export default quizSlice.reducer;
