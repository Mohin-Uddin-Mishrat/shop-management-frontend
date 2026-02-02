import { baseApi } from "../../../baseApi";

export interface AddDocumentResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    userId: string;
    appointmentId: string;
    invoiceId?: string | null;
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
  };
}

interface AddDocumentPayload {
  name: string;
  type: string;
  tags: string[];
  description: string;
  appointmentId: string;
  invoiceId?: string | null;
  files: File; // single file
}

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addDocument: builder.mutation<AddDocumentResponse, AddDocumentPayload>({
      query: ({
        name,
        type,
        tags,
        description,
        appointmentId,
        invoiceId,
        files,
      }) => {
        const formData = new FormData();

        // JSON payload
        formData.append(
          "data",
          JSON.stringify({
            name,
            type,
            tags,
            description,
            appointmentId,
            invoiceId,
          })
        );

        // File upload
        if (files) {
          formData.append("files", files); // matches backend expectation
        }

        return {
          url: "/documents",
          method: "POST",
          body: formData,
        };
      },
    }),
  }),
});

export const { useAddDocumentMutation } = documentApi;
