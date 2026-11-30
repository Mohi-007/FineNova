import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Wrench, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { totalItemsCount } = useCart();

  const links = [
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Shop', icon: Grid, path: '/shop' },
    { label: 'Service', icon: Wrench, path: '/service-booking' },
    { label: 'Orders', icon: ShoppingBag, path: '/orders' },
    { label: 'Cart', icon: ShoppingCart, path: '/cart', badge: totalItemsCount },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md border-t border-slate-200 dark:border-navy-800 py-1.5 px-3 transition-colors">
      <div className="flex items-center justify-around">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex flex-col items-center py-1 px-2 relative rounded-lg transition-colors ${
                isActive
                  ? 'text-water-500 dark:text-cyan-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-water-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {link.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
