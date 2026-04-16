import { useState } from 'react';
import { Check, X, Clock, Search, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { mockStudents, mockAttendance } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const STATUS = { present: { label: 'Present', color: 'badge-green', icon: Check }, absent: { label: 'Absent', color: 'badge-red', icon: X }, late: { label: 'Late', color: 'badge-amber', icon: Clock } };

export default function Attendance() {
  const { user } = useAuth();
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [records, setRecords] = useState({});
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState(false);

  const isTeacherOrAdmin = user?.role === 'admin' || user?.role === 'teacher';
  const classStudents = mockStudents.filter(s => s.class === selectedClass && (!search || s.name.toLowerCase().includes(search.toLowerCase())));

  const mark = (id, status) => {
    setRecords(p => ({ ...p, [id]: status }));
    setSaved(false);
  };

  const markAll = (status) => {
    const all = {};
    classStudents.forEach(s => { all[s._id] = status; });
    setRecords(p => ({ ...p, ...all }));
    setSaved(false);
  };

  const handleSave = () => {
    const unmarked = classStudents.filter(s => !records[s._id]);
    if (unmarked.length > 0) { toast.error(`Mark attendance for all ${unmarked.length} remaining students`); return; }
    setSaved(true);
    toast.success('Attendance saved successfully! ✅');
  };

  const presentCount = classStudents.filter(s => records[s._id] === 'present').length;
  const absentCount  = classStudents.filter(s => records[s._id] === 'absent').length;
  const lateCount    = classStudents.filter(s => records[s._id] === 'late').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Attendance</h1>
          <p className="section-sub">Mark and track student attendance</p>
        </div>
        <button className="btn-secondary"><Download size={15} /> Export Report</button>
      </div>

      {/* Controls */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3 items-center">
        <div className="form-group flex-1">
          <label className="label">Date</label>
          <input type="date" className="input" value={date} onChange={e => setDate(e.target.value)} max={today} />
        </div>
        <div className="form-group flex-1">
          <label className="label">Class</label>
          <select className="input" value={selectedClass} onChange={e => { setSelectedClass(e.target.value); setRecords({}); setSaved(false); }}>
            {['10-A','10-B','9-A','9-B','8-A'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="label">Search Student</label>
          <div className="search-bar">
            <Search size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Present', value: presentCount, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
          { label: 'Absent',  value: absentCount,  color: 'text-red-600',     bg: 'bg-red-50 border-red-200' },
          { label: 'Late',    value: lateCount,    color: 'text-amber-600',   bg: 'bg-amber-50 border-amber-200' },
        ].map(s => (
          <div key={s.label} className={`card text-center border-2 ${s.bg} py-5`}>
            <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-sm text-dark-600 font-medium mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Attendance Sheet */}
      <div className="table-wrapper">
        <div className="table-header">
          <div>
            <h3 className="font-bold text-dark-800">Class {selectedClass} · {date}</h3>
            <p className="text-xs text-dark-400 mt-0.5">{classStudents.length} students</p>
          </div>
          {isTeacherOrAdmin && (
            <div className="flex gap-2">
              <button onClick={() => markAll('present')} className="btn-success text-xs py-1.5">✓ All Present</button>
              <button onClick={() => markAll('absent')}  className="btn-danger text-xs py-1.5">✗ All Absent</button>
            </div>
          )}
        </div>
        <table>
          <thead><tr>
            <th>#</th><th>Student</th><th>Roll No</th>
            {isTeacherOrAdmin ? <th>Mark Attendance</th> : <th>Status</th>}
          </tr></thead>
          <tbody>
            {classStudents.map((s, i) => {
              const status = records[s._id];
              return (
                <tr key={s._id}>
                  <td className="text-dark-400">{i + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{s.name[0]}</span>
                      </div>
                      <span className="font-semibold text-dark-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="text-dark-400 text-xs">{s.rollNo}</td>
                  <td>
                    {isTeacherOrAdmin ? (
                      <div className="flex gap-2">
                        {['present','absent','late'].map(st => (
                          <button
                            key={st}
                            onClick={() => mark(s._id, st)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                              status===st
                                ? st==='present' ? 'bg-emerald-500 text-white' : st==='absent' ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'
                                : 'bg-dark-100 text-dark-500 hover:bg-dark-200'
                            }`}
                          >
                            {st.charAt(0).toUpperCase() + st.slice(1)}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className={STATUS[status || 'absent']?.color || 'badge-gray'}>
                        {STATUS[status || 'absent']?.label || '—'}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {isTeacherOrAdmin && (
          <div className="p-4 border-t border-dark-100 flex justify-end">
            <button onClick={handleSave} className={`btn-primary ${saved ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}>
              {saved ? '✓ Saved' : 'Save Attendance'}
            </button>
          </div>
        )}
      </div>

      {/* Recent Attendance Log */}
      <div className="table-wrapper">
        <div className="table-header">
          <h3 className="font-bold text-dark-800">Recent Attendance Log</h3>
        </div>
        <table>
          <thead><tr><th>Date</th><th>Student</th><th>Class</th><th>Status</th></tr></thead>
          <tbody>
            {mockAttendance.map((a, i) => (
              <tr key={i}>
                <td>{a.date}</td>
                <td className="font-medium">{a.student}</td>
                <td><span className="badge-blue">{a.class}</span></td>
                <td><span className={STATUS[a.status]?.color || 'badge-gray'}>{STATUS[a.status]?.label}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
