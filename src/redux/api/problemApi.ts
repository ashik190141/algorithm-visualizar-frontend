import { baseApi } from "./baseApi";

export const problemApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createProblem: build.mutation({
      query: (data) => ({
        url: `/problem-solving`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["problem-solving"],
    }),

    getProblem: build.query({
      query: (title) => ({
        url: `/problem-solving/${title}`,
        method: "GET",
      }),
      providesTags: ["problem-solving"],
    }),

    runProblem: build.mutation({
      query: (data) => ({
        url: `/problem-solving/check-problem/${data.id}`,
        method: "POST",
        body: data.body,
      }),
      invalidatesTags: ["problem-solving"],
    }),
  }),
});

export const { useCreateProblemMutation, useGetProblemQuery, useRunProblemMutation } = problemApi;
