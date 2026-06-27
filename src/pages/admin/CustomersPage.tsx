import { useState } from 'react';
import { customers } from '@/data/orders';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Search, Mail, ShoppingBag, DollarSign } from 'lucide-react';

const segmentColors: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  vip: 'success', returning: 'info', new: 'warning', inactive: 'default',
};

export function AdminCustomersPage() {
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<string>('all');

  const filtered = customers.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (segmentFilter !== 'all' && c.segment !== segmentFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
        <p className="text-sm text-gray-500 mt-0.5">{customers.length} total customers</p>
      </div>

      {/* Segment Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'VIP', count: customers.filter((c) => c.segment === 'vip').length, icon: '👑', color: 'bg-emerald-50' },
          { label: 'Returning', count: customers.filter((c) => c.segment === 'returning').length, icon: '🔄', color: 'bg-blue-50' },
          { label: 'New', count: customers.filter((c) => c.segment === 'new').length, icon: '✨', color: 'bg-amber-50' },
          { label: 'Inactive', count: customers.filter((c) => c.segment === 'inactive').length, icon: '💤', color: 'bg-gray-50' },
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() => setSegmentFilter(stat.label.toLowerCase())}
            className={`rounded-xl p-4 text-left transition-all border ${
              segmentFilter === stat.label.toLowerCase() ? 'border-gray-400 shadow-sm' : 'border-gray-200'
            } ${stat.color}`}
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.count}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={16} />}
            />
          </div>
          <select
            value={segmentFilter}
            onChange={(e) => setSegmentFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-700 focus:outline-none"
          >
            <option value="all">All Segments</option>
            <option value="vip">VIP</option>
            <option value="returning">Returning</option>
            <option value="new">New</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-b border-gray-100 bg-gray-50/50">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Segment</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Total Spent</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Last Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-brand-100 rounded-full flex items-center justify-center text-sm font-semibold text-brand-700">
                        {customer.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{customer.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Mail size={10} /> {customer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={segmentColors[customer.segment]}>{customer.segment}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 text-gray-600">
                      <ShoppingBag size={12} /> {customer.orderCount}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 font-medium text-gray-900">
                      <DollarSign size={12} /> {customer.totalSpent.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(customer.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {customer.lastOrderAt
                      ? new Date(customer.lastOrderAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
