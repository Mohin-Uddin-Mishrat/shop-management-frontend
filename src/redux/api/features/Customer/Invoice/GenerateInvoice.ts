import { baseApi } from "../../../baseApi";

export interface GenerateInvoicePayload {
  appointmentId: string;
  amount: number;
  status: "Pending" | "Paid";
  paymentType: "Cash" | "BankTransfer";
  issuedBy: string;
  issuedAt: string;
  dueDate: string;
}

export interface GenerateInvoiceResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    invoiceNo: string;
    userId: string;
    appointmentId: string;
    amount: number;
    status: string;
    paymentType: string;
    issuedBy: string;
    issuedAt: string;
    dueDate: string;
    createdAt: string;
    updatedAt: string;
  };
}

export const generateInvoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    generateInvoice: builder.mutation<
      GenerateInvoiceResponse,
      GenerateInvoicePayload
    >({
      query: (body) => ({
        url: "/invoices",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Invoices"],
    }),
  }),
  overrideExisting: false,
});

export const { useGenerateInvoiceMutation } = generateInvoiceApi;
