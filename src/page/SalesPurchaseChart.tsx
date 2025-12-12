import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
} from "recharts";
import axios from 'axios';
import { DashboardCards } from "./card";

// Define types
interface ApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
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
  };
}

interface ChartDataPoint {
  date: string;
  sales: number;
  purchases: number;
}

interface Filters {
  startDate: string;
  endDate: string;
  productId: string;
}

export default function SalesPurchaseChart() {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({
    startDate: '',
    endDate: '',
    productId: ''
  });

  // Initialize dates to current month if not set
  useEffect(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
    
    setFilters(prev => ({
      ...prev,
      startDate: prev.startDate || `${currentYear}-${currentMonth}-01`,
      endDate: prev.endDate || `${currentYear}-${currentMonth}-31`
    }));
  }, []);

  // Fetch chart data
  const fetchChartData = async () => {
    setLoading(true);
    try {
      const params = {
        startDate: filters.startDate,
        endDate: filters.endDate,
        productId: filters.productId || undefined
      };

      // Replace with your actual API endpoint
      const response = await axios.get<ApiResponse>('http://localhost:5000/product/generate-report', { params });
      
      if (response.data.success) {
        const { dates, salesData, purchasesData } = response.data.data;

        // Transform data for Recharts
        const formattedData = dates.map((date: string, index: number) => ({
          date: new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          sales: salesData[index],
          purchases: purchasesData[index],
        }));

        setChartData(formattedData);
      }
    } catch (err) {
      setError('Failed to fetch chart data');
      console.error('Error fetching chart data:', err);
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

  // Apply filters
  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchChartData();
  };

  // Reset filters
  const resetFilters = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
    
    setFilters({
      startDate: `${currentYear}-${currentMonth}-01`,
      endDate: `${currentYear}-${currentMonth}-31`,
      productId: ''
    });
    fetchChartData();
  };

  // Load data on mount and when filters change
  useEffect(() => {
    fetchChartData();
  }, []);

  // Custom tooltip to deduplicate entries
  const CustomTooltip = ({ active, label, payload }: any) => {
    if (!active || !payload || !payload.length) return null;
    const seen = new Set<string>();
    const unique: any[] = [];
    for (const p of payload) {
      if (!p || !p.dataKey) continue;
      if (!seen.has(p.dataKey)) {
        seen.add(p.dataKey);
        unique.push(p);
      }
    }

    return (
      <div
        style={{
          background: "#ffffff",
          borderRadius: 8,
          padding: 10,
          border: "1px solid #e5e7eb",
          color: "#111827",
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: "#6b7280",
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          {label}
        </div>
        {unique.map((u: any) => (
          <div
            key={u.dataKey}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              fontSize: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  background: u.color || "#000",
                  borderRadius: 6,
                  display: "inline-block",
                }}
              />
              <span style={{ color: "#111827" }}>{u.name || u.dataKey}</span>
            </div>
            <div style={{ color: "#111827", fontWeight: 700 }}>
              {typeof u.value === "number" ? u.value.toLocaleString() : u.value}
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="w-full p-8 flex justify-center items-center h-64">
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
    <div className="w-full p-8 flex-1">
      <div className="w-full rounded-xl shadow-lg p-6 bg-[#2c2f36] border border-[#3a3f47]">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-100 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            Sales & Purchase Report
          </h2>

          {/* Filter Form */}
          <form onSubmit={applyFilters} className="flex items-end gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                className="px-2 py-1 bg-[#1e2127] border border-[#3a3f47] text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">End Date</label>
              <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                className="px-2 py-1 bg-[#1e2127] border border-[#3a3f47] text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Product ID</label>
              <input
                type="text"
                name="productId"
                value={filters.productId}
                onChange={handleFilterChange}
                placeholder="Filter by product"
                className="px-2 py-1 bg-[#1e2127] border border-[#3a3f47] text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm transition-colors"
            >
              Reset
            </button>
          </form>
        </div>

        {/* Chart Container */}
        <div
          className="rounded-lg p-4 w-full overflow-hidden"
          style={{
            height: "66vh",
            background: "linear-gradient(135deg, #2c2f36 0%, #1e2127 100%)",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
              style={{ borderRadius: 12, overflow: "hidden" }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#3a3f47" />
              <XAxis
                dataKey="date"
                stroke="#ffffff"
                style={{ fontSize: "12px", fill: "#ffffff" }}
                tick={{ fill: "#fff" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#ffffff"
                style={{ fontSize: "12px", fill: "#ffffff" }}
                tick={{ fill: "#fff" }}
                tickLine={false}
                axisLine={false}
                label={{
                  value: "Count",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#bbb",
                  fontSize: 12,
                }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#3a3f47" }} />
              <Legend
                wrapperStyle={{
                  paddingTop: "20px",
                  color: "#ffffff",
                  fontSize: "14px",
                }}
                iconType="circle"
                iconSize={8}
              />

              {/* Sales Line with Gradient Area */}
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10b981"
                strokeWidth={2}
                name="Sales"
                dot={{ fill: "#10b981", r: 4 }}
                activeDot={{ r: 6 }}
              >
                <Area
                  dataKey="sales"
                  fill="url(#salesGradient)"
                  fillOpacity={0.2}
                />
              </Line>

              {/* Purchases Line with Gradient Area */}
              <Line
                type="monotone"
                dataKey="purchases"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Purchases"
                dot={{ fill: "#3b82f6", r: 4 }}
                activeDot={{ r: 6 }}
              >
                <Area
                  dataKey="purchases"
                  fill="url(#purchasesGradient)"
                  fillOpacity={0.2}
                />
              </Line>

              {/* Define Gradients */}
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="purchasesGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Totals Section */}
        <DashboardCards />
      </div>
    </div>
  );
}