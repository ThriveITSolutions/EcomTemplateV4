import { useState } from 'react';
import { products, categories, brands } from '@/data/products';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Edit, Eye, MoreHorizontal, Plus, Search, Trash2, Upload, Download } from 'lucide-react';

export function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);

  const filtered = products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && p.categoryId !== categoryFilter) return false;
    return true;
  });

  const toggleSelect = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === filtered.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filtered.map((p) => p.id));
    }
  };

  const totalStock = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    return product?.variants.reduce((sum, v) => sum + v.stock, 0) || 0;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">{products.length} total products</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Upload size={14} /> Import
          </Button>
          <Button variant="outline" size="sm">
            <Download size={14} /> Export
          </Button>
          <Button variant="primary" size="sm" onClick={() => setShowProductModal(true)}>
            <Plus size={14} /> Add Product
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={16} />}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-700 focus:outline-none focus:border-gray-400"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-700 focus:outline-none focus:border-gray-400"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Bulk actions */}
        {selectedProducts.length > 0 && (
          <div className="px-4 pb-3 flex items-center gap-3">
            <span className="text-sm text-gray-600">{selectedProducts.length} selected</span>
            <Button variant="outline" size="sm">Bulk Edit</Button>
            <Button variant="danger" size="sm"><Trash2 size={12} /> Delete</Button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-b border-gray-100 bg-gray-50/50">
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filtered.length && filtered.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((product) => {
                const stock = totalStock(product.id);
                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => toggleSelect(product.id)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          <img src={product.images[0]?.url} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.brand} · {product.variants.length} variants</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 font-mono text-xs">{product.sku}</td>
                    <td className="py-3 px-4 text-gray-600">{product.categoryName}</td>
                    <td className="py-3 px-4">
                      {product.salePrice ? (
                        <div>
                          <span className="font-medium text-red-600">${product.salePrice}</span>
                          <span className="text-xs text-gray-400 line-through ml-1">${product.basePrice}</span>
                        </div>
                      ) : (
                        <span className="font-medium text-gray-900">${product.basePrice}</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={stock > 20 ? 'success' : stock > 5 ? 'warning' : 'danger'}>
                        {stock} units
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={product.status === 'active' ? 'success' : product.status === 'draft' ? 'warning' : 'default'}>
                        {product.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md" title="View">
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md" title="Edit">
                          <Edit size={14} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md" title="More">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-sm text-gray-500">Showing {filtered.length} of {products.length} products</p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-md hover:bg-gray-50 text-gray-700">Previous</button>
            <button className="px-3 py-1.5 text-sm bg-brand-950 text-white rounded-md">1</button>
            <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-md hover:bg-gray-50 text-gray-700">Next</button>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowProductModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 animate-slide-up">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Product</h2>
            <div className="space-y-4">
              <Input label="Product Name" placeholder="e.g., Premium Cotton Tee" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="SKU" placeholder="AT-XXX-001" />
                <Input label="Base Price" placeholder="0.00" type="number" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700 focus:outline-none focus:border-gray-500">
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Brand</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm bg-white text-gray-700 focus:outline-none focus:border-gray-500">
                    {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-gray-500 h-24 resize-none"
                  placeholder="Product description..."
                />
              </div>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center">
                <Upload size={32} className="mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">Drop images here or click to upload</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" className="flex-1" onClick={() => setShowProductModal(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={() => setShowProductModal(false)}>Create Product</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
