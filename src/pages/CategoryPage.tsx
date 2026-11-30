import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { StorageAdapter } from '../services/storageAdapter';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CATEGORY_META: Record<
  string,
  { title: string; headline: string; description: string; bannerImage: string }
> = {
  purifiers: {
    title: 'Water Purifiers',
    headline: 'High-Recovery Domestic & Commercial RO Purification Plants',
    description: 'Engineered with multi-stage thin-film composite membranes, active copper remineralization, and 100 GPD high-pressure booster systems for borewell TDS up to 2500 ppm.',
    bannerImage: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1200&q=80',
  },
  dispensers: {
    title: 'Water Dispensers & Coolers',
    headline: 'Hygienic Bottled & Direct-Plumbed Commercial Water Dispensers',
    description: 'Bottom-loading, touchless infrared sensor, and heavy stainless steel 40L/80L commercial drinking water chillers designed for heavy duty public & corporate use.',
    bannerImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
  },
  pumps: {
    title: 'Booster Pumps & Diaphragms',
    headline: '100% Pure Copper 24V / 36V DC Diaphragm Booster Pumps',
    description: 'Heavy-duty sustained 125-150 PSI working pressure for reverse osmosis systems. Whisper-quiet brushless options, high thermal tolerance, and low power draw.',
    bannerImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  },
  filters: {
    title: 'Filter Cartridges & RO Membranes',
    headline: '10-Inch Meltblown PP, CTO Carbon Blocks & TFC Polyamide Membranes',
    description: 'High iodine coconut shell activated carbon, 5-micron sediment pre-filters, and NSF-certified RO membranes tested for 99% dissolved solids rejection.',
    bannerImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  },
  spares: {
    title: 'Spares, Solenoid Valves & Fittings',
    headline: 'Original Factory OEM Power Supplies, Valves, Meters & Tubing',
    description: '24V stabilized SMPS power adapters, normally-closed solenoid cutoff valves (SV), digital handheld TDS meters, food-grade LLDPE tubing, and push-fit plumbing kits.',
    bannerImage: 'https://images.pexels.com/photos/28178448/pexels-photo-28178448.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
};

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isDealerApproved } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const meta = CATEGORY_META[slug || ''] || {
    title: 'Products',
    headline: 'Fine Nova Equipment & Spares',
    description: 'Browse authentic water treatment equipment.',
    bannerImage: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1200&q=80',
  };

  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);
      const all = await StorageAdapter.getProducts();
      setProducts(all.filter((p) => p.category === slug));
      setLoading(false);
    };
    fetchCategory();
  }, [slug]);

  return (
    <div className="space-y-10 pb-16">
      
      {/* Category Hero Banner */}
      <section className="bg-navy-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-navy-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:text-white transition">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-cyan-400 font-semibold">{meta.title}</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {meta.title}
            </h1>
            <p className="text-base text-cyan-300 font-medium">
              {meta.headline}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {meta.description}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-navy-800">
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Showing <strong className="text-charcoal-500 dark:text-white">{products.length}</strong> verified products
            {isDealerApproved && (
              <span className="ml-2 text-emerald-600 dark:text-emerald-400 font-bold">
                (Wholesale MOQ Enabled)
              </span>
            )}
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold text-water-600 dark:text-water-400 hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Browse All Categories</span>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-8">
            <p className="text-sm text-slate-400">No products found in this category.</p>
            <Link to="/shop" className="mt-3 inline-block text-xs text-water-500 font-bold">
              Return to Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
