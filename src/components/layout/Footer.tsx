import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, ShieldCheck, Award, PhoneCall, Clock, CheckCircle2, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800 transition-colors pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-navy-800/80 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-water-500/10 border border-water-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-water-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Genuine Parts</h4>
              <p className="text-xs text-slate-400">Authentic OEM components</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-water-500/10 border border-water-500/20 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-water-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">48h Doorstep Service</h4>
              <p className="text-xs text-slate-400">Pan-India technician network</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-water-500/10 border border-water-500/20 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-water-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">ISO 9001:2015 Certified</h4>
              <p className="text-xs text-slate-400">Medical & domestic grade</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-water-500/10 border border-water-500/20 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-water-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Wholesale MOQ Tiers</h4>
              <p className="text-xs text-slate-400">Verified dealer margins</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-water-500 flex items-center justify-center text-white">
                <Droplet className="w-5 h-5 fill-white text-cyan-300" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                FINE <span className="text-water-400">NOVA</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Fine Nova designs, manufactures, and distributes cutting-edge reverse osmosis purifiers, commercial water coolers, 100 GPD booster pumps, and industrial filter cartridges across India.
            </p>
            <div className="pt-2 text-xs space-y-1.5 text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-water-400 shrink-0" />
                <span>Fine Nova Tech Center, Outer Ring Road, Bengaluru, Karnataka 560103</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-water-400 shrink-0" />
                <span>Pan-India Toll Free: 1800-419-NOVA (6682)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-water-400 shrink-0" />
                <span>support@finenova.com | b2b@finenova.com</span>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/category/purifiers" className="hover:text-white transition">
                  RO & UV Purifiers
                </Link>
              </li>
              <li>
                <Link to="/category/dispensers" className="hover:text-white transition">
                  Hot & Cold Dispensers
                </Link>
              </li>
              <li>
                <Link to="/category/pumps" className="hover:text-white transition">
                  Booster Pumps (24V/36V)
                </Link>
              </li>
              <li>
                <Link to="/category/filters" className="hover:text-white transition">
                  Membranes & Cartridges
                </Link>
              </li>
              <li>
                <Link to="/category/spares" className="hover:text-white transition">
                  Brass Valves & Spares
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer & Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Service & Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/service-booking" className="hover:text-white transition">
                  Book Technician Service
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  Track Delivery
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  Referral Rewards
                </Link>
              </li>
              <li>
                <Link to="/notifications" className="hover:text-white transition">
                  Notification Center
                </Link>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">
                  Warranty Registration
                </span>
              </li>
            </ul>
          </div>

          {/* B2B & Dealer Portal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              B2B & Dealership
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/dealer/login" className="text-cyan-400 font-semibold hover:underline">
                  Dealer Portal Login
                </Link>
              </li>
              <li>
                <Link to="/dealer/login?tab=register" className="hover:text-white transition">
                  Apply for Dealership
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white transition">
                  Operations Admin Login
                </Link>
              </li>
              <li className="pt-2">
                <div className="p-3 rounded-lg bg-navy-900 border border-navy-800 text-[11px]">
                  <strong className="text-white block mb-1">Wholesale Inquiries?</strong>
                  <span className="text-slate-400">Call our dedicated B2B desk:</span>
                  <div className="text-water-400 font-bold mt-0.5">+91 80 4920 8800</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Fine Nova Water Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Wholesale Supply</span>
            <span>•</span>
            <span className="font-mono text-cyan-400/80">Razorpay Test Mode Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
