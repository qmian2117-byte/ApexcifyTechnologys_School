import { CalendarCheck, TrendingUp, CreditCard, Bell } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockResults, mockFees, mockExams, mockNotifications, mockAttendanceChart } from '../../utils/mockData';

const childAttendance = mockAttendanceChart.map(d => ({ ...d, value: d.present }));

export default function ParentDashboard() {
  const childResults = mockResults.filter(r => r.student === 'Ethan Carter');
  const childFee     = mockFees.find(f => f.student === 'Ethan Carter');
  const upcoming     = mockExams.filter(e => e.status === 'upcoming').slice(0,3);
  const unread       = mockNotifications.filter(n => !n.read);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-800 text-white border-0">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <span className="text-3xl font-black">E</span>
          </div>
          <div>
            <div className="text-sm text-primary-200 font-medium">Monitoring</div>
            <div className="text-2xl font-black">Ethan Carter</div>
            <div className="text-primary-200 text-sm mt-0.5">Class 10-A · Roll No: STU-001</div>
          </div>
          <div className="ml-auto text-right hidden sm:block">
            <div className="text-primary-200 text-sm">Academic Year</div>
            <div className="text-xl font-bold">2025–2026</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { icon: CalendarCheck, label: 'Attendance',  value: '92%',   sub: 'Above average', color: 'bg-gradient-to-br from-primary-500 to-primary-700' },
          { icon: TrendingUp,    label: 'GPA',         value: '3.8',   sub: 'Top 15%',       color: 'bg-gradient-to-br from-purple-500 to-purple-700' },
          { icon: CreditCard,    label: 'Fee Status',  value: 'Paid',  sub: 'March 2026',    color: 'bg-gradient-to-br from-emerald-500 to-emerald-700' },
          { icon: Bell,          label: 'New Alerts',  value: unread.length, sub: 'Unread', color: 'bg-gradient-to-br from-amber-500 to-amber-700' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.color}`}><s.icon size={22} className="text-white" /></div>
            <div>
              <div className="text-2xl font-black text-dark-900">{s.value}</div>
              <div className="text-sm text-dark-500">{s.label}</div>
              <div className="text-xs text-emerald-600 font-semibold mt-0.5">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-5">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={childAttendance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={[70,100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
              <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 4 }} name="Present %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Results */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Child's Exam Results</h3>
          <div className="space-y-3">
            {childResults.map(r => (
              <div key={r._id} className="flex items-center justify-between p-3.5 bg-dark-50 rounded-xl hover:bg-primary-50 transition-colors">
                <div>
                  <div className="font-semibold text-dark-800 text-sm">{r.exam}</div>
                  <div className="text-xs text-dark-400 mt-0.5">{r.subject} · Scored {r.marks}/{r.total}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="progress-bar w-20">
                    <div className={`progress-fill ${r.percentage >= 80 ? 'bg-emerald-500' : r.percentage >= 60 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${r.percentage}%` }} />
                  </div>
                  <span className={`text-lg font-black w-8 text-right ${r.percentage >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>{r.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming + Notifications */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Upcoming Exams</h3>
          <div className="space-y-3">
            {upcoming.map(e => (
              <div key={e._id} className="flex items-center gap-4 p-3.5 border border-dark-100 rounded-xl hover:border-primary-300 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex flex-col items-center justify-center flex-shrink-0">
                  <div className="text-[10px] text-primary-500 font-bold uppercase">{e.date.split('-')[1]}/{e.date.split('-')[2]}</div>
                </div>
                <div>
                  <div className="font-semibold text-dark-800 text-sm">{e.title}</div>
                  <div className="text-xs text-dark-400 mt-0.5">{e.subject} · {e.total} marks</div>
                </div>
                <span className={`badge ml-auto ${e.type === 'final' ? 'badge-red' : 'badge-blue'}`}>{e.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">School Notifications</h3>
          <div className="space-y-3">
            {mockNotifications.map(n => (
              <div key={n._id} className={`p-3.5 rounded-xl border ${n.read ? 'bg-dark-50 border-dark-100' : 'bg-primary-50 border-primary-100'}`}>
                <p className="text-sm text-dark-700">{n.message}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-dark-400">{n.time}</span>
                  {!n.read && <span className="badge-blue">New</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
