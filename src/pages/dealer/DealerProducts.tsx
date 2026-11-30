import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { StorageAdapter } from '../../services/storageAdapter';
import { Product } from '../../types';
import { 
  Store, 
  Search, 
  ShoppingCart, 
  Check, 
  Layers, 
  AlertCircle, 
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export const DealerProducts: React.FC = () => {
  const { user, isDealerApproved } = useAuth();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bulkQuantities, setBulkQuantities] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchCatalog = async () => {
      const all = await StorageAdapter.getProducts();
      setProducts(all);
      // Initialize bulk quantities with each product's MOQ
      const initialQtys: Record<string, number> = {};
      all.forEach((p) => {
        initialQtys[p.id] = p.dealerMoq;
      });
      setBulkQuantities(initialQtys);
      setLoading(false);
    };
    fetchCatalog();
  }, []);

  const handleQtyChange = (productId: string, val: number, moq: number) => {
    setBulkQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(moq, val),
    }));
  };

  const handleAddBulk = (product: Product) => {
    const qty = bulkQuantities[product.id] || product.dealerMoq;
    addToCart(product, qty);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const filtered = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
              Wholesale Product Catalog
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-xs uppercase">
              MOQ Enforced
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Official Fine Nova factory wholesale prices for approved distributors and service contractors.
          </p>
        </div>

        <Link
          to="/cart"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 self-start sm:self-auto transition shadow-md shadow-emerald-600/20"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>View Bulk Cart</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search wholesale products by name, SKU, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-emerald-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>

        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['all', 'purifiers', 'dispensers', 'pumps', 'filters', 'spares'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-bold capitalize transition shrink-0 ${
                selectedCategory === cat
                  ? 'bg-navy-500 text-white'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Wholesale Products Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => {
          const qty = bulkQuantities[product.id] || product.dealerMoq;
          const isAdded = addedIds[product.id];
          const savingsPercent = Math.round(
            ((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100
          );

          return (
            <div
              key={product.id}
              className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 shadow-subtle flex flex-col justify-between space-y-4 hover:border-emerald-500/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-20 h-20 object-contain rounded-xl bg-ice-50 dark:bg-navy-800 p-2 shrink-0 border border-slate-100 dark:border-navy-700"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-0.5">
                      <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{product.sku}</span>
                      <span className="capitalize">{product.category}</span>
                    </div>
                    <h3 className="text-sm font-bold text-charcoal-500 dark:text-white line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Stock: <strong className="text-emerald-600">{product.stock} Units</strong>
                    </div>
                  </div>
                </div>

                {/* Pricing Box */}
                <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Wholesale Rate</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                        ₹{product.wholesalePrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{product.retailPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                    {savingsPercent}% Margin
                  </span>
                </div>
              </div>

              {/* MOQ & Bulk Controls */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-navy-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    MOQ Requirement: <strong className="text-charcoal-500 dark:text-white font-mono">{product.dealerMoq} Units</strong>
                  </span>
                  <div className="flex gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(product.id, product.dealerMoq, product.dealerMoq)}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-navy-800 font-mono hover:bg-slate-200"
                    >
                      {product.dealerMoq}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(product.id, product.dealerMoq + 5, product.dealerMoq)}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-navy-800 font-mono hover:bg-slate-200"
                    >
                      +{5}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(product.id, product.dealerMoq + 15, product.dealerMoq)}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-navy-800 font-mono hover:bg-slate-200"
                    >
                      +{15}
                    </button>
                  </div>
                </div>

                {/* Bulk Stepper and Add to Cart Button */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center border border-slate-200 dark:border-navy-700 rounded-xl overflow-hidden bg-white dark:bg-navy-800">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(product.id, qty - 1, product.dealerMoq)}
                      className="px-2.5 py-2 text-slate-600 dark:text-slate-300 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 font-mono text-xs font-bold text-charcoal-500 dark:text-white">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(product.id, qty + 1, product.dealerMoq)}
                      className="px-2.5 py-2 text-slate-600 dark:text-slate-300 font-bold text-xs"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddBulk(product)}
                    className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 ${
                      isAdded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added {qty} Units!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add Bulk (₹{(product.wholesalePrice * qty).toLocaleString('en-IN')})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
