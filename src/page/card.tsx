
export const DashboardCards = () => {
    const data :any = {
    totalSalesMoney: 1735.44,
    totalSaleQuantity: 56,
    totalProfit: 588,
    totalDues: 140,
    totalPurchaseQuantity: 2300,
    totalPurchasesMoney: 59777,
  };

  return (
    <div className="flex gap-4 py-4">
      {/* Sales Card */}
      <div className="bg-gray-800 rounded-xl p-5 w-full  flex-1">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-white text-lg font-semibold">Sales</h3>
          <span className="text-gray-100 text-sm">Total</span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-white">
            <span>Total Sales</span>
            <span className="font-bold">${data.totalSalesMoney?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Quantity Sold</span>
            <span className="font-bold">{data.totalSaleQuantity || 0}</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Profit</span>
            <span className="font-bold text-green-400">${data.totalProfit?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Dues</span>
            <span className="font-bold text-yellow-400">${data.totalDues?.toFixed(2) || '0.00'}</span>
          </div>
        </div>
      </div>

      {/* Purchases Card */}
      <div className="flex-1 bg-gray-800 rounded-xl p-5 w-full ">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-white text-lg font-semibold">Purchases</h3>
          <span className="text-gray-400 text-sm">Total</span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-white">
            <span>Total Spent</span>
            <span className="font-bold">${data.totalPurchasesMoney?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Quantity Bought</span>
            <span className="font-bold">{data.totalPurchaseQuantity || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
