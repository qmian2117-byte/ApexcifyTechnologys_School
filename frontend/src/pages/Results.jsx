import { useState } from 'react';
import { Search, Download, TrendingUp, Award, BarChart2 } from 'lucide-react';
import { mockResults, mockStudents } from '../utils/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';

const gradeColor = { 'A+':'text-emerald-600','A':'text-emerald-600','A-':'text-emerald-600','B+':'text-primary-600','B':'text-primary-600','B-':'text-primary-600','C+':'text-amber-600','C':'text-amber-600','F':'text-red-600' };
const getGradeColor = g => gradeColor[g] || 'text-dark-800';

const gradeDistribution = [
  { grade:'A+/A', count:18 }, { grade:'A-/B+', count:24 }, { grade:'B', count:30 },
  { grade:'B-/C+', count:20 }, { grade:'C', count:12 }, { grade:'Below C', count:6 },
];
const COLORS = ['#059669','#2563eb','#7c3aed','#d97706','#e11d48','#94a3b8'];

export default function Results() {
  const { user } = useAuth();
  const [results, setResults] = useState(mockResults);
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  const myResults = user?.role === 'student'
    ? results.filter(r => r.student === 'Ethan Carter')
    : user?.role === 'parent'
      ? results.filter(r => r.student === 'Ethan Carter')
      : results;

  const filtered = myResults.filter(r => {
    const q = search.toLowerCase();
    return (!q || r.student.toLowerCase().includes(q) || r.exam.toLowerCase().includes(q)) &&
           (!filterSubject || r.subject === filterSubject);
  });

  const subjects = [...new Set(results.map(r => r.subject))];
  const avg = filtered.length ? Math.round(filtered.reduce((a,r) => a + r.percentage, 0) / filtered.length) : 0;
  const highest = filtered.length ? Math.max(...filtered.map(r => r.percentage)) : 0;
  const passed = filtered.filter(r => r.percentage >= 50).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Results & Grades</h1>
          <p className="section-sub">Exam performance and academic records</p>
        </div>
        <button className="btn-secondary"><Download size={15} /> Export Results</button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label:'Avg Score',    value:`${avg}%`,          icon:BarChart2,  color:'from-primary-500 to-primary-700' },
          { label:'Highest',      value:`${highest}%`,      icon:TrendingUp, color:'from-emerald-500 to-emerald-700' },
          { label:'Pass Count',   value:`${passed}/${filtered.length}`, icon:Award, color:'from-purple-500 to-purple-700' },
          { label:'Pass Rate',    value:`${filtered.length ? Math.round(passed/filtered.length*100) : 0}%`, icon:Award, color:'from-amber-500 to-amber-700' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon bg-gradient-to-br ${s.color}`}><s.icon size={20} className="text-white"/></div>
            <div><div className="text-xl font-black text-dark-900">{s.value}</div><div className="text-xs text-dark-500">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Grade Distribution chart */}
        <div className="card">
          <h3 className="font-bold text-dark-800 mb-5">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={gradeDistribution} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="grade" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
              <Bar dataKey="count" radius={[4,4,0,0]} name="Students">
                {gradeDistribution.map((_,i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Results Table */}
        <div className="table-wrapper xl:col-span-2">
          <div className="table-header flex-wrap gap-3">
            <h3 className="font-bold text-dark-800">Exam Results</h3>
            <div className="flex gap-2 flex-wrap">
              <div className="search-bar w-44">
                <Search size={14} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." />
              </div>
              <select className="input w-36 text-xs" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
                <option value="">All Subjects</option>
                {subjects.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <table>
            <thead><tr>
              {user?.role !== 'student' && user?.role !== 'parent' && <th>Student</th>}
              <th>Exam</th><th>Subject</th><th>Marks</th><th>Score</th><th>Grade</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-dark-400">No results found</td></tr>
              ) : filtered.map(r => (
                <tr key={r._id}>
                  {user?.role !== 'student' && user?.role !== 'parent' && (
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center"><span className="text-primary-700 text-xs font-bold">{r.student[0]}</span></div>
                        <span className="font-medium text-dark-800 text-sm">{r.student}</span>
                      </div>
                    </td>
                  )}
                  <td className="font-medium text-dark-800 text-sm">{r.exam}</td>
                  <td><span className="badge-gray">{r.subject}</span></td>
                  <td className="text-dark-600">{r.marks}/{r.total}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar w-16">
                        <div className={`progress-fill ${r.percentage>=80?'bg-emerald-500':r.percentage>=60?'bg-primary-500':'bg-amber-500'}`} style={{ width:`${r.percentage}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{r.percentage}%</span>
                    </div>
                  </td>
                  <td><span className={`text-base font-black ${getGradeColor(r.grade)}`}>{r.grade}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
