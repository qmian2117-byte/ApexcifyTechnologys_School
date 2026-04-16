import { Clock } from 'lucide-react';
import { mockTimetable } from '../utils/mockData';

const PERIODS = ['8:00–8:45', '8:50–9:35', '9:40–10:25', '10:40–11:25', '11:30–12:15'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const subjectColors = {
  Math:    'bg-primary-100 text-primary-700 border-primary-200',
  English: 'bg-purple-100 text-purple-700 border-purple-200',
  Science: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  History: 'bg-amber-100 text-amber-700 border-amber-200',
  PE:      'bg-rose-100 text-rose-700 border-rose-200',
  Art:     'bg-pink-100 text-pink-700 border-pink-200',
  CS:      'bg-cyan-100 text-cyan-700 border-cyan-200',
  Music:   'bg-indigo-100 text-indigo-700 border-indigo-200',
  Geography: 'bg-teal-100 text-teal-700 border-teal-200',
  Chemistry: 'bg-orange-100 text-orange-700 border-orange-200',
  Biology:   'bg-lime-100 text-lime-700 border-lime-200',
};

const today = DAYS[new Date().getDay() - 1] || 'Monday';

export default function Timetable() {
  const schedule = mockTimetable['10-A'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title text-2xl">Timetable</h1>
        <p className="section-sub">Weekly class schedule for Class 10-A</p>
      </div>

      {/* Today's Schedule */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-800 border-0 text-white">
        <div className="flex items-center gap-3 mb-5">
          <Clock size={20} className="text-primary-200" />
          <h3 className="font-bold text-lg">Today's Schedule — {today}</h3>
        </div>
        <div className="flex gap-3 overflow-x-auto scrollbar-none pb-2">
          {(schedule[today] || schedule['Monday']).map((sub, i) => (
            <div key={i} className="flex-shrink-0 bg-white/15 backdrop-blur-sm rounded-2xl p-4 min-w-[120px] border border-white/10 hover:bg-white/20 transition-colors">
              <div className="text-xs text-primary-200 font-medium mb-1">Period {i+1}</div>
              <div className="text-white font-bold">{sub}</div>
              <div className="text-primary-200 text-xs mt-1.5">{PERIODS[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Weekly Timetable */}
      <div className="card p-0 overflow-hidden">
        <div className="table-header">
          <h3 className="font-bold text-dark-800">Weekly Schedule</h3>
          <span className="badge-blue">Class 10-A</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[700px]">
            <thead>
              <tr>
                <th className="w-24">Day / Period</th>
                {PERIODS.map((p, i) => (
                  <th key={i}>
                    <div className="font-semibold text-dark-700">Period {i+1}</div>
                    <div className="text-[10px] text-dark-400 font-normal">{p}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map(day => (
                <tr key={day} className={day===today?'bg-primary-50/60':''}>
                  <td>
                    <div className={`font-bold text-sm ${day===today?'text-primary-600':''}`}>{day}</div>
                    {day===today && <span className="badge-blue text-[9px] mt-0.5">Today</span>}
                  </td>
                  {(schedule[day] || []).map((sub, i) => (
                    <td key={i}>
                      <div className={`px-2.5 py-2 rounded-xl text-xs font-semibold text-center border ${subjectColors[sub] || 'bg-dark-100 text-dark-600 border-dark-200'}`}>
                        {sub}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Break Times */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card bg-amber-50 border-amber-200">
          <h3 className="font-bold text-amber-800 mb-3">⏰ Break Times</h3>
          <div className="space-y-2 text-sm">
            {[
              ['Short Break', '10:25 – 10:40 AM', '15 min'],
              ['Lunch Break', '12:15 – 1:00 PM',  '45 min'],
            ].map(([name, time, dur]) => (
              <div key={name} className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-amber-100">
                <div>
                  <div className="font-semibold text-dark-800">{name}</div>
                  <div className="text-xs text-dark-400">{time}</div>
                </div>
                <span className="badge-amber">{dur}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card bg-primary-50 border-primary-200">
          <h3 className="font-bold text-primary-800 mb-3">📚 Subject Legend</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(subjectColors).filter(([,v])=>v).map(([sub,cls])=>(
              <span key={sub} className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${cls}`}>{sub}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
