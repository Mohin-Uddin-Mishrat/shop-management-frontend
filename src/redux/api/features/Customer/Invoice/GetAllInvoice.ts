import { baseApi } from "../../../baseApi";

export interface InvoiceUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
}

export interface InvoiceAppointment {
  id: string;
  appointmentNo: string;
  serviceName: string;
  scheduledAt: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  userId: string;
  appointmentId: string;
  amount: number;
  status: "Paid" | "Pending" | "Cancelled";
  paymentType: "Cash" | "BankTransfer" | "Card";
  issuedBy: string;
  issuedAt: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  user: InvoiceUser;
  appointment: InvoiceAppointment;
}

export interface PaginationMeta {
  currentPage: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  pageItemCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetAllInvoiceResponse {
  success: boolean;
  message: string;
  data: {
    data: Invoice[];
    meta: PaginationMeta;
  };
}

export const invoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllInvoices: builder.query<GetAllInvoiceResponse, void>({
      query: () => ({
        url: "/invoices",
        method: "GET",
      }),
      providesTags: ["Invoices"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetAllInvoicesQuery } = invoiceApi;
