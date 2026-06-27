import { useState } from 'react';
import { coupons } from '@/data/orders';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plus, Tag, Calendar, Percent, DollarSign } from 'lucide-react';

export function AdminMarketingPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Marketing</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage coupons, promotions, and campaigns</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowCreateModal(true)}>
          <Plus size={14} /> Create Coupon
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600"><Tag size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{coupons.length}</p>
              <p className="text-sm text-gray-500">Active Coupons</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600"><DollarSign size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">${(2450).toLocaleString()}</p>
              <p className="text-sm text-gray-500">Revenue from Coupons</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600"><Percent size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{coupons.reduce((s, c) => s + c.usedCount, 0)}</p>
              <p className="text-sm text-gray-500">Total Uses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Coupons</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Usage</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Validity</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <span className="bg-gray-100 text-gray-900 font-mono text-xs font-semibold px-2.5 py-1 rounded-md">{coupon.code}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{coupon.description}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">{coupon.type}</Badge>
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {coupon.type === 'percentage' ? `${coupon.value}%` : `$${coupon.value}`}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-1.5 max-w-[100px]">
                        <div
                          className="bg-brand-950 h-1.5 rounded-full"
                          style={{ width: `${(coupon.usedCount / coupon.maxUses) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{coupon.usedCount}/{coupon.maxUses}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={10} />
                      {new Date(coupon.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(coupon.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={coupon.active ? 'success' : 'default'}>{coupon.active ? 'Active' : 'Expired'}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Coupon Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowCreateModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Create Coupon</h2>
            <div className="space-y-4">
              <Input label="Coupon Code" placeholder="e.g., SUMMER25" />
              <Input label="Description" placeholder="Describe this coupon" />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Type</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white">
                    <option>Percentage</option>
                    <option>Fixed Amount</option>
                  </select>
                </div>
                <Input label="Value" placeholder="10" type="number" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Start Date" type="date" />
                <Input label="End Date" type="date" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Min. Order Amount" placeholder="0" type="number" />
                <Input label="Max Uses" placeholder="100" type="number" />
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" className="flex-1" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={() => setShowCreateModal(false)}>Create</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
