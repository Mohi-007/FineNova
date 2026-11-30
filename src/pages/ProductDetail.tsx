import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { StorageAdapter } from '../services/storageAdapter';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ImageLightbox } from '../components/common/ImageLightbox';
import { ProductCard } from '../components/common/ProductCard';
import { 
  Star, 
  ShoppingCart, 
  Zap, 
  ShieldCheck, 
  Truck, 
  Wrench, 
  Clock, 
  MapPin, 
  Check, 
  MessageSquare, 
  ChevronRight, 
  CheckCircle2,
  Maximize2
} from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isDealerApproved } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  // Pincode checker state
  const [pincode, setPincode] = useState('600118');
  const [pincodeStatus, setPincodeStatus] = useState<{
    checked: boolean;
    valid: boolean;
    days: string;
    message: string;
  }>({
    checked: true,
    valid: true,
    days: '2-3 Business Days',
    message: 'Standard Express Courier Delivery Available',
  });

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      if (id) {
        const item = await StorageAdapter.getProductById(id);
        if (item) {
          setProduct(item);
          // Set initial quantity based on role
          setQuantity(isDealerApproved ? item.dealerMoq : 1);

          // Fetch related
          const all = await StorageAdapter.getProducts();
          const related = all
            .filter((p) => p.category === item.category && p.id !== item.id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id, isDealerApproved]);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      setPincodeStatus({
        checked: true,
        valid: true,
        days: '2-3 Business Days',
        message: 'Delivery available via Blue Dart / Delhivery Express with Cash on Delivery & Free Installation.',
      });
    } else {
      setPincodeStatus({
        checked: true,
        valid: false,
        days: '',
        message: 'Please enter a valid 6-digit Indian postal pincode.',
      });
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, quantity);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="h-96 rounded-2xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Product Not Found</h2>
        <Link to="/shop" className="text-water-500 font-semibold underline text-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  const activePrice = isDealerApproved ? product.wholesalePrice : product.retailPrice;
  const mrpPrice = Math.round(product.retailPrice * 1.25);
  const minQty = isDealerApproved ? product.dealerMoq : 1;

  // Pre-filled WhatsApp inquiry link
  const whatsappUrl = `https://api.whatsapp.com/send?phone=919800011223&text=${encodeURIComponent(
    `Hello Fine Nova Support, I am interested in inquiring about the "${product.name}" (SKU: ${product.sku}). Is it currently available for immediate dispatch?`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link to="/" className="hover:text-water-500">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-water-500">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.category}`} className="hover:text-water-500 capitalize">
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal-500 dark:text-white font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Gallery & Lightbox Trigger */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 p-8 flex items-center justify-center overflow-hidden group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-300"
            />
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-white/90 dark:bg-navy-800/90 text-charcoal-500 dark:text-white shadow-md border border-slate-200 dark:border-navy-700 hover:bg-water-500 hover:text-white transition flex items-center gap-1.5 text-xs font-semibold"
              title="Click to Zoom"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Zoom</span>
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl bg-white dark:bg-navy-900 border-2 p-2 flex items-center justify-center transition overflow-hidden ${
                    selectedImageIndex === idx
                      ? 'border-water-500 shadow-sm'
                      : 'border-slate-200 dark:border-navy-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="max-h-full max-w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details, Pricing, & Cart Controls */}
        <div className="lg:col-span-6 space-y-6">
          
          <div>
            {/* Category & SKU */}
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-water-50 dark:bg-navy-800 text-water-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
              <span className="text-xs font-mono text-slate-400">SKU: {product.sku}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white tracking-tight">
              {product.name}
            </h1>

            {/* Rating & Stock */}
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-xs font-bold text-charcoal-500 dark:text-white">
                  {product.rating}
                </span>
                <span className="text-xs text-slate-400">({product.reviewCount} reviews)</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span
                className={`text-xs font-semibold ${
                  product.stock > 10 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'
                }`}
              >
                {product.stock > 10 ? 'In Stock (Ready to Dispatch)' : `Only ${product.stock} units left`}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-ice-50 dark:bg-navy-900/60 border border-slate-200 dark:border-navy-800 space-y-2">
            {isDealerApproved ? (
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">
                  Authorized Dealer Wholesale Rate
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    ₹{product.wholesalePrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.retailPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                    Wholesale Savings Active
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Enforced Minimum Order Quantity (MOQ): <strong className="text-charcoal-500 dark:text-white">{product.dealerMoq} Units</strong>
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs text-slate-500">Retail Selling Price (Inclusive of all taxes)</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-navy-500 dark:text-cyan-400">
                    ₹{product.retailPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    ₹{mrpPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold text-water-600 bg-water-50 dark:bg-water-950 px-2 py-0.5 rounded">
                    Save ₹{(mrpPrice - product.retailPrice).toLocaleString('en-IN')} (20%)
                  </span>
                </div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  ✓ Free Doorstep Delivery Eligible • 1-Year Comprehensive Warranty
                </p>
              </div>
            )}
          </div>

          {/* Key Features Bullet Points */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Key Engineering Features:
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-water-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Quantity:</label>
              <div className="flex items-center border border-slate-200 dark:border-navy-700 rounded-xl overflow-hidden bg-white dark:bg-navy-800">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(minQty, quantity - (isDealerApproved ? product.dealerMoq : 1)))}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-2 font-mono text-xs font-bold text-charcoal-500 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + (isDealerApproved ? product.dealerMoq : 1))}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 font-bold"
                >
                  +
                </button>
              </div>
              {isDealerApproved && (
                <span className="text-[11px] text-slate-400">
                  Bulk increment step: {product.dealerMoq} units
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="py-3 px-6 rounded-xl bg-navy-500 hover:bg-navy-600 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-navy-500/20"
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add {quantity} to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="py-3 px-6 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-water-500/20"
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now (Instant Checkout)</span>
              </button>
            </div>

            {/* WhatsApp Quick Inquiry Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Ask a Question on WhatsApp</span>
            </a>
          </div>

          {/* Pincode Delivery Estimate Checker */}
          <div className="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-charcoal-500 dark:text-white">
              <Truck className="w-4 h-4 text-water-500" />
              <span>Check Delivery & Installation Date:</span>
            </div>
            
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit Pincode"
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-mono text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                />
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-navy-500 text-white text-xs font-bold hover:bg-navy-600 transition"
              >
                Check
              </button>
            </form>

            {pincodeStatus.checked && (
              <div className="text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Estimated Delivery: {pincodeStatus.days}</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-5">
                  {pincodeStatus.message}
                </p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Specifications & Technical Details Tabs */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 space-y-8">
        
        <div>
          <h2 className="text-xl font-extrabold text-navy-500 dark:text-white mb-4">
            Technical Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div
                key={key}
                className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-navy-800 text-xs"
              >
                <span className="font-semibold text-slate-500 dark:text-slate-400">{key}</span>
                <span className="font-medium text-charcoal-500 dark:text-white font-mono text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Warranty & Service Policy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100 dark:border-navy-800">
          <div className="p-4 rounded-xl bg-ice-50 dark:bg-navy-800/80 border border-slate-200 dark:border-navy-700 space-y-1.5">
            <div className="flex items-center gap-2 text-navy-500 dark:text-cyan-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Manufacturer Warranty</span>
            </div>
            <p className="text-xs text-charcoal-500 dark:text-slate-200">
              {product.warranty}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-ice-50 dark:bg-navy-800/80 border border-slate-200 dark:border-navy-700 space-y-1.5">
            <div className="flex items-center gap-2 text-water-600 dark:text-water-400 font-bold text-xs">
              <Wrench className="w-4 h-4" />
              <span>Service & Installation Support</span>
            </div>
            <p className="text-xs text-charcoal-500 dark:text-slate-200">
              {product.serviceInfo}
            </p>
          </div>
        </div>

      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-navy-500 dark:text-white">
              Related {product.category.toUpperCase()} & Accessories
            </h3>
            <Link
              to={`/category/${product.category}`}
              className="text-xs font-bold text-water-600 dark:text-water-400 hover:underline flex items-center gap-1"
            >
              <span>View All in Category</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      <ImageLightbox
        images={product.images}
        initialIndex={selectedImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        productTitle={product.name}
      />

    </div>
  );
};
