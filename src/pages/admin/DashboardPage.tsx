import { dashboardStats, activityLogs } from '@/data/orders';
import { Badge } from '@/components/ui/Badge';
import { ArrowDown, ArrowUp, DollarSign, Package, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusColors: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  pending: 'warning',
  confirmed: 'info',
  processing: 'info',
  shipped: 'default',
  delivered: 'success',
  cancelled: 'danger',
  returned: 'danger',
};

export function DashboardPage() {
  const stats = dashboardStats;

  const statCards = [
    { label: 'Total Revenue', value: `$${stats.revenue.total.toLocaleString()}`, change: stats.revenue.change, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Orders', value: stats.orders.total.toString(), change: stats.orders.change, icon: ShoppingCart, color: 'bg-blue-50 text-blue-600' },
    { label: 'Customers', value: stats.customers.total.toString(), change: stats.customers.change, icon: Users, color: 'bg-purple-50 text-purple-600' },
    { label: 'Avg. Order Value', value: `$${stats.avgOrderValue.total.toFixed(2)}`, change: stats.avgOrderValue.change, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.change >= 0;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-lg ${stat.color}`}>
                  <Icon size={18} />
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                  {isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Revenue Overview</h2>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-brand-950 rounded-full" /> Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-brand-300 rounded-full" /> Orders</span>
            </div>
          </div>
          {/* Simple chart visualization */}
          <div className="flex items-end gap-1 h-48">
            {stats.salesChart.map((day, i) => {
              const maxRevenue = Math.max(...stats.salesChart.map(d => d.revenue));
              const height = (day.revenue / maxRevenue) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center gap-0.5" style={{ height: '100%' }}>
                    <div className="w-full mt-auto flex gap-0.5 items-end justify-center">
                      <div
                        className="bg-brand-950 rounded-t w-full max-w-[20px] transition-all duration-500"
                        style={{ height: `${height}%` }}
                        title={`$${day.revenue}`}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-400 whitespace-nowrap">{day.date.split(' ')[1]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h2>
          <div className="space-y-4">
            {stats.topProducts.slice(0, 5).map((item, i) => (
              <div key={item.product.id} className="flex items-center gap-3">
                <span className="text-xs font-medium text-gray-400 w-5">{i + 1}</span>
                <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                  <img src={item.product.images[0]?.url} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-500">{item.sold} sold</p>
                </div>
                <p className="text-sm font-semibold text-gray-900">${item.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between p-5 pb-3">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm text-brand-600 hover:text-brand-900 font-medium">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-t border-b border-gray-100">
                  <th className="text-left py-2.5 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="text-left py-2.5 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left py-2.5 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right py-2.5 px-5 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="py-3 px-5 font-medium text-gray-900">{order.orderNumber}</td>
                    <td className="py-3 px-5 text-gray-600">{order.customerName}</td>
                    <td className="py-3 px-5">
                      <Badge variant={statusColors[order.status]}>{order.status}</Badge>
                    </td>
                    <td className="py-3 px-5 text-right font-medium text-gray-900">${order.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activityLogs.map((log) => (
              <div key={log.id} className="flex gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Package size={14} className="text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{log.details}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {new Date(log.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
