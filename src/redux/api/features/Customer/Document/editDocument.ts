import { baseApi } from "../../../baseApi";
import type { Document } from "./getAllDocs";

// Payload type for updating a document
export interface EditDocumentPayload {
  name?: string;
  type?: string;
  status?: string;
  tags?: string[];
  description?: string;
  invoiceId?: string | null;
  appointmentId?: string;
}

// Response type
interface EditDocumentResponse {
  success: boolean;
  message: string;
  data: Document;
}

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    editDocument: builder.mutation<
      EditDocumentResponse,
      { id: string; payload: EditDocumentPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/documents/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Documents"],
    }),
  }),
});

export const { useEditDocumentMutation } = documentApi;
