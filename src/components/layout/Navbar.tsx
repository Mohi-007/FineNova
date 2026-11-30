import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Droplet, 
  Search, 
  ShoppingCart, 
  Bell, 
  User, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ShieldCheck, 
  Briefcase, 
  Wrench,
  ChevronDown,
  LogOut,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNotifications } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { StorageAdapter } from '../../services/storageAdapter';
import { Product } from '../../types';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, role, isDealerApproved, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const { unreadCount, notifications, markAsRead } = useNotifications();
  const { theme, toggleTheme } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setShowSearchDropdown(false);
    setShowNotificationsDropdown(false);
    setShowUserDropdown(false);
  }, [location.pathname]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotificationsDropdown(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live product search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const allProducts = await StorageAdapter.getProducts();
      const query = searchQuery.toLowerCase();
      const filtered = allProducts.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      ).slice(0, 6);
      setSearchResults(filtered);
      setIsSearching(false);
      setShowSearchDropdown(true);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navCategories = [
    { name: 'Purifiers', slug: 'purifiers' },
    { name: 'Dispensers', slug: 'dispensers' },
    { name: 'Booster Pumps', slug: 'pumps' },
    { name: 'Filters', slug: 'filters' },
    { name: 'Spares', slug: 'spares' },
  ];

  return (
    <header className="sticky top-[29px] z-40 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md border-b border-slate-200 dark:border-navy-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-water-500 to-navy-500 flex items-center justify-center text-white shadow-md shadow-water-500/20 group-hover:scale-105 transition-transform">
              <Droplet className="w-6 h-6 fill-white text-cyan-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-navy-500 dark:text-white leading-none">
                FINE <span className="text-water-500">NOVA</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                Pure Water Technologies
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <div ref={searchRef} className="hidden lg:flex flex-1 max-w-md relative mx-2">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                placeholder="Search RO purifiers, booster pumps, 10-inch filters, spares..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => { if (searchResults.length > 0) setShowSearchDropdown(true); }}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800/80 text-sm text-charcoal-500 dark:text-white focus:outline-none focus:ring-2 focus:ring-water-500/30 focus:border-water-500 transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setSearchResults([]); }}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Live Autocomplete Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-navy-800 rounded-xl shadow-xl border border-slate-200 dark:border-navy-700 py-2 z-50 overflow-hidden">
                <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-navy-700">
                  Products ({searchResults.length})
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={() => setShowSearchDropdown(false)}
                      className="flex items-center gap-3 px-3 py-2.5 hover:bg-ice-50 dark:hover:bg-navy-700/60 transition-colors"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 object-contain rounded bg-white p-1 border border-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-charcoal-500 dark:text-white truncate">
                          {product.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                          <span className="font-mono text-water-600 dark:text-water-400 font-semibold">{product.sku}</span>
                          <span>•</span>
                          <span className="capitalize">{product.category}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-navy-500 dark:text-cyan-400">
                          ₹{(isDealerApproved ? product.wholesalePrice : product.retailPrice).toLocaleString('en-IN')}
                        </span>
                        {isDealerApproved && (
                          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Wholesale</div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="p-2 border-t border-slate-100 dark:border-navy-700 text-center">
                  <button
                    onClick={handleSearchSubmit}
                    className="text-xs font-medium text-water-600 dark:text-water-400 hover:underline"
                  >
                    View all results for "{searchQuery}"
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            <Link
              to="/shop"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-charcoal-500 dark:text-slate-200 hover:text-water-500 dark:hover:text-water-400 hover:bg-ice-50 dark:hover:bg-navy-800 transition"
            >
              All Products
            </Link>

            {navCategories.map(cat => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-water-500 dark:hover:text-water-400 hover:bg-ice-50 dark:hover:bg-navy-800 transition"
              >
                {cat.name}
              </Link>
            ))}

            <Link
              to="/service-booking"
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-water-500 dark:hover:text-water-400 hover:bg-ice-50 dark:hover:bg-navy-800 transition flex items-center gap-1.5"
            >
              <Wrench className="w-3.5 h-3.5 text-water-500" />
              Service
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Dealer Portal Badge / Link */}
            <Link
              to={role === 'dealer' ? '/dealer/dashboard' : '/dealer/login'}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm ${
                isDealerApproved
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800'
                  : 'bg-navy-50 text-navy-500 border border-navy-200 hover:bg-navy-100 dark:bg-navy-800 dark:text-cyan-400 dark:border-navy-700'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>{isDealerApproved ? 'Dealer Portal' : 'Dealer Wholesale'}</span>
            </Link>

            {/* Admin Panel Direct Link (If Admin) */}
            {role === 'admin' && (
              <Link
                to="/admin/dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800 hover:bg-purple-100 transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                <span>Admin Panel</span>
              </Link>
            )}

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              className="p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-ice-50 dark:hover:bg-navy-800 transition"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* Notification Center Bell */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                className="p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-ice-50 dark:hover:bg-navy-800 transition relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover Dropdown */}
              {showNotificationsDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-navy-800 rounded-xl shadow-xl border border-slate-200 dark:border-navy-700 py-2 z-50">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 dark:border-navy-700">
                    <span className="font-bold text-sm text-charcoal-500 dark:text-white">Notifications</span>
                    <Link
                      to="/notifications"
                      onClick={() => setShowNotificationsDropdown(false)}
                      className="text-xs text-water-600 dark:text-water-400 font-semibold hover:underline"
                    >
                      View All
                    </Link>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-navy-700">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-400">No notifications yet.</div>
                    ) : (
                      notifications.slice(0, 4).map(item => (
                        <div
                          key={item.id}
                          onClick={() => markAsRead(item.id)}
                          className={`p-3 text-xs hover:bg-ice-50 dark:hover:bg-navy-700 transition cursor-pointer ${
                            !item.read ? 'bg-water-50/40 dark:bg-water-950/20' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-charcoal-500 dark:text-white">{item.title}</span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(item.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-slate-500 dark:text-slate-300 mt-1 line-clamp-2">{item.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Cart Button */}
            <Link
              to="/cart"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:bg-ice-50 dark:hover:bg-navy-800 transition relative flex items-center"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5 text-navy-500 dark:text-cyan-400" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-water-500 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  {totalItemsCount}
                </span>
              )}
            </Link>

            {/* User Account Dropdown */}
            <div ref={userRef} className="relative">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-1.5 p-1.5 pl-2 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-ice-50 dark:hover:bg-navy-800 transition text-left"
              >
                <div className="w-7 h-7 rounded-lg bg-navy-100 dark:bg-navy-700 text-navy-500 dark:text-cyan-300 flex items-center justify-center font-bold text-xs">
                  {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-navy-800 rounded-xl shadow-xl border border-slate-200 dark:border-navy-700 py-1.5 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-navy-700">
                    <p className="text-xs font-bold text-charcoal-500 dark:text-white truncate">
                      {user?.displayName || 'Guest User'}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                    <span className="inline-block mt-1 text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-water-50 dark:bg-water-950/50 text-water-600 dark:text-water-400 border border-water-200 dark:border-water-800">
                      Role: {role}
                    </span>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-ice-50 dark:hover:bg-navy-700 transition"
                  >
                    <User className="w-3.5 h-3.5" />
                    My Profile & Referrals
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-ice-50 dark:hover:bg-navy-700 transition"
                  >
                    <Package className="w-3.5 h-3.5" />
                    My Orders
                  </Link>

                  <Link
                    to="/service-booking"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-ice-50 dark:hover:bg-navy-700 transition"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    Service Bookings
                  </Link>

                  {role === 'dealer' && (
                    <Link
                      to="/dealer/dashboard"
                      onClick={() => setShowUserDropdown(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-ice-50 dark:hover:bg-navy-700 transition"
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      Dealer Wholesale Portal
                    </Link>
                  )}

                  {role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setShowUserDropdown(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:bg-ice-50 dark:hover:bg-navy-700 transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Admin Control Panel
                    </Link>
                  )}

                  <div className="border-t border-slate-100 dark:border-navy-700 my-1"></div>

                  <button
                    onClick={() => {
                      logout();
                      setShowUserDropdown(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-ice-50 dark:hover:bg-navy-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 px-4 pt-3 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products, spares..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          <nav className="flex flex-col space-y-2">
            <Link
              to="/shop"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-charcoal-500 dark:text-white hover:bg-ice-50 dark:hover:bg-navy-800"
            >
              All Products Catalog
            </Link>

            {navCategories.map(cat => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-ice-50 dark:hover:bg-navy-800"
              >
                {cat.name}
              </Link>
            ))}

            <Link
              to="/service-booking"
              className="px-3 py-2 rounded-lg text-sm font-medium text-water-600 dark:text-water-400 hover:bg-ice-50 dark:hover:bg-navy-800 flex items-center gap-2"
            >
              <Wrench className="w-4 h-4" />
              Book Service & Maintenance
            </Link>

            <Link
              to={role === 'dealer' ? '/dealer/dashboard' : '/dealer/login'}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-ice-50 dark:hover:bg-navy-800 flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Dealer Wholesale Portal
            </Link>

            {role === 'admin' && (
              <Link
                to="/admin/dashboard"
                className="px-3 py-2 rounded-lg text-sm font-semibold text-purple-600 dark:text-purple-400 hover:bg-ice-50 dark:hover:bg-navy-800 flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Dashboard
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
