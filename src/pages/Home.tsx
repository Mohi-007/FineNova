import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Droplet, 
  ShieldCheck, 
  ArrowRight, 
  Wrench, 
  Sparkles, 
  CheckCircle, 
  Store, 
  Zap, 
  Clock, 
  Sliders, 
  Activity,
  ChevronRight,
  Award
} from 'lucide-react';
import { StorageAdapter } from '../services/storageAdapter';
import { Product } from '../types';
import { ProductCard } from '../components/common/ProductCard';

export const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      const all = await StorageAdapter.getProducts();
      setFeaturedProducts(all.filter((p) => p.isFeatured).slice(0, 4));
      setBestsellers(all.filter((p) => p.bestSeller).slice(0, 4));
      setLoading(false);
    };
    fetchHomeData();
  }, []);

  const categories = [
    {
      name: 'Water Purifiers',
      slug: 'purifiers',
      description: 'Domestic & Commercial RO+UV+UF systems',
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80',
      badge: '11 Models',
    },
    {
      name: 'Water Dispensers',
      slug: 'dispensers',
      description: 'Bottom-load, touchless & SS coolers',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
      badge: '10 Models',
    },
    {
      name: 'Booster Pumps',
      slug: 'pumps',
      description: '100% Copper wound 24V/36V DC pumps',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
      badge: '10 Models',
    },
    {
      name: 'Filter Cartridges',
      slug: 'filters',
      description: 'RO membranes, sediment & carbon blocks',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
      badge: '11 Models',
    },
    {
      name: 'Spares & Fittings',
      slug: 'spares',
      description: 'SMPS adapters, SV valves & push fittings',
      image: 'https://images.pexels.com/photos/28178448/pexels-photo-28178448.jpeg?auto=compress&cs=tinysrgb&w=600',
      badge: '11 Models',
    },
  ];

  return (
    <div className="space-y-16 pb-20">
      
      {/* Striking Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-950 to-charcoal-700 text-white overflow-hidden py-16 sm:py-24">
        {/* Subtle Water Pattern Accents */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#55C8D8_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-water-500/20 border border-water-500/40 text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Next-Gen Water Engineering • ISO 9001:2015</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Pure Living Starts with <span className="text-cyan-400">Pure Water.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Industrial precision meets domestic perfection. Explore Fine Nova reverse osmosis purifiers, high-pressure booster pumps, multi-stage sediment filters, and genuine spare parts with verified 48-hour service guarantee.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-sm transition-all shadow-lg shadow-water-500/25 flex items-center justify-center gap-2 group"
                >
                  <span>Shop Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/service-booking"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition border border-white/20 flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <Wrench className="w-4 h-4 text-cyan-300" />
                  <span>Book Purifier Service</span>
                </Link>
              </div>

              {/* Key Highlights Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">99.9%</div>
                  <div className="text-xs text-slate-400 mt-0.5">TDS & Toxin Rejection</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">50+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Products & Spares</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">48h</div>
                  <div className="text-xs text-slate-400 mt-0.5">Service Turnaround</div>
                </div>
              </div>
            </div>

            {/* Right Hero Product Card Photography */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 bg-gradient-to-r from-water-500 to-cyan-400 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                <div className="relative bg-navy-800/90 rounded-2xl border border-navy-700/80 p-6 shadow-2xl backdrop-blur-xl">
                  
                  {/* Hero Product Preview */}
                  <div className="aspect-[4/3] rounded-xl bg-gradient-to-b from-navy-900 to-navy-950 p-4 flex items-center justify-center overflow-hidden mb-5">
                    <img
                      src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80"
                      alt="Fine Nova Ultra RO Purifier"
                      className="max-h-full max-w-full object-contain filter drop-shadow-xl"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-water-500/30 text-cyan-300 border border-water-500/40">
                        Flagship 2026 Edition
                      </span>
                      <span className="text-xs font-mono text-slate-400">SKU: FN-RO-ULTRA12</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      Fine Nova Ultra RO+UV+UF+Alkaline 12L
                    </h3>

                    <div className="flex items-baseline justify-between pt-1">
                      <div>
                        <span className="text-xs text-slate-400">Special Retail Launch Price</span>
                        <div className="text-2xl font-extrabold text-cyan-400">₹15,499</div>
                      </div>
                      <Link
                        to="/product/fn-pur-01"
                        className="px-4 py-2 rounded-lg bg-water-500 hover:bg-water-600 text-white text-xs font-bold transition flex items-center gap-1.5"
                      >
                        <span>View Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 shadow-subtle grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-water-50 dark:bg-navy-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-water-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-charcoal-500 dark:text-white">100% Genuine OEM</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Direct manufacturer warranty</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-water-50 dark:bg-navy-800 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-water-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-charcoal-500 dark:text-white">Doorstep Technician</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Quick 48h appointment SLA</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-water-50 dark:bg-navy-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-water-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-charcoal-500 dark:text-white">ISO & CE Certified</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Tested for high TDS water</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-water-50 dark:bg-navy-800 flex items-center justify-center shrink-0">
              <Store className="w-5 h-5 text-water-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-charcoal-500 dark:text-white">Wholesale Portal</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Dealer bulk pricing active</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
              Explore Our Product Lines
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Select a category to view models, wholesale specifications, and filter cartridges.
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-water-600 dark:text-water-400 hover:underline"
          >
            <span>View All Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 hover:border-water-500/50 hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-square rounded-xl bg-ice-50 dark:bg-navy-800 p-4 mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base font-bold text-charcoal-500 dark:text-white group-hover:text-water-500 transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {cat.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-xs font-semibold text-water-600 dark:text-water-400">
                <span>{cat.badge}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-water-600 dark:text-water-400 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-4 h-4" />
              <span>Recommended by Fine Nova Engineers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white mt-1">
              Featured Systems & Equipment
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-water-600 dark:text-water-400 hover:underline flex items-center gap-1"
          >
            <span>See 50+ Products</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* B2B Wholesale Dealer Callout Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-charcoal-800 border border-navy-800 p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
                B2B Wholesale Portal
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Are you an RO Technician, Plumber, or Water Purifier Retailer?
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Join the Fine Nova Authorized Dealer Network. Get verified wholesale pricing (up to 45% margins), low MOQ thresholds, commercial tax invoicing with GST input credit, and direct factory priority dispatches.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/dealer/login"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-600/20 flex items-center gap-2"
                >
                  <Store className="w-4 h-4" />
                  <span>Access Dealer Portal</span>
                </Link>
                <Link
                  to="/dealer/login?tab=register"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm transition border border-white/20"
                >
                  Apply for Dealership
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-navy-800/80 rounded-2xl border border-navy-700 p-6 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Dealer Benefits Summary
              </h4>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>25% to 45% Wholesale discount tiers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Direct GST Tax Invoices (Input Credit)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Free surface cargo freight on bulk orders</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Over-the-counter warranty pump replacements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
              Best-Selling Components & Spares
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Top customer and technician favorites across residential and commercial installations.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-water-600 dark:text-water-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Service & Maintenance Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ice-50 dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-water-500/10 text-water-600 dark:text-cyan-400 text-xs font-bold">
              <Wrench className="w-3.5 h-3.5" />
              <span>Doorstep Water Purifier Servicing</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-charcoal-500 dark:text-white">
              Need RO Membrane Replacement or Leak Repair?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl">
              Book a verified technician using our interactive OpenStreetMap pin locator. Choose your preferred date and time slot with zero hidden technician fees.
            </p>
          </div>
          <Link
            to="/service-booking"
            className="px-6 py-3.5 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 shrink-0 shadow-md shadow-water-500/20"
          >
            <Clock className="w-4 h-4" />
            <span>Book Service Now</span>
          </Link>
        </div>
      </section>

    </div>
  );
};
