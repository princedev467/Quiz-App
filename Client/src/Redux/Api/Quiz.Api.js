import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../../utility/url'

export const quizApi = createApi({
  reducerPath: 'quizApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getquiz: builder.query({
      query: () => 'quiz/getAllquiz',
      providesTags: ['quiz']
    }),
    getQuizByCourse: builder.query({
      query: (courseId) => `quiz/getByCourse/${courseId}`,
      providesTags: ['quiz']
    }),
    addquiz: builder.mutation({
      query: (data) => ({
        url: 'quiz/addquiz',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['quiz']
    }),
    updatequiz: builder.mutation({
      query: (data) => ({
        url: `quiz/updatequiz/${data._id}`,
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['quiz']
    }),
    deletequiz: builder.mutation({
      query: (id) => ({
        url: `quiz/deletequiz/${id}`,
        method: 'DELETE',
        body: id
      }),
      invalidatesTags: ['quiz']
    }),
  })
})

export const {
  useGetquizQuery,
  useGetQuizByCourseQuery,
  useAddquizMutation,
  useUpdatequizMutation,
  useDeletequizMutation
} = quizApi