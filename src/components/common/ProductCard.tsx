import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Star, ShoppingCart, Check, ShieldCheck, Layers } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isDealerApproved } = useAuth();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const qty = isDealerApproved ? product.dealerMoq : 1;
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const fallbackImage = `https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80`;

  const mrpPrice = Math.round(product.retailPrice * 1.25);
  const wholesaleSavings = Math.round(((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100);

  return (
    <div className="group relative bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 hover:border-water-500/50 dark:hover:border-water-500/50 shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden">
      
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
        <div className="flex flex-col gap-1">
          {product.bestSeller && (
            <span className="px-2 py-0.5 rounded-md bg-navy-500 text-white text-[10px] font-bold tracking-wide uppercase shadow-sm">
              Best Seller
            </span>
          )}
          {product.isFeatured && !product.bestSeller && (
            <span className="px-2 py-0.5 rounded-md bg-water-500 text-white text-[10px] font-bold tracking-wide uppercase shadow-sm">
              Featured
            </span>
          )}
          {isDealerApproved && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold tracking-wide uppercase shadow-sm">
              Save {wholesaleSavings}%
            </span>
          )}
        </div>

        <span
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
            product.stock > 10
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
              : product.stock > 0
              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
          }`}
        >
          {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
        </span>
      </div>

      {/* Product Image Area */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square bg-ice-50 dark:bg-navy-800/40 p-6 overflow-hidden">
        <img
          src={imageError ? fallbackImage : product.images[0]}
          alt={product.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      {/* Details Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & SKU */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
            <span className="font-semibold uppercase tracking-wider text-water-600 dark:text-water-400">
              {product.category}
            </span>
            <span className="font-mono">{product.sku}</span>
          </div>

          {/* Product Name */}
          <Link to={`/product/${product.id}`}>
            <h3 className="text-sm sm:text-base font-bold text-charcoal-500 dark:text-white line-clamp-2 hover:text-water-500 dark:hover:text-water-400 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-charcoal-500 dark:text-slate-200">
              {product.rating}
            </span>
            <span className="text-[11px] text-slate-400">
              ({product.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Pricing & Add to Cart Section */}
        <div className="pt-4 mt-3 border-t border-slate-100 dark:border-navy-800">
          
          {/* Wholesale Mode */}
          {isDealerApproved ? (
            <div className="mb-3">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                  ₹{product.wholesalePrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.retailPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">
                  Wholesale
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Dealer MOQ: <strong className="text-navy-500 dark:text-cyan-400">{product.dealerMoq} Units</strong>
              </div>
            </div>
          ) : (
            /* Retail Customer Mode */
            <div className="mb-3">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-navy-500 dark:text-cyan-400">
                  ₹{product.retailPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  ₹{mrpPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                Free Delivery eligible
              </p>
            </div>
          )}

          {/* Add to Cart CTA */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              added
                ? 'bg-emerald-600 text-white'
                : product.stock === 0
                ? 'bg-slate-200 dark:bg-navy-800 text-slate-400 cursor-not-allowed'
                : isDealerApproved
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                : 'bg-navy-500 hover:bg-water-500 text-white shadow-sm'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added {isDealerApproved ? `${product.dealerMoq} Units` : ''}!</span>
              </>
            ) : product.stock === 0 ? (
              <span>Out of Stock</span>
            ) : isDealerApproved ? (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add Bulk ({product.dealerMoq} MOQ)</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
