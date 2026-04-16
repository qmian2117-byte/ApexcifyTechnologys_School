import { useState } from 'react';
import { Bell, Info, CheckCircle, AlertTriangle, Check, Trash2, BellOff } from 'lucide-react';
import { mockNotifications } from '../utils/mockData';
import toast from 'react-hot-toast';

const typeConfig = {
  info:    { icon: Info,          color: 'text-primary-600',  bg: 'bg-primary-50  border-primary-100' },
  success: { icon: CheckCircle,   color: 'text-emerald-600',  bg: 'bg-emerald-50  border-emerald-100' },
  warning: { icon: AlertTriangle, color: 'text-amber-600',    bg: 'bg-amber-50    border-amber-100' },
};

export default function Notifications() {
  const [notes, setNotes] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');

  const filtered = notes.filter(n => filter==='all' || (filter==='unread' && !n.read) || (filter===n.type));

  const markRead = (id) => setNotes(p => p.map(n => n._id===id ? {...n, read:true} : n));
  const markAllRead = () => { setNotes(p => p.map(n=>({...n,read:true}))); toast.success('All marked as read'); };
  const remove = (id) => { setNotes(p => p.filter(n=>n._id!==id)); toast.success('Notification removed'); };

  const unreadCount = notes.filter(n=>!n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Notifications</h1>
          <p className="section-sub">{unreadCount} unread notifications</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary">
            <Check size={15}/> Mark All Read
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key:'all',     label:'All',     count: notes.length },
          { key:'unread',  label:'Unread',  count: unreadCount },
          { key:'info',    label:'Info',    count: notes.filter(n=>n.type==='info').length },
          { key:'warning', label:'Warning', count: notes.filter(n=>n.type==='warning').length },
          { key:'success', label:'Success', count: notes.filter(n=>n.type==='success').length },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter===tab.key?'bg-primary-600 text-white shadow-glow':'bg-white text-dark-600 border border-dark-200 hover:bg-dark-50'}`}
          >
            {tab.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs font-bold ${filter===tab.key?'bg-white/20':'bg-dark-100'}`}>{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div className="space-y-3 max-w-3xl">
        {filtered.length === 0 && (
          <div className="card py-16 text-center text-dark-400">
            <BellOff size={40} className="mx-auto mb-3 opacity-30"/>
            <p>No notifications</p>
          </div>
        )}
        {filtered.map(n => {
          const cfg = typeConfig[n.type] || typeConfig.info;
          const Icon = cfg.icon;
          return (
            <div
              key={n._id}
              className={`card p-4 flex items-start gap-4 border-2 transition-all duration-200 hover:shadow-card-hover ${n.read ? 'border-dark-100' : cfg.bg}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.read?'bg-dark-100':'bg-white shadow-sm'}`}>
                <Icon size={18} className={n.read?'text-dark-400':cfg.color}/>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${n.read?'text-dark-500':'text-dark-800 font-medium'}`}>{n.message}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-dark-400">{n.time}</span>
                  {!n.read && <span className="badge-blue">New</span>}
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                {!n.read && (
                  <button onClick={() => markRead(n._id)} className="btn-icon text-dark-400 hover:text-emerald-600" title="Mark as read">
                    <Check size={15}/>
                  </button>
                )}
                <button onClick={() => remove(n._id)} className="btn-icon text-dark-400 hover:text-red-600" title="Delete">
                  <Trash2 size={15}/>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
