import { baseApi } from "../../../baseApi";

interface DeleteDocumentResponse {
  success: boolean;
  message: string;
}

interface DeleteDocumentArg {
  documentId: string;
}

export const deleteDocApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteDocument: builder.mutation<DeleteDocumentResponse, DeleteDocumentArg>(
      {
        query: ({ documentId }) => ({
          url: `/documents/${documentId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Documents"],
      }
    ),
  }),
  overrideExisting: false,
});

export const { useDeleteDocumentMutation } = deleteDocApi;
