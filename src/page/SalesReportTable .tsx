import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Define types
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

interface PaginationData {
  page: number;
  totalPages: number;
  totalSalesCount: number;
}

interface SalesResponseData {
  sales: Sale[];
  totalSalesCount: number;
  page: number;
  totalPages: number;
  salesData: {
    _sum: SalesSummary;
  };
}

interface SalesApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: SalesResponseData;
}

interface Filters {
  startDate: string;
  endDate: string;
  productId: string;
  customerName: string;
}

const SalesReportTable: React.FC = () => {
  const [salesData, setSalesData] = useState<Sale[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    totalPages: 1,
    totalSalesCount: 0
  });
  const [filters, setFilters] = useState<Filters>({
    startDate: '',
    endDate: '',
    productId: '',
    customerName: ''
  });
  const [summary, setSummary] = useState<SalesSummary>({
    quantity: 0,
    profit: 0,
    due: 0,
    total: 0
  });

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

  // Fetch sales data
  const fetchSalesData = async () => {
    setLoading(true);
    try {
      const params = {
        startDate: filters.startDate,
        endDate: filters.endDate,
        productId: filters.productId || undefined,
        customerName: filters.customerName || undefined,
        page: pagination.page,
        pageSize: 10 // Fixed page size per your API design
      };

      // Replace with your actual API endpoint
      const response = await axios.get<SalesApiResponse>('http://localhost:5000/product/getSalesWithPagination', { params });
      
      if (response.data.success) {
        setSalesData(response.data.data.sales);
        setPagination({
          page: response.data.data.page,
          totalPages: response.data.data.totalPages,
          totalSalesCount: response.data.data.totalSalesCount
        });
        setSummary(response.data.data.salesData._sum);
      }
    } catch (err) {
      setError('Failed to fetch sales data');
      console.error('Error fetching sales data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  // Handle search/apply filters
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchSalesData();
  };

  // Reset filters
  const resetFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      productId: '',
      customerName: ''
    });
    setPagination(prev => ({ ...prev, page: 1 }));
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

  // Load data on component mount and when pagination changes
  useEffect(() => {
    fetchSalesData();
  }, [pagination.page]);

  // Re-fetch when filters change (without resetting page unless needed)
  useEffect(() => {
    if (filters.startDate && filters.endDate) {
      fetchSalesData();
    }
  }, [filters]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {error}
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
          <p className="text-2xl font-bold">{pagination.totalSalesCount}</p>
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
              {salesData.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.id.substring(0, 8)}...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{sale.productId.substring(0, 8)}...</td>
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
      {pagination.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Showing {(pagination.page - 1) * 10 + 1} to {Math.min(pagination.page * 10, pagination.totalSalesCount)} of {pagination.totalSalesCount} entries
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className={`px-3 py-1 rounded ${pagination.page === 1 ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              Previous
            </button>
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={`px-3 py-1 rounded ${pagination.page === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className={`px-3 py-1 rounded ${pagination.page === pagination.totalPages ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600'}`}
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