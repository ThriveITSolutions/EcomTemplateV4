import { useState } from 'react';
import { products } from '@/data/products';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { AlertTriangle, Box, Search, TrendingDown } from 'lucide-react';

export function AdminInventoryPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all');

  type InventoryRow = { productId: string; productName: string; variantId: string; color: string; size: string; sku: string; stock: number; price: number; image: string };

  const inventory: InventoryRow[] = products.flatMap((p) =>
    p.variants.map((v) => ({
      productId: p.id, productName: p.name, variantId: v.id, color: v.color, size: v.size, sku: v.sku, stock: v.stock, price: v.salePrice ?? v.price, image: p.images[0]?.url || '',
    }))
  );

  const filtered = inventory.filter((item) => {
    if (search && !item.productName.toLowerCase().includes(search.toLowerCase()) && !item.sku.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'low' && item.stock > 5) return false;
    if (filter === 'out' && item.stock > 0) return false;
    return true;
  });

  const totalUnits = inventory.reduce((s, i) => s + i.stock, 0);
  const lowStock = inventory.filter((i) => i.stock > 0 && i.stock <= 5).length;
  const outOfStock = inventory.filter((i) => i.stock === 0).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Inventory</h1>
        <p className="text-sm text-gray-500 mt-0.5">Track and manage stock levels across all variants</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600"><Box size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{totalUnits.toLocaleString()}</p>
              <p className="text-sm text-gray-500">Total Units</p>
            </div>
          </div>
        </div>
        <button onClick={() => setFilter('low')} className={`bg-white rounded-xl border p-5 shadow-sm text-left ${filter === 'low' ? 'border-amber-400' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600"><AlertTriangle size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{lowStock}</p>
              <p className="text-sm text-gray-500">Low Stock Items</p>
            </div>
          </div>
        </button>
        <button onClick={() => setFilter('out')} className={`bg-white rounded-xl border p-5 shadow-sm text-left ${filter === 'out' ? 'border-red-400' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-50 rounded-lg text-red-600"><TrendingDown size={18} /></div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{outOfStock}</p>
              <p className="text-sm text-gray-500">Out of Stock</p>
            </div>
          </div>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input placeholder="Search by product or SKU..." value={search} onChange={(e) => setSearch(e.target.value)} icon={<Search size={16} />} />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value as 'all' | 'low' | 'out')} className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-700 focus:outline-none">
            <option value="all">All Stock Levels</option>
            <option value="low">Low Stock (≤5)</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-b border-gray-100 bg-gray-50/50">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Variant</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.slice(0, 50).map((item) => (
                <tr key={item.variantId} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-gray-100 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium text-gray-900 truncate max-w-[200px]">{item.productName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{item.color} / {item.size}</td>
                  <td className="py-3 px-4 text-gray-600 font-mono text-xs">{item.sku}</td>
                  <td className="py-3 px-4 font-medium text-gray-900">{item.stock}</td>
                  <td className="py-3 px-4">
                    <Badge variant={item.stock === 0 ? 'danger' : item.stock <= 5 ? 'warning' : 'success'}>
                      {item.stock === 0 ? 'Out of stock' : item.stock <= 5 ? 'Low stock' : 'In stock'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-gray-900">${item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 text-sm text-gray-500">
          Showing {Math.min(filtered.length, 50)} of {filtered.length} variants
        </div>
      </div>
    </div>
  );
}
