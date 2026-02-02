import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "./page/dashboard/DashboardLayout";
import SalesPurchaseChart from "./page/SalesPurchaseChart";
import PurchaseReportTable from "./page/PurchaseReportTable";
import SalesReportTable from "./page/SalesReportTable";
import DueReportTable from "./page/DueReportTable";
import Dashboard from "./page/Dashboard";

function App() {
  return (
    // <div className="bg-gray-900 p-4 min-h-screen">
    //   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //     {/* Column 1 */}
    //     <div className="flex flex-col gap-6">
    //       <SalesPurchaseChart />
    //       <SalesReportTable />
    //     </div>

    //     {/* Column 2 */}
    //     <div className="flex flex-col gap-6">
    //       <PurchaseReportTable />
    //       <DueReportTable />
    //     </div>
    //   </div>
    // </div>

     <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<SalesPurchaseChart />} />
          <Route path="reports/purchase" element={<PurchaseReportTable />} />
          <Route path="reports/sales" element={<SalesReportTable />} />
          <Route path="reports/due" element={<DueReportTable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
