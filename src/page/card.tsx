// components/card.tsx
import React from 'react';

interface DashboardCardsProps {
  totalSalesMoney?: number;
  totalSaleQuantity?: number;
  totalPurchaseQuantity?: number;
  totalProfit?: number;
  totalDues?: number;
  totalPurchasesMoney?: number;
}

export const DashboardCards: React.FC<DashboardCardsProps> = ({
  totalSalesMoney = 0,
  totalSaleQuantity = 0,
  totalPurchaseQuantity = 0,
  totalProfit = 0,
  totalDues = 0,
  totalPurchasesMoney = 0,
}) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const cards = [
    {
      title: "Total Sales",
      value: formatCurrency(totalSalesMoney),
      icon: "💰",
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Total Purchases",
      value: formatCurrency(totalPurchasesMoney),
      icon: "🛒",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Total Profit",
      value: formatCurrency(totalProfit),
      icon: "📈",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Total Dues",
      value: formatCurrency(totalDues),
      icon: "💳",
      color: "from-red-500 to-orange-600"
    },
    {
      title: "Sales Qty",
      value: totalSaleQuantity.toLocaleString(),
      icon: "📦",
      color: "from-yellow-500 to-amber-600"
    },
    {
      title: "Purchase Qty",
      value: totalPurchaseQuantity.toLocaleString(),
      icon: "📥",
      color: "from-cyan-500 to-teal-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-gradient-to-br p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          style={{
            background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
            backgroundImage: `linear-gradient(135deg, ${card.color.split(' ')[0]}, ${card.color.split(' ')[1]})`
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/90">{card.title}</p>
              <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
            </div>
            <div className="text-4xl">{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
};