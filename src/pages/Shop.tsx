import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StorageAdapter } from '../services/storageAdapter';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { Search, SlidersHorizontal, X, ArrowUpDown, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isDealerApproved } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const urlCategory = searchParams.get('category') || 'all';
  const urlQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory);
  const [searchQuery, setSearchQuery] = useState<string>(urlQuery);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [priceRange, setPriceRange] = useState<number>(65000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'name'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const all = await StorageAdapter.getProducts();
      setProducts(all);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Sync with searchParams
  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category')!);
    }
    if (searchParams.get('q')) {
      setSearchQuery(searchParams.get('q')!);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setInStockOnly(false);
    setPriceRange(65000);
    setSortBy('featured');
    setSearchParams({});
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }
        // In-stock filter
        if (inStockOnly && p.stock <= 0) {
          return false;
        }
        // Price filter (checks wholesale if dealer, else retail)
        const activePrice = isDealerApproved ? p.wholesalePrice : p.retailPrice;
        if (activePrice > priceRange) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q);
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = isDealerApproved ? a.wholesalePrice : a.retailPrice;
        const priceB = isDealerApproved ? b.wholesalePrice : b.retailPrice;

        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, inStockOnly, priceRange, searchQuery, sortBy, isDealerApproved]);

  const categoryOptions = [
    { label: 'All Categories', value: 'all' },
    { label: 'Water Purifiers', value: 'purifiers' },
    { label: 'Water Dispensers', value: 'dispensers' },
    { label: 'Booster Pumps', value: 'pumps' },
    { label: 'Filter Cartridges', value: 'filters' },
    { label: 'Spares & Fittings', value: 'spares' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-navy-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
            Fine Nova Products Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Showing <strong className="text-charcoal-500 dark:text-white">{filteredProducts.length}</strong> of{' '}
            {products.length} residential & commercial purification products
            {isDealerApproved && (
              <span className="ml-2 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 text-xs font-bold">
                Wholesale Dealer Pricing Active
              </span>
            )}
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-bold text-charcoal-500 dark:text-white"
          >
            <Filter className="w-4 h-4 text-water-500" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-semibold text-charcoal-500 dark:text-white focus:outline-none focus:ring-1 focus:ring-water-500 cursor-pointer"
            >
              <option value="featured">Featured / Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Product Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-6">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <span className="font-bold text-sm text-charcoal-500 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-water-500" />
                Filter Catalog
              </span>
              {(selectedCategory !== 'all' || searchQuery || inStockOnly || priceRange < 65000) && (
                <button
                  onClick={handleClearFilters}
                  className="text-xs text-water-600 dark:text-water-400 font-semibold hover:underline"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Keyword Search Input */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Keyword Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter name, SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs focus:ring-1 focus:ring-water-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
                Category
              </label>
              <div className="space-y-1.5">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryChange(cat.value)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center justify-between ${
                      selectedCategory === cat.value
                        ? 'bg-water-50 text-water-600 dark:bg-water-950/40 dark:text-cyan-400 font-bold border border-water-200 dark:border-water-800'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[11px] text-slate-400">
                      {cat.value === 'all'
                        ? products.length
                        : products.filter((p) => p.category === cat.value).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
                <span>Max Price:</span>
                <span className="text-water-600 dark:text-cyan-400 font-mono">
                  ₹{priceRange.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="65000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-water-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>₹500</span>
                <span>₹65,000</span>
              </div>
            </div>

            {/* In-Stock Only Toggle */}
            <div className="pt-2 border-t border-slate-100 dark:border-navy-800">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-charcoal-500 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-slate-300 text-water-500 focus:ring-water-500 w-4 h-4"
                />
                <span>In-Stock Items Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden bg-navy-950/80 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-sm w-full m-auto p-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-navy-800">
                <span className="font-bold text-sm text-charcoal-500 dark:text-white">Filter Products</span>
                <button onClick={() => setMobileFilterOpen(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                >
                  {categoryOptions.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Max Price: ₹{priceRange}</label>
                <input
                  type="range"
                  min="500"
                  max="65000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-water-500"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded"
                />
                <span>In-Stock Only</span>
              </label>

              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 rounded-xl bg-water-500 text-white font-bold text-xs"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <main className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 6].map((n) => (
                <div key={n} className="h-80 rounded-2xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-navy-800 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-charcoal-500 dark:text-white">
                  No matching products found
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                  Try adjusting your category selection, increasing the price range, or clearing the search keyword.
                </p>
              </div>
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-xl bg-water-500 text-white text-xs font-bold hover:bg-water-600 transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
};
