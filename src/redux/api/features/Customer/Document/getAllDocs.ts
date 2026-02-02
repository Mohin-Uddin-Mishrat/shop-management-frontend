import { baseApi } from "../../../baseApi";

export interface Invoice {
  id: string;
  invoiceNo?: string;
  status?: string;
  amount?: number;
  createdAt?: string;
  updatedAt?: string;
  page?: number;
  limit?: number;
  search?: string;
  fromDate?: string;
  toDate?: string;
}

// Define response type
export interface Document {
  id: string;
  name: string;
  type: string;
  status: string;
  format: string;
  size: number;
  fileUrls: string[];
  tags: string[];
  description: string;
  createdAt: string;
  updatedAt: string;
  appointment: {
    appointmentNo: string;
    serviceName: string;
    id: string;
  };
  invoice: Invoice | null;
}

interface GetAllDocsResponse {
  success: boolean;
  message: string;
  data: {
    data: Document[];
    meta: {
      currentPage: number;
      perPage: number;
      totalItems: number;
      totalPages: number;
      pageItemCount: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
  };
}

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllDocuments: builder.query<GetAllDocsResponse, void>({
      query: () => ({
        url: "/documents",
        method: "GET",
      }),
      providesTags: ["Documents"],
    }),
  }),
});

export const { useGetAllDocumentsQuery } = documentApi;
