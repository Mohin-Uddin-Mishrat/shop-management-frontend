import { baseApi } from "../../../baseApi";

interface DeleteInvoiceResponse {
  success: boolean;
  message: string;
}

export const invoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteInvoice: builder.mutation<DeleteInvoiceResponse, string>({
      query: (invoiceId) => ({
        url: `/invoices/${invoiceId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Invoices"], 
    }),
  }),
  overrideExisting: false,
});

export const { useDeleteInvoiceMutation } = invoiceApi;
