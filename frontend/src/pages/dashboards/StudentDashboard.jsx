import { BookOpen, CalendarCheck, TrendingUp, CreditCard } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { mockResults, mockExams, mockFees, mockMaterials, mockAttendanceChart } from '../../utils/mockData';

const subjectRadar = [
  { sub: 'Math',    score: 82 }, { sub: 'Science', score: 76 },
  { sub: 'English', score: 88 }, { sub: 'History',  score: 95 },
  { sub: 'CS',      score: 91 },
];

export default function StudentDashboard() {
  const myResults  = mockResults.filter(r => r.student === 'Ethan Carter');
  const myFees     = mockFees.filter(f => f.student === 'Ethan Carter');
  const upcoming   = mockExams.filter(e => e.status === 'upcoming');
  const myFee      = myFees[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title text-2xl">Student Dashboard</h1>
        <p className="section-sub">Hi Ethan! Here's your academic overview for this term.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { icon: CalendarCheck, label: 'Attendance',    value: '92%',   sub: 'Above average', color: 'bg-gradient-to-br from-primary-500 to-primary-700' },
          { icon: TrendingUp,    label: 'GPA',           value: '3.8',   sub: 'Top 15%',       color: 'bg-gradient-to-br from-purple-500 to-purple-700' },
          { icon: BookOpen,      label: 'Enrolled Subs', value: '5',     sub: 'Class 10-A',    color: 'bg-gradient-to-br from-emerald-500 to-emerald-700' },
          { icon: CreditCard,    label: 'Fee Status',    value: myFee?.status === 'paid' ? 'Paid' : 'Due', sub: `$${myFee?.amount}`, color: 'bg-gradient-to-br from-amber-500 to-amber-700' },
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

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Radar chart */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={subjectRadar}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis dataKey="sub" tick={{ fontSize: 11, fill: '#64748b' }} />
              <Radar dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Results */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Recent Results</h3>
          <div className="space-y-3">
            {myResults.map(r => (
              <div key={r._id} className="flex items-center justify-between p-3 bg-dark-50 rounded-xl">
                <div>
                  <div className="text-sm font-semibold text-dark-800">{r.exam}</div>
                  <div className="text-xs text-dark-400 mt-0.5">{r.subject} · {r.marks}/{r.total}</div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-black ${r.percentage >= 90 ? 'text-emerald-600' : r.percentage >= 70 ? 'text-primary-600' : 'text-amber-600'}`}>{r.grade}</div>
                  <div className="text-xs text-dark-400">{r.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Exams */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Upcoming Exams</h3>
          <div className="space-y-3">
            {upcoming.slice(0,3).map(e => (
              <div key={e._id} className="p-3 border border-dark-100 rounded-xl hover:border-primary-300 transition-colors">
                <div className="font-semibold text-dark-800 text-sm">{e.title}</div>
                <div className="text-xs text-dark-500 mt-1">📅 {e.date}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-dark-400">{e.total} marks</span>
                  <span className={`badge ${e.type === 'final' ? 'badge-red' : e.type === 'midterm' ? 'badge-amber' : 'badge-blue'}`}>{e.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Materials */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-dark-800">Study Materials</h3>
          <a href="/materials" className="text-primary-600 text-sm font-semibold hover:underline">View all →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {mockMaterials.slice(0,3).map(m => (
            <div key={m._id} className="flex items-center gap-3 p-3 bg-dark-50 rounded-xl hover:bg-primary-50 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">{m.type}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-dark-800 truncate">{m.title}</div>
                <div className="text-xs text-dark-400 mt-0.5">{m.subject} · {m.size}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
