import { baseApi } from "../baseApi";


interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
}

interface ReportData {
  dates: string[];
  salesData: number[];
  purchasesData: number[];
  totalSalesMoney: number;
  totalSaleQuantity: number;
  totalPurchaseQuantity: number;
  totalProfit: number;
  totalDues: number;
  totalPurchasesMoney: number;
  result: [
    {
      _sum: {
        total: number;
        profit: number;
        due: number;
        quantity: number;
      }
    },
    {
      _sum: {
        total: number;
        quantity: number;
      }
    }
  ];
}
interface Purchase {
  id: string;
  supplierName: string;
  productId: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
}
interface PurchasesResponseData {
  purchases: Purchase[];
  totalPurchasesCount: number;
  page: number;
  totalPages: number;
  purchasesData: PurchasesSummary;
}
interface PurchasesSummary {
  quantity: number;
  total: number;
}

interface Sale {
  id: string;
  productId: string;
  customerName: string;
  quantity: number;
  salePrice: number;
  total: number;
  date: string;
  profit: number;
  due: number;
  purchasePrice: number;
}

interface SalesSummary {
  quantity: number;
  profit: number;
  due: number;
  total: number;
}

interface SalesResponseData {
  sales: Sale[];
  totalSalesCount: number;
  page: number;
  totalPages: number;
  salesData: SalesSummary;
}

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDueReport: builder.query({
      query: ({ serviceName, date, page = 1, pageSize = 10 }) => ({
        url: "/products/getDueWithPagination",
        method: "GET",
        params: {
          serviceName,
          date,
          page,
          pageSize
        },
      }),
    }),

     getSalesPurchaseReport: builder.query<ApiResponse<ReportData>, { startDate: string; endDate: string; productId?: string }>({
      query: ({ startDate, endDate, productId }) => ({
        url: "/products/generate-report",
        method: "GET",
        params: {
          startDate,
          endDate,
          productId
        },
      }),
    }),

      // New endpoint for purchase report
    getPurchaseReport: builder.query<ApiResponse<PurchasesResponseData>, { 
      startDate: string; 
      endDate: string; 
      productId?: string; 
      supplierName?: string; 
      page?: number; 
      pageSize?: number 
    }>({
      query: ({ startDate, endDate, productId, supplierName, page = 1, pageSize = 10 }) => ({
        url: "/products/getPurchasesWithPagination",
        method: "GET",
        params: {
          startDate,
          endDate,
          productId,
          supplierName,
          page,
          pageSize
        },
      }),
    }),


    // Sales Report endpoint
    getSalesReport: builder.query<ApiResponse<SalesResponseData>, { 
      startDate: string; 
      endDate: string; 
      productId?: string; 
      customerName?: string; 
      page?: number; 
      pageSize?: number 
    }>({
      query: ({ startDate, endDate, productId, customerName, page = 1, pageSize = 10 }) => ({
        url: "/products/getSalesWithPagination",
        method: "GET",
        params: {
          startDate,
          endDate,
          productId,
          customerName,
          page,
          pageSize
        },
      }),
    }),
    // createAppointment: builder.mutation({
    //   query: (appointmentData) => ({
    //     url: "/appointments",
    //     method: "POST",
    //     body: appointmentData,
    //   }),
    //   invalidatesTags: ["Appointments"],
    // }),

    // getAppointments: builder.query({
    //   query: ({
    //     page = 1,
    //     limit = 10,
    //     status,
    //     serviceName,
    //     fromDate,
    //     toDate,
    //   }) => {
    //     const params = new URLSearchParams();

    //     params.append("page", String(page));
    //     params.append("limit", String(limit));

    //     if (status) params.append("status", status);
    //     if (serviceName) params.append("serviceName", serviceName);
    //     if (fromDate) params.append("fromDate", fromDate);
    //     if (toDate) params.append("toDate", toDate);

    //     return {
    //       url: "/appointments",
    //       method: "GET",
    //       params,
    //     };
    //   },
    //   providesTags: ["Appointments"],
    // }),

    // updateAppointmentStatus: builder.mutation({
    //   query: ({ appointmentId, action }) => ({
    //     url: `/appointments/${appointmentId}`,
    //     method: "PATCH",
    //     body: {
    //       action,
    //     },
    //   }),
    //   invalidatesTags: ["Appointments"],
    // }),
  }),
});

export const {
  useGetDueReportQuery,
  useGetSalesPurchaseReportQuery,
  useGetPurchaseReportQuery,
  useGetSalesReportQuery,
} = dashboardApi;
