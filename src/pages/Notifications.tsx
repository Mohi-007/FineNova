import React, { useState } from 'react';
import { useNotifications } from '../context/NotificationContext';
import { 
  Bell, 
  CheckCheck, 
  Package, 
  Wrench, 
  Store, 
  Sparkles, 
  Info, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Notifications: React.FC = () => {
  const { 
    notifications, 
    markAsRead, 
    markAllAsRead, 
    requestPushPermission, 
    pushStatus 
  } = useNotifications();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [pushRequested, setPushRequested] = useState(false);

  const filtered = notifications.filter((n) => (filter === 'unread' ? !n.read : true));

  const handlePushClick = async () => {
    setPushRequested(true);
    await requestPushPermission();
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Package className="w-4 h-4 text-water-500" />;
      case 'service':
        return <Wrench className="w-4 h-4 text-emerald-500" />;
      case 'dealer':
        return <Store className="w-4 h-4 text-amber-500" />;
      case 'promo':
        return <Sparkles className="w-4 h-4 text-purple-500" />;
      default:
        return <Info className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white flex items-center gap-2.5">
            <Bell className="w-6 h-6 text-water-500" />
            <span>Notification Center</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time notifications for order tracking, service technician visits, and dealer updates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {notifications.some((n) => !n.read) && (
            <button
              onClick={markAllAsRead}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-semibold text-charcoal-500 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-1.5 transition"
            >
              <CheckCheck className="w-3.5 h-3.5 text-water-500" />
              <span>Mark All as Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Browser Push Permission Banner */}
      <div className="p-4 rounded-2xl bg-ice-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <strong className="text-charcoal-500 dark:text-white font-bold block">
            Browser Push Notifications Status: {pushStatus.toUpperCase()}
          </strong>
          <span className="text-slate-500 dark:text-slate-400">
            {pushStatus === 'granted'
              ? 'Push notifications are enabled on this browser.'
              : pushStatus === 'denied'
              ? 'Permission was denied in browser settings. In-app alerts remain fully operational.'
              : 'Enable desktop push alerts for instant technician dispatch and tracking updates.'}
          </span>
        </div>

        {pushStatus !== 'granted' && (
          <button
            onClick={handlePushClick}
            className="px-4 py-2 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs transition shrink-0"
          >
            Enable Push Alerts
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 text-xs">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-xl font-bold transition ${
            filter === 'all'
              ? 'bg-navy-500 text-white'
              : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          All Notifications ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-3 py-1.5 rounded-xl font-bold transition ${
            filter === 'unread'
              ? 'bg-navy-500 text-white'
              : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Unread ({notifications.filter((n) => !n.read).length})
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 divide-y divide-slate-100 dark:divide-navy-800 overflow-hidden shadow-subtle">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No notifications in this view.
          </div>
        ) : (
          filtered.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markAsRead(notif.id)}
              className={`p-4 sm:p-5 flex items-start gap-4 transition cursor-pointer hover:bg-slate-50 dark:hover:bg-navy-800/40 ${
                !notif.read ? 'bg-water-50/30 dark:bg-water-950/20' : ''
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 flex items-center justify-center shrink-0 shadow-sm">
                {getIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-charcoal-500 dark:text-white flex items-center gap-2">
                    <span>{notif.title}</span>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-water-500"></span>
                    )}
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    {new Date(notif.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {notif.message}
                </p>

                {notif.link && (
                  <Link
                    to={notif.link}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-water-600 dark:text-cyan-400 hover:underline pt-1"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
