import React, { useState, useEffect } from 'react';
import { StorageAdapter } from '../../services/storageAdapter';
import { ServiceBooking, ServiceStatus } from '../../types';
import { 
  Wrench, 
  Search, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  CheckCircle2, 
  Edit, 
  X,
  ExternalLink
} from 'lucide-react';

export const AdminServices: React.FC = () => {
  const [services, setServices] = useState<ServiceBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  // Assign modal state
  const [editingService, setEditingService] = useState<ServiceBooking | null>(null);
  const [techName, setTechName] = useState('Ramesh Kumar (Certified Technician #418)');
  const [techPhone, setTechPhone] = useState('+91 98450 12345');
  const [newStatus, setNewStatus] = useState<ServiceStatus>('Assigned');
  const [notes, setNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchServices = async () => {
    const list = await StorageAdapter.getServices();
    setServices(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenAssign = (srv: ServiceBooking) => {
    setEditingService(srv);
    setTechName(srv.technicianName || 'Ramesh Kumar (Certified Technician #418)');
    setTechPhone(srv.technicianPhone || '+91 98450 12345');
    setNewStatus(srv.status === 'Scheduled' ? 'Assigned' : srv.status);
    setNotes(srv.resolutionNotes || '');
  };

  const handleSaveAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setIsUpdating(true);
    try {
      await StorageAdapter.updateServiceStatus(
        editingService.id,
        newStatus,
        techName.trim(),
        techPhone.trim(),
        notes.trim()
      );
      await fetchServices();
      setEditingService(null);
    } catch (err) {
      alert('Failed to update service technician assignment');
    } finally {
      setIsUpdating(false);
    }
  };

  const filtered = services.filter((s) => {
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        s.bookingNumber.toLowerCase().includes(q) ||
        s.customerName.toLowerCase().includes(q) ||
        s.serviceType.toLowerCase().includes(q) ||
        s.productModel.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white flex items-center gap-2">
            <Wrench className="w-6 h-6 text-purple-600" />
            <span>Service Requests & Technician Dispatch</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Assign verified technicians, update appointment statuses, and track GPS service locations.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by ticket ID, customer, equipment, or service type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto">
          {['all', 'Scheduled', 'Assigned', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition shrink-0 ${
                statusFilter === st
                  ? 'bg-purple-600 text-white'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-navy-800 text-slate-500 border-b border-slate-200 dark:border-navy-700">
              <tr>
                <th className="py-3 px-4">Ticket & Date</th>
                <th className="py-3 px-4">Customer & Phone</th>
                <th className="py-3 px-4">Equipment & Issue</th>
                <th className="py-3 px-4">Address / Coordinates</th>
                <th className="py-3 px-4">Status & Technician</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {filtered.map((srv) => (
                <tr key={srv.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                  <td className="py-3.5 px-4 font-medium">
                    <span className="font-mono font-bold text-water-600 dark:text-cyan-400 block">
                      {srv.bookingNumber}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{srv.preferredDate}</span>
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-charcoal-500 dark:text-white">
                      {srv.customerName}
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {srv.customerPhone}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-bold text-charcoal-500 dark:text-white block">
                      {srv.serviceType}
                    </span>
                    <span className="text-[10px] text-slate-400 block truncate max-w-xs">
                      {srv.productModel}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-[11px]">
                    <span className="block text-slate-600 dark:text-slate-300 truncate max-w-xs">
                      {srv.address.street}, {srv.address.city}
                    </span>
                    {srv.address.lat && srv.address.lng && (
                      <a
                        href={`https://www.openstreetmap.org/?mlat=${srv.address.lat}&mlon=${srv.address.lng}#map=16/${srv.address.lat}/${srv.address.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-water-600 dark:text-cyan-400 hover:underline font-mono"
                      >
                        <MapPin className="w-2.5 h-2.5" />
                        <span>View OSM Pin ({srv.address.lat.toFixed(3)}, {srv.address.lng.toFixed(3)})</span>
                      </a>
                    )}
                  </td>

                  <td className="py-3.5 px-4 space-y-0.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                        srv.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : srv.status === 'Assigned'
                          ? 'bg-sky-100 text-sky-800 border-sky-300'
                          : 'bg-amber-100 text-amber-800 border-amber-300'
                      }`}
                    >
                      {srv.status}
                    </span>
                    {srv.technicianName && (
                      <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {srv.technicianName}
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenAssign(srv)}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs font-bold transition flex items-center gap-1 ml-auto"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Dispatch</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dispatch Technician Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-md w-full border border-slate-200 dark:border-navy-700 shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div>
                <h3 className="text-base font-bold text-charcoal-500 dark:text-white">
                  Technician Dispatch
                </h3>
                <span className="text-xs font-mono text-water-600 dark:text-cyan-400">
                  {editingService.bookingNumber}
                </span>
              </div>
              <button onClick={() => setEditingService(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveAssignment} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Assign Certified Technician Name *
                </label>
                <input
                  type="text"
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Technician Direct Mobile Number *
                </label>
                <input
                  type="tel"
                  value={techPhone}
                  onChange={(e) => setTechPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-mono"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Status *
                </label>
                <select
                  value={newStatus}
                  onChange={(e: any) => setNewStatus(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Technician Work Notes / Parts Used
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Replaced 10-inch CTO carbon block, membrane TDS tested at 28 ppm."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                ></textarea>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition"
                >
                  {isUpdating ? 'Assigning...' : 'Dispatch Technician'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
