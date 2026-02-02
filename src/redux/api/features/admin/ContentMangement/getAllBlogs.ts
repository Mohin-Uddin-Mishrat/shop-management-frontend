import { baseApi } from "../../../baseApi";

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
     getBlogs: builder.query({
      query: ({ page = 1, limit = 10 }) =>
        `/blog?page=${page}&limit=${limit}`,
      providesTags: ["Blog"],
    }),
    createBlog: builder.mutation({
      query: (formData) => ({
        url: "/blog",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Blog"],
    }),

    deleteBlog: builder.mutation({
      query: (slug) => ({
        url: `/blog/${slug}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Blog"],
    }),

    updateBlog: builder.mutation({
  query: ({ blogID, formData }) => ({
    url: `/blog/update-blog/${blogID}`,
    method: "PATCH",
    body: formData,
  }),
  invalidatesTags: ["Blog"],
})
  }),
});
export const {
  useGetBlogsQuery,
  useCreateBlogMutation,
  useDeleteBlogMutation,
  useUpdateBlogMutation
} = blogApi;
