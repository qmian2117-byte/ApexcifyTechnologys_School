import { Users, BookOpen, GraduationCap, DollarSign, TrendingUp, AlertCircle, UserCheck, CalendarCheck } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  mockAdminStats, mockAttendanceChart, mockFeeChart,
  mockStudents, mockNotifications, mockFees
} from '../../utils/mockData';

const StatCard = ({ icon: Icon, label, value, sub, color, trend }) => (
  <div className="stat-card">
    <div className={`stat-icon ${color}`}>
      <Icon size={22} className="text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-2xl font-black text-dark-900">{value}</div>
      <div className="text-sm text-dark-500 font-medium">{label}</div>
      {sub && <div className="text-xs text-emerald-600 font-semibold mt-0.5">{sub}</div>}
    </div>
  </div>
);

const COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706'];

const subjectData = [
  { name: 'Math',    score: 82 },
  { name: 'Science', score: 76 },
  { name: 'English', score: 89 },
  { name: 'History', score: 71 },
  { name: 'CS',      score: 94 },
];

const genderData = [
  { name: 'Male', value: 54 },
  { name: 'Female', value: 46 },
];

export default function AdminDashboard() {
  const s = mockAdminStats;
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="section-title text-2xl">Admin Dashboard</h1>
        <p className="section-sub">Overview of your school's performance and activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Users}        label="Total Students"  value={s.totalStudents} sub="↑ 8 new this month"  color="bg-gradient-to-br from-primary-500 to-primary-700" />
        <StatCard icon={UserCheck}    label="Total Teachers"  value={s.totalTeachers} sub="All active"          color="bg-gradient-to-br from-purple-500 to-purple-700" />
        <StatCard icon={GraduationCap} label="Active Classes"  value={s.totalClasses}  sub="Across 5 grades"    color="bg-gradient-to-br from-emerald-500 to-emerald-700" />
        <StatCard icon={DollarSign}   label="Monthly Revenue" value={`$${(s.totalRevenue/1000).toFixed(0)}k`} sub="↑ 12% vs last month" color="bg-gradient-to-br from-amber-500 to-amber-700" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={CalendarCheck} label="Attendance Rate"  value={`${s.attendanceRate}%`} sub="↑ 2.1% this week"   color="bg-gradient-to-br from-cyan-500 to-cyan-700" />
        <StatCard icon={TrendingUp}    label="Pass Rate"        value={`${s.passRate}%`}       sub="Excellent standing" color="bg-gradient-to-br from-rose-500 to-rose-700" />
        <StatCard icon={DollarSign}    label="Pending Fees"     value={`$${(s.pendingFees/1000).toFixed(1)}k`} sub="3 overdue"            color="bg-gradient-to-br from-orange-500 to-orange-700" />
        <StatCard icon={BookOpen}      label="New Admissions"   value={s.newAdmissions} sub="This month"          color="bg-gradient-to-br from-indigo-500 to-indigo-700" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Attendance Chart */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-dark-800">Attendance Trends</h3>
              <p className="text-xs text-dark-400 mt-0.5">Last 6 months overview</p>
            </div>
            <span className="badge-green">Active</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockAttendanceChart}>
              <defs>
                <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="present" stroke="#2563eb" strokeWidth={2.5} fill="url(#colorPresent)" name="Present %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-6">Student Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={4}>
                {genderData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-dark-600">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {genderData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-sm text-dark-600">{d.name}</span>
                </div>
                <span className="text-sm font-bold text-dark-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee + Subject Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-6">Fee Collection</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockFeeChart} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, '']} contentStyle={{ borderRadius: 12, border: 'none' }} />
              <Bar dataKey="collected" fill="#2563eb" radius={[4,4,0,0]} name="Collected" />
              <Bar dataKey="pending"   fill="#fbbf24" radius={[4,4,0,0]} name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-bold text-dark-800 mb-6">Average Scores by Subject</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={subjectData} layout="vertical" barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0,100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={55} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
              <Bar dataKey="score" radius={[0,4,4,0]} name="Avg Score">
                {subjectData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Students + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="table-wrapper">
          <div className="table-header">
            <h3 className="font-bold text-dark-800">Recent Students</h3>
            <a href="/students" className="text-primary-600 text-sm font-semibold hover:underline">View all →</a>
          </div>
          <table>
            <thead><tr>
              <th>Student</th><th>Class</th><th>Attendance</th><th>GPA</th><th>Status</th>
            </tr></thead>
            <tbody>
              {mockStudents.slice(0,5).map(s => (
                <tr key={s._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{s.name[0]}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-dark-800">{s.name}</div>
                        <div className="text-xs text-dark-400">{s.rollNo}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge-blue">{s.class}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar w-16">
                        <div className="progress-fill bg-primary-500" style={{ width: `${s.attendance}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{s.attendance}%</span>
                    </div>
                  </td>
                  <td><span className="font-bold text-dark-800">{s.gpa}</span></td>
                  <td>
                    <span className={s.status === 'active' ? 'badge-green' : 'badge-red'}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-dark-800">Recent Alerts</h3>
            <a href="/notifications" className="text-primary-600 text-sm font-semibold hover:underline">View all →</a>
          </div>
          <div className="space-y-3">
            {mockNotifications.map(n => (
              <div key={n._id} className={`flex gap-3 p-3.5 rounded-xl border transition-colors ${n.read ? 'bg-dark-50 border-dark-100' : 'bg-primary-50 border-primary-100'}`}>
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  n.type === 'warning' ? 'bg-amber-500' : n.type === 'success' ? 'bg-emerald-500' : 'bg-primary-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-dark-700">{n.message}</p>
                  <p className="text-xs text-dark-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="w-2 h-2 bg-primary-600 rounded-full mt-1.5 flex-shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
