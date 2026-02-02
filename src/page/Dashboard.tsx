import React from 'react';
import {
  FiShoppingBag,
  FiTrendingUp,
  FiShoppingCart,
  FiBox,
  FiRotateCcw,
  FiCreditCard,
  FiPackage,
  FiUsers,
  FiBriefcase,
  FiImage,
  FiUser
} from 'react-icons/fi';

const Dashboard = ({
  stats = {
    sales: 1,
    salesAmount: 3410,
    purchase: 1,
    purchaseAmount: 16200,
    salesReturn: 0,
    expense: 0,
  },
  products = [
    { id: 1, name: 'satej Shingara', stock: 124, totalSales: 5023 },
    { id: 2, name: 'Special Dodi Cup', stock: 129, totalSales: 4207 },
    { id: 3, name: 'satej small patis', stock: 54, totalSales: 2457 },
    { id: 4, name: 'Special Payesh cup', stock: 66, totalSales: 1711 },
    { id: 1, name: 'satej Shingara', stock: 124, totalSales: 5023 },
    { id: 2, name: 'Special Dodi Cup', stock: 129, totalSales: 4207 },
    { id: 3, name: 'satej small patis', stock: 54, totalSales: 2457 },
    { id: 4, name: 'Special Payesh cup', stock: 66, totalSales: 1711 },
  ],
  summary = {
    totalProducts: 4466,
    totalCustomers: 5272,
    totalSuppliers: 392,
  },
}) => {
  // Tab state (for future API filtering)
  const [activeTab, setActiveTab] = React.useState('Today');

  const tabs = ['Today', 'Last 7 Days', 'This Month', 'This Year'];

  return (
    <div className="p-6 bg-slate-950 min-h-screen">
      {/* Header Tabs */}
      <div className="flex justify-end mb-8">
        <div className="inline-flex bg-gray-800 rounded-lg p-1 shadow-lg">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === tab
                  ? 'bg-amber-500 text-gray-900 shadow-md'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 mb-8">
        {[
          { icon: <FiShoppingBag className="text-amber-400 text-2xl" />, label: 'SALES', value: stats.sales },
          { icon: <FiTrendingUp className="text-amber-400 text-2xl" />, label: 'SALES AMOUNT', value: stats.salesAmount },
          { icon: <FiShoppingCart className="text-amber-400 text-2xl" />, label: 'PURCHASE', value: stats.purchase },
          { icon: <FiBox className="text-amber-400 text-2xl" />, label: 'PURCHASE AMOUNT', value: stats.purchaseAmount },
          { icon: <FiRotateCcw className="text-amber-400 text-2xl" />, label: 'SALES RETURN', value: stats.salesReturn },
          { icon: <FiCreditCard className="text-amber-400 text-2xl" />, label: 'EXPENSE', value: stats.expense },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-gray-900 rounded-xl p-5 shadow-lg border border-gray-800 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl"
          >
            <div className="flex items-center space-x-3">
              {item.icon}
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{item.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Most Selling Products */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-100 mb-4">Most Selling Products</h2>
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800">
            <table className="w-full">
              <thead className="bg-gray-800/50">
                <tr>
                  <th className="py-3 px-4 text-left text-gray-400 text-sm uppercase tracking-wider">Image</th>
                  <th className="py-3 px-4 text-left text-gray-400 text-sm uppercase tracking-wider">Products</th>
                  <th className="py-3 px-4 text-left text-gray-400 text-sm uppercase tracking-wider">Stock</th>
                  <th className="py-3 px-4 text-left text-gray-400 text-sm uppercase tracking-wider">Total Sales</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, idx) => (
                  <tr
                    key={product.id}
                    className={`border-t border-gray-800 hover:bg-gray-800/50 transition-colors ${idx === 0 ? 'bg-gray-900' : ''}`}
                  >
                    <td className="py-4 px-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                        {idx % 2 === 0 ? (
                          <FiImage className="text-amber-400 text-xl" />
                        ) : (
                          <FiUser className="text-amber-400 text-xl" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-medium text-white">{product.name}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 rounded-full text-xs font-medium">
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-white">{product.totalSales}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Summary Cards */}
        <div>
          <div className="bg-gray-900 rounded-xl p-5 shadow-lg border border-gray-800">
            <div className="space-y-5">
              {[
                { icon: <FiPackage className="text-amber-400 text-xl" />, label: 'Total Products', value: summary.totalProducts },
                { icon: <FiUsers className="text-amber-400 text-xl" />, label: 'Total Customers', value: summary.totalCustomers },
                { icon: <FiBriefcase className="text-amber-400 text-xl" />, label: 'Total Suppliers', value: summary.totalSuppliers },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span className="text-gray-300 text-sm">{item.label}</span>
                  </div>
                  <span className="font-bold text-white">{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>📊 Dashboard | Designed for seamless RTK Query integration</p>
      </div>
    </div>
  );
};

export default Dashboard;