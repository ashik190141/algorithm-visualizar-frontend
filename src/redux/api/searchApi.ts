import { baseApi } from "./baseApi";

export const searchApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    binarySearch: build.mutation({
      query: (data) => ({
        url: `/algorithm/binary-search`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
    useBinarySearchMutation
} = searchApi