import { BookOpen, Users, ClipboardCheck, FileText, CalendarCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { mockStudents, mockExams, mockMaterials, mockAttendance } from '../../utils/mockData';

const COLORS = ['#2563eb','#7c3aed','#059669','#d97706','#0891b2'];

const subjectScores = [
  { sub: 'Math',    avg: 82 }, { sub: 'Science', avg: 76 },
  { sub: 'English', avg: 89 }, { sub: 'History',  avg: 71 },
];

export default function TeacherDashboard() {
  const myStudents = mockStudents.filter(s => s.class === '10-A');
  const upcoming   = mockExams.filter(e => e.status === 'upcoming');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title text-2xl">Teacher Dashboard</h1>
        <p className="section-sub">Welcome back, Dr. Sarah Lee — Mathematics · Class 10-A</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { icon: Users,        label: 'My Students',    value: 32,    color: 'bg-gradient-to-br from-primary-500 to-primary-700' },
          { icon: BookOpen,     label: 'Active Classes',  value: 2,     color: 'bg-gradient-to-br from-purple-500 to-purple-700' },
          { icon: ClipboardCheck, label: 'Attendance Today', value: '28/32', color: 'bg-gradient-to-br from-emerald-500 to-emerald-700' },
          { icon: FileText,     label: 'Upcoming Exams',  value: upcoming.length, color: 'bg-gradient-to-br from-amber-500 to-amber-700' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.color}`}><s.icon size={22} className="text-white" /></div>
            <div><div className="text-2xl font-black text-dark-900">{s.value}</div><div className="text-sm text-dark-500">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Class Performance */}
        <div className="card xl:col-span-2">
          <h3 className="font-bold text-dark-800 mb-6">Class 10-A – Subject Performance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={subjectScores} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="sub" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={[50,100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
              <Bar dataKey="avg" radius={[6,6,0,0]} name="Avg Score">
                {subjectScores.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Exams */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Upcoming Exams</h3>
          <div className="space-y-3">
            {upcoming.map(e => (
              <div key={e._id} className="p-3 bg-primary-50 rounded-xl border border-primary-100">
                <div className="font-semibold text-dark-800 text-sm">{e.title}</div>
                <div className="text-xs text-dark-500 mt-1">📅 {e.date} · {e.class} · {e.total} marks</div>
                <span className={`badge mt-2 ${e.type === 'final' ? 'badge-red' : e.type === 'midterm' ? 'badge-amber' : 'badge-blue'}`}>{e.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Student list + Materials */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="table-wrapper">
          <div className="table-header">
            <h3 className="font-bold text-dark-800">My Students – 10-A</h3>
            <a href="/students" className="text-primary-600 text-sm font-semibold hover:underline">View all →</a>
          </div>
          <table>
            <thead><tr><th>Name</th><th>Roll No</th><th>Attendance</th><th>GPA</th></tr></thead>
            <tbody>
              {myStudents.map(s => (
                <tr key={s._id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                        <span className="text-white text-[10px] font-bold">{s.name[0]}</span>
                      </div>
                      <span className="font-medium text-dark-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="text-dark-500 text-xs">{s.rollNo}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar w-14">
                        <div className="progress-fill bg-primary-500" style={{ width: `${s.attendance}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{s.attendance}%</span>
                    </div>
                  </td>
                  <td><span className="font-bold text-dark-800">{s.gpa}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3 className="font-bold text-dark-800 mb-4">Recent Materials Uploaded</h3>
          <div className="space-y-3">
            {mockMaterials.slice(0,4).map(m => (
              <div key={m._id} className="flex items-center gap-3 p-3 bg-dark-50 rounded-xl hover:bg-primary-50 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">{m.type}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-dark-800 truncate">{m.title}</div>
                  <div className="text-xs text-dark-400">{m.subject} · {m.size} · {m.downloads} downloads</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
