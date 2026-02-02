import { baseApi } from "../../../baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (params) => ({
        url: `/user?page=${params?.page || 1}&perPage=10`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),


     blockUser: builder.mutation({
      query: (userId) => ({
        url: `/user/block-user/${userId}`,
        method: "PATCH", 
      }),
      invalidatesTags: ["User"],
    }),

     unblockUser: builder.mutation({
      query: (userId) => ({
        url: `/user/unblock-user/${userId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation({
      query: (userId: string) => ({
        url: `/user/delete-user/${userId}`, 
        method: "DELETE",
      }),
      invalidatesTags: ["User"], 
    }),

    createUser: builder.mutation({
      query: (userData) => ({
        url: `/user/create-user-without-otp`,
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["User"], 
    }),

  }),
});

export const { useGetUserQuery,useBlockUserMutation,useUnblockUserMutation,useDeleteUserMutation,useCreateUserMutation } = userApi;