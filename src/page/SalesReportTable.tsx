import React, { useState, useEffect } from 'react';
import { useGetSalesReportQuery } from '../redux/api/dashboard/dashBoardApi';

// Define types


interface Filters {
  startDate: string;
  endDate: string;
  productId: string;
  customerName: string;
}

const SalesReportTable: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    startDate: '',
    endDate: '',
    productId: '',
    customerName: ''
  });
  const [page, setPage] = useState(1);

  // Initialize dates to current year if not set
  useEffect(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    setFilters(prev => ({
      ...prev,
      startDate: prev.startDate || `${currentYear}-01-01`,
      endDate: prev.endDate || `${currentYear}-12-31`
    }));
  }, []);

  // Format date for API (YYYY-MM-DD)
  const formatDateForAPI = (dateString: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  // Build query parameters
  const queryParams = {
    startDate: formatDateForAPI(filters.startDate),
    endDate: formatDateForAPI(filters.endDate),
    productId: filters.productId || undefined,
    customerName: filters.customerName || undefined,
    page: page,
    pageSize: 10
  };

  // Fetch data using RTK Query
  const { data, isLoading, error, refetch } = useGetSalesReportQuery(queryParams, {
    skip: !filters.startDate || !filters.endDate,
    refetchOnMountOrArgChange: true
  });

  // Extract data from RTK Query response
  const salesData = data?.data?.sales || [];
  const totalSalesCount = data?.data?.totalSalesCount || 0;
  const totalPages = data?.data?.totalPages || 1;
  const summary = data?.data?.salesData || { quantity: 0, profit: 0, due: 0, total: 0 };

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setPage(1); // Reset to first page when filters change
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  // Handle search/apply filters
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    refetch(); // Force refetch with new parameters
  };

  // Reset filters
  const resetFilters = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    setFilters({
      startDate: `${currentYear}-01-01`,
      endDate: `${currentYear}-12-31`,
      productId: '',
      customerName: ''
    });
    setPage(1);
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        Failed to fetch sales data. Please try again.
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Sales Report</h1>
        <p className="text-gray-400">View and analyze your sales data with advanced filtering options</p>
      </div>

      {/* Filters Section */}
      <div className="bg-gray-800 p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-4">Filter Sales Data</h2>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Product ID</label>
            <input
              type="text"
              name="productId"
              value={filters.productId}
              onChange={handleFilterChange}
              placeholder="Enter product ID"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={filters.customerName}
              onChange={handleFilterChange}
              placeholder="Search by customer name"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
          </div>
          <div className="flex items-end space-x-2">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors duration-200"
            >
              Apply Filters
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded transition-colors duration-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-1">Total Sales</h3>
          <p className="text-2xl font-bold">{totalSalesCount}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-1">Total Quantity</h3>
          <p className="text-2xl font-bold">{summary.quantity}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-1">Total Profit</h3>
          <p className="text-2xl font-bold">{formatCurrency(summary.profit)}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-1">Total Amount</h3>
          <p className="text-2xl font-bold">{formatCurrency(summary.total)}</p>
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Product ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Sale Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Profit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Due</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {salesData.map((sale: any) => (
                <tr key={sale.id || Math.random()} className="hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.id?.substring(0, 8) || 'N/A'}...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.productId?.substring(0, 8) || 'N/A'}...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatCurrency(sale.salePrice)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatCurrency(sale.total)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatCurrency(sale.profit)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatCurrency(sale.due)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatDate(sale.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, totalSalesCount)} of {totalSalesCount} entries
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className={`px-3 py-1 rounded ${page === 1 ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className={`px-3 py-1 rounded ${page === totalPages ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesReportTable;