import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { StorageAdapter } from '../services/storageAdapter';
import { MapLocationPicker } from '../components/common/MapLocationPicker';
import { EmailService } from '../services/emailService';
import { ServiceBooking, ServiceType, Address } from '../types';
import { 
  Wrench, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  User, 
  Phone, 
  CheckCircle2, 
  AlertCircle,
  Droplet,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ServiceBookingPage: React.FC = () => {
  const { user } = useAuth();
  const [existingServices, setExistingServices] = useState<ServiceBooking[]>([]);
  const [loading, setLoading] = useState(true);

  // Form Fields
  const defaultAddr = user?.savedAddresses?.[0];
  const [customerName, setCustomerName] = useState(user?.displayName || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+91 98765 43210');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [productModel, setProductModel] = useState('Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier');
  const [serviceType, setServiceType] = useState<ServiceType>('Periodic Maintenance');
  const [preferredDate, setPreferredDate] = useState('2026-12-05');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('10:00 AM - 01:00 PM');
  const [description, setDescription] = useState('');
  const [street, setStreet] = useState(defaultAddr?.street || 'Flat 402, Skyline Residency, Outer Ring Road');
  const [city, setCity] = useState(defaultAddr?.city || 'Bengaluru');
  const [state, setState] = useState(defaultAddr?.state || 'Karnataka');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '560103');
  const [lat, setLat] = useState(defaultAddr?.lat || 12.9279);
  const [lng, setLng] = useState(defaultAddr?.lng || 77.6271);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const refreshServices = async () => {
    if (user) {
      const list = user.role === 'admin'
        ? await StorageAdapter.getServices()
        : await StorageAdapter.getServicesByUserId(user.id);
      setExistingServices(list);
    }
    setLoading(false);
  };

  useEffect(() => {
    refreshServices();
  }, [user]);

  const handleLocationSelected = (loc: { lat: number; lng: number }) => {
    setLat(loc.lat);
    setLng(loc.lng);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !preferredDate) {
      alert('Please fill out the contact information and appointment date.');
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg('');

    const address: Address = {
      id: `addr-srv-${Date.now()}`,
      name: customerName,
      phone: customerPhone,
      street,
      city,
      state,
      pincode,
      lat,
      lng,
    };

    try {
      const created = await StorageAdapter.createServiceBooking({
        userId: user?.id || 'guest-user',
        customerName,
        customerPhone,
        customerEmail,
        productModel,
        serviceType,
        preferredDate,
        preferredTimeSlot,
        description: description || 'Regular servicing requested.',
        address,
      });

      // Email notification attempt
      await EmailService.sendServiceConfirmation({
        bookingNumber: created.bookingNumber,
        customerEmail: created.customerEmail,
        serviceType: created.serviceType,
        preferredDate: created.preferredDate,
      });

      setSuccessMsg(`Service request ${created.bookingNumber} registered successfully!`);
      confetti({ particleCount: 70, spread: 60 });
      await refreshServices();
      setDescription('');
    } catch (err: any) {
      console.error('Error creating service booking', err);
      alert('Failed to register service request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceTypes: ServiceType[] = [
    'Periodic Maintenance',
    'RO Membrane Replacement',
    'Installation',
    'Water Leakage',
    'Low Flow Rate',
    'Taste or Odor Issue',
    'Pump Repair',
  ];

  const timeSlots = [
    '09:00 AM - 12:00 PM (Morning Slot)',
    '10:00 AM - 01:00 PM (Mid-Day Slot)',
    '02:00 PM - 05:00 PM (Afternoon Slot)',
    '05:00 PM - 08:00 PM (Evening Slot)',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-navy-900 to-navy-950 text-white rounded-3xl p-8 sm:p-10 border border-navy-800 shadow-xl relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-water-500/20 text-cyan-300 text-xs font-bold border border-water-500/30">
            <Wrench className="w-3.5 h-3.5" />
            <span>Pan-India Certified Technician Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Water Purifier Service & Repair Booking
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Need genuine membrane replacement, filter descaling, booster pump repair, or installation of your Fine Nova system? Schedule an on-site visit with our OpenStreetMap precision locator.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Interactive Booking Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 space-y-6 shadow-subtle">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <h2 className="text-base font-bold text-navy-500 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-water-500" />
                <span>Book a Doorstep Technician Appointment</span>
              </h2>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                48h SLA Active
              </span>
            </div>

            {successMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span className="font-semibold">{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              
              {/* Product Model Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Purifier Model / Equipment *
                </label>
                <select
                  value={productModel}
                  onChange={(e) => setProductModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                >
                  <option value="Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier">
                    Fine Nova Ultra RO+UV+UF+Alkaline 12L
                  </option>
                  <option value="Fine Nova Under-Sink Compact RO with SUS Faucet">
                    Fine Nova Under-Sink Compact RO
                  </option>
                  <option value="Fine Nova Commercial 50 LPH RO Plant">
                    Fine Nova Commercial 50 LPH Plant
                  </option>
                  <option value="Fine Nova Commercial 100 LPH RO Plant">
                    Fine Nova Commercial 100 LPH Plant
                  </option>
                  <option value="Fine Nova Bottom-Loading 3-Tap Dispenser">
                    Fine Nova Bottom-Loading 3-Tap Dispenser
                  </option>
                  <option value="Fine Nova 100 GPD Booster Pump Replacement">
                    Fine Nova 100 GPD Booster Pump
                  </option>
                  <option value="Other Non-Fine Nova Water Purifier">
                    Other / Generic RO Water Purifier
                  </option>
                </select>
              </div>

              {/* Service Issue Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Service / Issue Type *
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e: any) => setServiceType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  >
                    {serviceTypes.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Preferred Appointment Date *
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                    required
                  />
                </div>
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Preferred Time Slot *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {timeSlots.map((ts) => (
                    <label
                      key={ts}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition ${
                        preferredTimeSlot === ts
                          ? 'border-water-500 bg-water-50 dark:bg-water-950/40 text-water-600 dark:text-cyan-400 font-bold'
                          : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeslot"
                        checked={preferredTimeSlot === ts}
                        onChange={() => setPreferredTimeSlot(ts)}
                      />
                      <span>{ts}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-navy-800">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Phone Number (for SMS & Call Confirmation) *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white font-mono"
                    required
                  />
                </div>
              </div>

              {/* Street Address */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Service Address (Premises / Flat / Apartment) *
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white"
                  required
                />
              </div>

              {/* OpenStreetMap Pinpoint GPS */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-navy-500 dark:text-white mb-2">
                  Pinpoint Exact Technician Location (OpenStreetMap Free GIS):
                </label>
                <MapLocationPicker
                  initialLat={lat}
                  initialLng={lng}
                  onLocationSelected={handleLocationSelected}
                  height="200px"
                />
              </div>

              {/* Issue Description */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Problem Description / Symptoms (Optional)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Tank is not filling, constant beep sound, water taste is bitter..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-water-500/20"
              >
                <Wrench className="w-4 h-4" />
                <span>Confirm Service Appointment</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right: Active Bookings Tracker */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle">
            <h3 className="font-extrabold text-base text-navy-500 dark:text-white border-b border-slate-100 dark:border-navy-800 pb-3 flex items-center justify-between">
              <span>My Service Requests</span>
              <span className="text-xs font-mono font-bold text-slate-400">
                ({existingServices.length})
              </span>
            </h3>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="h-28 rounded-xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
                ))}
              </div>
            ) : existingServices.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400">
                No active service appointments. Fill out the form to request a technician.
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                {existingServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800/80 space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-water-600 dark:text-cyan-400">
                        {srv.bookingNumber}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                          srv.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                            : srv.status === 'Assigned'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-cyan-400'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                        }`}
                      >
                        {srv.status}
                      </span>
                    </div>

                    <div>
                      <strong className="text-charcoal-500 dark:text-white block font-bold">
                        {srv.serviceType}
                      </strong>
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] block">
                        Model: {srv.productModel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-water-500" />
                        <span>{srv.preferredDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-water-500" />
                        <span>{srv.preferredTimeSlot.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* Technician Assigned Block */}
                    {srv.technicianName && (
                      <div className="p-2.5 rounded-lg bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-[11px] space-y-0.5">
                        <span className="text-slate-400 block font-semibold text-[10px] uppercase">
                          Assigned Technician:
                        </span>
                        <div className="font-bold text-charcoal-500 dark:text-white flex items-center gap-1">
                          <User className="w-3 h-3 text-emerald-500" />
                          <span>{srv.technicianName}</span>
                        </div>
                        {srv.technicianPhone && (
                          <div className="text-slate-500 flex items-center gap-1 font-mono">
                            <Phone className="w-3 h-3 text-water-500" />
                            <span>{srv.technicianPhone}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
