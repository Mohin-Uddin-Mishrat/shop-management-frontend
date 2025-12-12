import DueReportTable from './page/DueReportTable'
import PurchaseReportTable from './page/PurchaseReportTable'
import SalesPurchaseChart from './page/SalesPurchaseChart'
import SalesReportTable from './page/SalesReportTable '

function App() {

  return (
    <div className="bg-gray-900 p-4 min-h-screen">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* Column 1 */}
    <div className="flex flex-col gap-6">
      <SalesPurchaseChart />
      <SalesReportTable />
    </div>

    {/* Column 2 */}
    <div className="flex flex-col gap-6">
      <PurchaseReportTable />
      <DueReportTable />
    </div>
  </div>
</div>
  )
}

export default App
