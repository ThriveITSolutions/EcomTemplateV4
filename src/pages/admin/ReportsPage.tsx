import { dashboardStats } from '@/data/orders';
import { products } from '@/data/products';
import { BarChart3, DollarSign, Package, TrendingUp, Users } from 'lucide-react';

export function AdminReportsPage() {
  const stats = dashboardStats;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-0.5">Analytics and insights for your store</p>
        </div>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700">
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
        </select>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 size={18} className="text-gray-500" /> Revenue Breakdown
        </h2>
        <div className="flex items-end gap-2 h-64">
          {stats.salesChart.map((day, i) => {
            const maxRevenue = Math.max(...stats.salesChart.map((d) => d.revenue));
            const heightPct = (day.revenue / maxRevenue) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[10px] text-gray-500 font-medium">${(day.revenue / 1000).toFixed(1)}k</span>
                <div className="w-full max-w-[32px] flex items-end justify-center" style={{ height: '100%' }}>
                  <div
                    className="w-full bg-gradient-to-t from-brand-950 to-brand-700 rounded-t transition-all duration-500 hover:from-brand-800 hover:to-brand-600 cursor-pointer"
                    style={{ height: `${heightPct}%` }}
                    title={`${day.date}: $${day.revenue} (${day.orders} orders)`}
                  />
                </div>
                <span className="text-[10px] text-gray-400">{day.date.split(' ')[1]}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Package size={18} className="text-gray-500" /> Product Performance
          </h2>
          <div className="space-y-4">
            {stats.topProducts.map((item, i) => {
              const maxRevenue = Math.max(...stats.topProducts.map((t) => t.revenue));
              return (
                <div key={item.product.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-gray-400 w-4">{i + 1}.</span>
                      <span className="font-medium text-gray-900">{item.product.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">${item.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-brand-600 h-2 rounded-full transition-all"
                        style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-16 text-right">{item.sold} sold</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-gray-500" /> Category Overview
          </h2>
          <div className="space-y-4">
            {['Tops', 'Outerwear', 'Bottoms', 'Dresses', 'Accessories', 'Activewear'].map((cat, i) => {
              const count = products.filter((p) => p.categoryName === cat).length;
              const totalProducts = products.length;
              const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500'];
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-900">{cat}</span>
                    <span className="text-gray-500">{count} products</span>
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${colors[i]}`}
                      style={{ width: `${(count / totalProducts) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sales Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign size={18} className="text-gray-500" /> Sales Summary
          </h2>
          <div className="space-y-3">
            {[
              { label: 'Gross Revenue', value: '$24,680', change: '+12.5%' },
              { label: 'Net Revenue', value: '$22,890', change: '+10.2%' },
              { label: 'Refunds', value: '$340', change: '-5.1%' },
              { label: 'Average Order Value', value: '$158.20', change: '+3.8%' },
              { label: 'Conversion Rate', value: '3.2%', change: '+0.4%' },
              { label: 'Cart Abandonment', value: '68%', change: '-2.1%' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-600">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                  <span className={`text-xs font-medium ${item.change.startsWith('+') ? 'text-emerald-600' : item.change.startsWith('-') ? 'text-red-600' : 'text-gray-500'}`}>
                    {item.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Insights */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={18} className="text-gray-500" /> Customer Insights
          </h2>
          <div className="space-y-3">
            {[
              { label: 'New Customers', value: '23', change: '+15%' },
              { label: 'Returning Customers', value: '66', change: '+8%' },
              { label: 'VIP Customers', value: '12', change: '+3' },
              { label: 'Customer Lifetime Value', value: '$342', change: '+12%' },
              { label: 'Repeat Purchase Rate', value: '38%', change: '+4%' },
              { label: 'Churn Rate', value: '8%', change: '-1.2%' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-600">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                  <span className={`text-xs font-medium ${item.change.startsWith('+') ? 'text-emerald-600' : item.change.startsWith('-') ? 'text-red-600' : 'text-gray-500'}`}>
                    {item.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
