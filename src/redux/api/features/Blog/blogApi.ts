import { baseApi } from "../../baseApi";



export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllBlogs: builder.query({
      query: () => ({
        url: "/blog",
        method: "GET",
      }),
    }),

     getBlogBySlug: builder.query({
      query: (slug) => `/blog/${slug}`,
    }),
  }),
});

export const {
useGetAllBlogsQuery,
useGetBlogBySlugQuery
} = userApi;
