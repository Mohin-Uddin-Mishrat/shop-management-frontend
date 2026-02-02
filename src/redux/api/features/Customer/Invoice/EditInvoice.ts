import { baseApi } from "../../../baseApi";
import type { Invoice } from "./GetAllInvoice";

interface EditInvoicePayload {
  invoiceId: string;
  invoiceNo: string;
  amount: number;
  status: "Pending" | "Paid" | "Overdue";
  paymentType: "Cash" | "BankTransfer";
  issuedAt: string;
  dueDate: string;
}

interface EditInvoiceResponse {
  success: boolean;
  message: string;
  data: Invoice;
}

export const invoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    editInvoice: builder.mutation<EditInvoiceResponse, EditInvoicePayload>({
      query: ({ invoiceId, ...body }) => ({
        url: `/invoices/${invoiceId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Invoices"], // Invalidate cache to refetch
    }),
  }),
  overrideExisting: false,
});

export const { useEditInvoiceMutation } = invoiceApi;
