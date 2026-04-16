import { useState } from 'react';
import { Plus, Calendar, Edit2, Trash2, FileText } from 'lucide-react';
import { mockExams } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const typeColor = { midterm:'badge-amber', quiz:'badge-blue', final:'badge-red', test:'badge-purple' };
const statusColor = { upcoming:'badge-blue', completed:'badge-green' };

export default function Exams() {
  const { user } = useAuth();
  const [exams, setExams] = useState(mockExams);
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ title:'', subject:'', class:'10-A', date:'', total:100, type:'quiz' });

  const isAdmin = user?.role === 'admin' || user?.role === 'teacher';

  const filtered = exams.filter(e => filter === 'all' || e.status === filter);

  const openAdd = () => { setForm({ title:'', subject:'', class:'10-A', date:'', total:100, type:'quiz' }); setModal('add'); };

  const handleSave = () => {
    if (!form.title || !form.date) { toast.error('Title and date are required'); return; }
    const today = new Date().toISOString().split('T')[0];
    setExams(p => [{ ...form, _id:`e${Date.now()}`, status: form.date >= today ? 'upcoming' : 'completed' }, ...p]);
    toast.success('Exam scheduled!');
    setModal(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Exams</h1>
          <p className="section-sub">Schedule, track and manage examinations</p>
        </div>
        {isAdmin && <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Schedule Exam</button>}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {['all','upcoming','completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter===f ? 'bg-primary-600 text-white shadow-glow' : 'bg-white text-dark-600 border border-dark-200 hover:bg-dark-50'}`}
          >
            {f.charAt(0).toUpperCase()+f.slice(1)}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs font-bold ${filter===f?'bg-white/20':'bg-dark-100'}`}>
              {exams.filter(e=>f==='all'||e.status===f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(e => (
          <div key={e._id} className="card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <FileText size={22} className="text-primary-600" />
              </div>
              <div className="flex gap-1.5">
                <span className={typeColor[e.type] || 'badge-gray'}>{e.type}</span>
                <span className={statusColor[e.status] || 'badge-gray'}>{e.status}</span>
              </div>
            </div>

            <h3 className="font-bold text-dark-900 mb-1">{e.title}</h3>
            <div className="text-dark-500 text-sm mb-4">{e.subject} · Class {e.class}</div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-2.5 bg-dark-50 rounded-xl">
                <div className="text-xs text-dark-400 mb-0.5">Date</div>
                <div className="font-bold text-dark-800 flex items-center gap-1"><Calendar size={11}/>{e.date}</div>
              </div>
              <div className="p-2.5 bg-dark-50 rounded-xl">
                <div className="text-xs text-dark-400 mb-0.5">Total Marks</div>
                <div className="font-bold text-dark-800">{e.total}</div>
              </div>
            </div>

            {isAdmin && (
              <div className="flex gap-2 mt-4 pt-3 border-t border-dark-100">
                <button className="btn-secondary flex-1 justify-center py-2 text-xs"><Edit2 size={13}/> Edit</button>
                <button onClick={() => { setExams(p=>p.filter(x=>x._id!==e._id)); toast.success('Exam removed'); }} className="btn-danger flex-1 justify-center py-2 text-xs"><Trash2 size={13}/> Delete</button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-16 text-center text-dark-400">
            <FileText size={40} className="mx-auto mb-3 opacity-30" />
            <p>No exams found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal === 'add' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">Schedule New Exam</h2>
              <button onClick={() => setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500" /></button>
            </div>
            <div className="modal-body grid grid-cols-2 gap-4">
              {[
                {label:'Exam Title', key:'title', type:'text', span:2},
                {label:'Subject',    key:'subject', type:'text'},
                {label:'Class',      key:'class', type:'select', options:['10-A','10-B','9-A','9-B','8-A']},
                {label:'Date',       key:'date', type:'date'},
                {label:'Total Marks',key:'total', type:'number'},
                {label:'Type',       key:'type', type:'select', options:['quiz','test','midterm','final']},
              ].map(f => (
                <div key={f.key} className={`form-group ${f.span===2?'col-span-2':''}`}>
                  <label className="label">{f.label}</label>
                  {f.type==='select'?(
                    <select className="input" value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}>
                      {f.options.map(o=><option key={o}>{o}</option>)}
                    </select>
                  ):(
                    <input type={f.type} className="input" value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))} />
                  )}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button onClick={() => setModal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleSave} className="btn-primary">Schedule Exam</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
