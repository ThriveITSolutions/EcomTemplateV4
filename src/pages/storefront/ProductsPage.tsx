import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/storefront/ProductCard';
import { products, categories } from '@/data/products';
import { ChevronDown, Filter, Grid3X3, LayoutGrid, SlidersHorizontal, X } from 'lucide-react';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular' | 'name';

export function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get('category');
    return cat ? [cat] : [];
  });
  const [selectedGenders, setSelectedGenders] = useState<string[]>(() => {
    const g = searchParams.get('gender');
    return g ? [g] : [];
  });
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);

  const filterParam = searchParams.get('filter');

  const filtered = useMemo(() => {
    let result = [...products];

    if (filterParam === 'new') result = result.filter((p) => p.newArrival);
    if (filterParam === 'sale') result = result.filter((p) => p.salePrice != null);
    if (filterParam === 'best-sellers') result = result.filter((p) => p.bestSeller);

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categoryName.toLowerCase()) || selectedCategories.some((c) => categories.find((cat) => cat.slug === c)?.id === p.categoryId));
    }

    if (selectedGenders.length > 0) {
      result = result.filter((p) => selectedGenders.includes(p.gender));
    }

    result = result.filter((p) => {
      const price = p.salePrice ?? p.basePrice;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => (a.salePrice ?? a.basePrice) - (b.salePrice ?? b.basePrice)); break;
      case 'price-high': result.sort((a, b) => (b.salePrice ?? b.basePrice) - (a.salePrice ?? a.basePrice)); break;
      case 'popular': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [sortBy, selectedCategories, selectedGenders, priceRange, filterParam]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender) ? prev.filter((g) => g !== gender) : [...prev, gender]
    );
  };

  const pageTitle = filterParam === 'new' ? 'New Arrivals' : filterParam === 'sale' ? 'Sale' : filterParam === 'best-sellers' ? 'Best Sellers' : 'All Products';

  const activeFilterCount = selectedCategories.length + selectedGenders.length + (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0);

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">{pageTitle}</h1>
          <p className="text-brand-500 mt-1">{filtered.length} products</p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-brand-100">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-950 transition-colors"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-brand-950 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1 border border-brand-200 rounded-lg p-0.5">
              <button
                onClick={() => setGridCols(2)}
                className={`p-1.5 rounded ${gridCols === 2 ? 'bg-brand-100' : 'hover:bg-brand-50'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded ${gridCols === 3 ? 'bg-brand-100' : 'hover:bg-brand-50'}`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded ${gridCols === 4 ? 'bg-brand-100' : 'hover:bg-brand-50'}`}
              >
                <Filter size={16} />
              </button>
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none bg-white border border-brand-200 rounded-lg px-3 py-2 pr-8 text-sm font-medium text-brand-700 focus:outline-none focus:border-brand-400"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters sidebar */}
          {showFilters && (
            <div className="w-64 flex-shrink-0 hidden lg:block animate-fade-in">
              <div className="sticky top-32 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-brand-900">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={() => { setSelectedCategories([]); setSelectedGenders([]); setPriceRange([0, 500]); }}
                      className="text-xs text-brand-500 hover:text-brand-900"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Category filter */}
                <div>
                  <h4 className="text-xs font-semibold text-brand-900 uppercase tracking-wider mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.slug)}
                          onChange={() => toggleCategory(cat.slug)}
                          className="w-4 h-4 rounded border-brand-300 text-brand-950 focus:ring-brand-300"
                        />
                        <span className="text-sm text-brand-700 group-hover:text-brand-900">{cat.name}</span>
                        <span className="text-xs text-brand-400 ml-auto">{cat.productCount}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Gender filter */}
                <div>
                  <h4 className="text-xs font-semibold text-brand-900 uppercase tracking-wider mb-3">Gender</h4>
                  <div className="space-y-2">
                    {['women', 'men', 'unisex'].map((gender) => (
                      <label key={gender} className="flex items-center gap-2.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedGenders.includes(gender)}
                          onChange={() => toggleGender(gender)}
                          className="w-4 h-4 rounded border-brand-300 text-brand-950 focus:ring-brand-300"
                        />
                        <span className="text-sm text-brand-700 group-hover:text-brand-900 capitalize">{gender}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price filter */}
                <div>
                  <h4 className="text-xs font-semibold text-brand-900 uppercase tracking-wider mb-3">Price Range</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min={0}
                      max={500}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full accent-brand-950"
                    />
                    <div className="flex items-center justify-between text-sm text-brand-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            {/* Active filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCategories.map((slug) => {
                  const cat = categories.find((c) => c.slug === slug);
                  return (
                    <button
                      key={slug}
                      onClick={() => toggleCategory(slug)}
                      className="flex items-center gap-1 bg-brand-100 text-brand-700 px-3 py-1.5 rounded-full text-xs font-medium hover:bg-brand-200"
                    >
                      {cat?.name || slug} <X size={12} />
                    </button>
                  );
                })}
                {selectedGenders.map((g) => (
                  <button
                    key={g}
                    onClick={() => toggleGender(g)}
                    className="flex items-center gap-1 bg-brand-100 text-brand-700 px-3 py-1.5 rounded-full text-xs font-medium hover:bg-brand-200 capitalize"
                  >
                    {g} <X size={12} />
                  </button>
                ))}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-brand-500 text-lg">No products match your filters</p>
                <button
                  onClick={() => { setSelectedCategories([]); setSelectedGenders([]); setPriceRange([0, 500]); }}
                  className="mt-4 text-sm font-medium text-brand-700 hover:text-brand-950 underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className={`grid gap-x-4 gap-y-8 ${
                gridCols === 2 ? 'grid-cols-2' : gridCols === 4 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 md:grid-cols-3'
              }`}>
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
