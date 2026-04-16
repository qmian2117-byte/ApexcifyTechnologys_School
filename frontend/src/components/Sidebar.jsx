import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import {
  LayoutDashboard, Users, BookOpen, ClipboardCheck, FileText,
  CreditCard, FolderOpen, Calendar, Bell, Settings, LogOut,
  GraduationCap, ChevronLeft, ChevronRight, School, UserCheck,
  BarChart2, MessageSquare
} from 'lucide-react';

const navItems = {
  admin: [
    { label: 'Dashboard',    icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Students',     icon: Users,           path: '/students' },
    { label: 'Teachers',     icon: UserCheck,       path: '/teachers' },
    { label: 'Classes',      icon: School,          path: '/classes' },
    { label: 'Attendance',   icon: ClipboardCheck,  path: '/attendance' },
    { label: 'Exams',        icon: FileText,        path: '/exams' },
    { label: 'Results',      icon: BarChart2,       path: '/results' },
    { label: 'Fees',         icon: CreditCard,      path: '/fees' },
    { label: 'Materials',    icon: FolderOpen,      path: '/materials' },
    { label: 'Timetable',    icon: Calendar,        path: '/timetable' },
    { label: 'Notifications',icon: Bell,            path: '/notifications' },
    { label: 'Settings',     icon: Settings,        path: '/settings' },
  ],
  teacher: [
    { label: 'Dashboard',    icon: LayoutDashboard, path: '/dashboard' },
    { label: 'My Classes',   icon: School,          path: '/classes' },
    { label: 'Attendance',   icon: ClipboardCheck,  path: '/attendance' },
    { label: 'Exams',        icon: FileText,        path: '/exams' },
    { label: 'Results',      icon: BarChart2,       path: '/results' },
    { label: 'Materials',    icon: FolderOpen,      path: '/materials' },
    { label: 'Timetable',    icon: Calendar,        path: '/timetable' },
    { label: 'Notifications',icon: Bell,            path: '/notifications' },
    { label: 'Settings',     icon: Settings,        path: '/settings' },
  ],
  student: [
    { label: 'Dashboard',    icon: LayoutDashboard, path: '/dashboard' },
    { label: 'My Courses',   icon: BookOpen,        path: '/classes' },
    { label: 'Attendance',   icon: ClipboardCheck,  path: '/attendance' },
    { label: 'Exams',        icon: FileText,        path: '/exams' },
    { label: 'Results',      icon: BarChart2,       path: '/results' },
    { label: 'Fees',         icon: CreditCard,      path: '/fees' },
    { label: 'Materials',    icon: FolderOpen,      path: '/materials' },
    { label: 'Timetable',    icon: Calendar,        path: '/timetable' },
    { label: 'Notifications',icon: Bell,            path: '/notifications' },
  ],
  parent: [
    { label: 'Dashboard',    icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Attendance',   icon: ClipboardCheck,  path: '/attendance' },
    { label: 'Results',      icon: BarChart2,       path: '/results' },
    { label: 'Fees',         icon: CreditCard,      path: '/fees' },
    { label: 'Timetable',    icon: Calendar,        path: '/timetable' },
    { label: 'Notifications',icon: Bell,            path: '/notifications' },
    { label: 'Messages',     icon: MessageSquare,   path: '/notifications' },
  ],
};

const roleColors = {
  admin:   'bg-primary-600',
  teacher: 'bg-accent-purple',
  student: 'bg-accent-green',
  parent:  'bg-accent-amber',
};

const roleLabels = {
  admin: 'Administrator', teacher: 'Teacher', student: 'Student', parent: 'Parent',
};

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const items = navItems[user?.role] || [];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className={`sidebar ${collapsed ? 'w-[72px]' : 'w-[260px]'}`} style={{ width: collapsed ? 72 : 260 }}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0 shadow-glow">
          <GraduationCap size={20} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="font-bold text-white text-sm leading-tight">EduManage</div>
            <div className="text-[10px] text-dark-400 font-medium">School Management</div>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto scrollbar-none px-3 py-4 space-y-1">
        {items.map(({ label, icon: Icon, path }) => {
          const active = location.pathname === path;
          return (
            <Link
              key={path + label}
              to={path}
              title={collapsed ? label : ''}
              className={`sidebar-link ${active ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      {!collapsed && (
        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 mb-3">
            <div className={`w-9 h-9 rounded-full ${roleColors[user?.role]} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-sm font-bold">{user?.name?.[0]}</span>
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-semibold truncate">{user?.name}</div>
              <div className="text-dark-400 text-xs truncate">{roleLabels[user?.role]}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <LogOut size={16} /> <span>Log Out</span>
          </button>
        </div>
      )}

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-dark-800 border border-dark-600 rounded-full flex items-center justify-center text-dark-300 hover:text-white transition-colors z-50 shadow-md"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
