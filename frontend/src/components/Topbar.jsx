import { Bell, Search, Menu, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { mockNotifications } from '../utils/mockData';

const roleColors = {
  admin:   'bg-gradient-to-br from-primary-500 to-primary-700',
  teacher: 'bg-gradient-to-br from-purple-500 to-purple-700',
  student: 'bg-gradient-to-br from-emerald-500 to-emerald-700',
  parent:  'bg-gradient-to-br from-amber-500 to-amber-700',
};

const greetings = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function Topbar({ onMenuToggle }) {
  const { user } = useAuth();
  const unread = mockNotifications.filter(n => !n.read).length;

  return (
    <header className="h-16 bg-white border-b border-dark-100 flex items-center px-6 gap-4 sticky top-0 z-30 shadow-sm">
      {/* Mobile menu */}
      <button onClick={onMenuToggle} className="btn-icon lg:hidden">
        <Menu size={20} className="text-dark-600" />
      </button>

      {/* Search */}
      <div className="search-bar flex-1 max-w-md hidden sm:flex">
        <Search size={16} className="text-dark-400 flex-shrink-0" />
        <input placeholder="Search students, classes, exams..." />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Notifications */}
        <Link to="/notifications" className="btn-icon relative">
          <Bell size={20} className="text-dark-600" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </Link>

        {/* Greeting + Avatar */}
        <div className="flex items-center gap-3 pl-3 border-l border-dark-100">
          <div className="hidden md:block text-right">
            <div className="text-xs text-dark-400">{greetings()},</div>
            <div className="text-sm font-semibold text-dark-800">{user?.name?.split(' ')[0]}</div>
          </div>
          <div className={`w-9 h-9 rounded-full ${roleColors[user?.role]} flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity`}>
            <span className="text-white text-sm font-bold">{user?.name?.[0]}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
