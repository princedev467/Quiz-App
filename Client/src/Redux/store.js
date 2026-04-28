import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/auth.slice';
import alertReducer from './slice/alert.Slice';
import quizReducer from './slice/quiz.slice';
import { courseApi } from './Api/Course.Api';
import { sectionApi } from './Api/Section.Api';
import { quizApi } from './Api/Quiz.Api';
import { quizContentApi } from './Api/QuizContent.Api';

export const confistore = () => {
    const store = configureStore({
        reducer: {
            auth: authReducer,
            alert: alertReducer,
            quiz: quizReducer,
            [courseApi.reducerPath]: courseApi.reducer,
            [sectionApi.reducerPath]: sectionApi.reducer,
            [quizApi.reducerPath]: quizApi.reducer,
            [quizContentApi.reducerPath]: quizContentApi.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(
               [ courseApi.middleware,
                sectionApi.middleware,
                quizApi.middleware,
                quizContentApi.middleware,]
            ),
    });
    
    return store;
}
