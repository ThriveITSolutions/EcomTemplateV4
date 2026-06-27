import { useState } from 'react';
import { orders } from '@/data/orders';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, Download, X, Package, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import type { Order } from '@/types';

const statusColors: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  pending: 'warning', confirmed: 'info', processing: 'info', shipped: 'default', delivered: 'success', cancelled: 'danger', returned: 'danger',
};

const paymentColors: Record<string, 'success' | 'warning' | 'danger'> = {
  paid: 'success', pending: 'warning', failed: 'danger', refunded: 'danger',
};

export function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter((o) => {
    if (search && !o.orderNumber.toLowerCase().includes(search.toLowerCase()) && !o.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500 mt-0.5">{orders.length} total orders</p>
        </div>
        <Button variant="outline" size="sm">
          <Download size={14} /> Export Orders
        </Button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Pending', count: orders.filter((o) => o.status === 'pending').length, color: 'text-amber-600 bg-amber-50' },
          { label: 'Processing', count: orders.filter((o) => o.status === 'processing' || o.status === 'confirmed').length, color: 'text-blue-600 bg-blue-50' },
          { label: 'Shipped', count: orders.filter((o) => o.status === 'shipped').length, color: 'text-gray-600 bg-gray-100' },
          { label: 'Delivered', count: orders.filter((o) => o.status === 'delivered').length, color: 'text-emerald-600 bg-emerald-50' },
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() => setStatusFilter(stat.label.toLowerCase())}
            className={`rounded-xl p-4 text-left transition-all border ${
              statusFilter === stat.label.toLowerCase() ? 'border-gray-400 shadow-sm' : 'border-transparent'
            } ${stat.color}`}
          >
            <p className="text-2xl font-bold">{stat.count}</p>
            <p className="text-sm font-medium opacity-80">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by order number or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={16} />}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-700 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-b border-gray-100 bg-gray-50/50">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="py-3 px-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedOrder(order)}>
                  <td className="py-3 px-4 font-medium text-gray-900">{order.orderNumber}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-gray-500">{order.customerEmail}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={statusColors[order.status]}>{order.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={paymentColors[order.paymentStatus] || 'default'}>{order.paymentStatus}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">${order.total.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <ChevronRight size={14} className="text-gray-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedOrder(null)} />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white shadow-xl overflow-y-auto animate-slide-in">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-semibold text-gray-900">{selectedOrder.orderNumber}</h2>
              <button onClick={() => setSelectedOrder(null)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Status */}
              <div className="flex items-center gap-3">
                <Badge variant={statusColors[selectedOrder.status]} size="md">{selectedOrder.status}</Badge>
                <Badge variant={paymentColors[selectedOrder.paymentStatus] || 'default'} size="md">{selectedOrder.paymentStatus}</Badge>
                <span className="text-sm text-gray-500 ml-auto">
                  {new Date(selectedOrder.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>

              {/* Items */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Package size={16} /> Items
                </h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                      <div className="w-14 h-14 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                        <p className="text-xs text-gray-500">{item.color} / {item.size} · SKU: {item.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">${item.total.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">×{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="text-gray-900">${selectedOrder.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className="text-gray-900">{selectedOrder.shippingCost > 0 ? `$${selectedOrder.shippingCost.toFixed(2)}` : 'Free'}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax</span><span className="text-gray-900">${selectedOrder.tax.toFixed(2)}</span></div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between"><span className="text-gray-600">Discount</span><span className="text-emerald-600">-${selectedOrder.discount.toFixed(2)}</span></div>
                )}
                <div className="flex justify-between pt-2 border-t border-gray-200 font-semibold">
                  <span className="text-gray-900">Total</span><span className="text-gray-900">${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin size={16} /> Shipping Address
                </h3>
                <div className="text-sm text-gray-600 space-y-0.5 bg-gray-50 rounded-lg p-4">
                  <p className="font-medium text-gray-900">{selectedOrder.shippingAddress.fullName}</p>
                  <p>{selectedOrder.shippingAddress.street}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}</p>
                  <p>{selectedOrder.shippingAddress.phone}</p>
                  {selectedOrder.trackingNumber && (
                    <p className="pt-2 mt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-500">Tracking:</span> <span className="font-mono text-xs">{selectedOrder.trackingNumber}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Payment */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CreditCard size={16} /> Payment
                </h3>
                <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
                  <p><span className="text-gray-500">Method:</span> {selectedOrder.paymentMethod}</p>
                  <p><span className="text-gray-500">Shipping:</span> {selectedOrder.shippingMethod}</p>
                  {selectedOrder.couponCode && (
                    <p><span className="text-gray-500">Coupon:</span> {selectedOrder.couponCode}</p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <Button variant="outline" size="sm" className="flex-1">
                  <Download size={14} /> Invoice
                </Button>
                <Button variant="primary" size="sm" className="flex-1">
                  Update Status
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
