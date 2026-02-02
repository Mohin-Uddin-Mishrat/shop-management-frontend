import { baseApi } from "../api/baseApi";

export interface IUser {
  id: string;
  email: string;
  role?: "ADMIN" | "CUSTOMER";
  is_verified?: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface IRegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  street: string;
  city: string;
  zip: string;
  country: string;
  phoneNumber: string;
  vatUid?: string;
  companyRegistrationNumber?: string;
  password: string;
  subject?: string;
}

export interface ILoginResponse {
  token: string;
  user: IUser;
}

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation<ApiResponse<IUser>, FormData>({
      query: (formData) => ({
        url: "/user",
        method: "POST",
        body: formData,
      }),
    }),

    verifyRegisterOtp: builder.mutation({
      query: (body) => ({
        url: "/user/verify-register-otp",
        method: "POST",
        body,
      }),
    }),

    login: builder.mutation({
      query: (body) => ({
        url: "/user/login",
        method: "POST",
        body,
      }),
    }),


    verifyLoginOtp: builder.mutation({
      query: (body) => ({
        url: "/user/verify-login-otp",
        method: "POST",
        body,
      }),
    }),


    resendLoginOtp: builder.mutation({
      query: (body) => ({
        url: "/user/resend-login-otp",
        method: "POST",
        body,
      }),
    }),

    forgotPassword: builder.mutation({
      query: (body) => ({
        url: "/user/forgotten-password",
        method: "POST",
        body,
      }),
    }),

     verifyForgottenPasswordOtp: builder.mutation({
      query: (body) => ({
        url: "/user/verify-forgotten-password-otp",
        method: "POST",
        body,
      }),
    }),

     getCurrentUser: builder.query({
      query: () => ({
        url: "/user/me",
        method: "GET",
      }),
      
    }),

  }),
});

export const { useSignupMutation, useVerifyRegisterOtpMutation, useLoginMutation,useVerifyLoginOtpMutation,useResendLoginOtpMutation,useForgotPasswordMutation,useVerifyForgottenPasswordOtpMutation,useGetCurrentUserQuery } = authApi;
export default authApi;
