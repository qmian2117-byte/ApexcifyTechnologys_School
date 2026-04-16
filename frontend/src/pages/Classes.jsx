import { useState } from 'react';
import { Plus, Users, BookOpen, Edit2, Trash2 } from 'lucide-react';
import { mockClasses } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const gradeColors = ['bg-gradient-to-br from-primary-500 to-primary-700','bg-gradient-to-br from-purple-500 to-purple-700','bg-gradient-to-br from-emerald-500 to-emerald-700','bg-gradient-to-br from-amber-500 to-amber-700','bg-gradient-to-br from-rose-500 to-rose-700'];

export default function Classes() {
  const { user } = useAuth();
  const [classes, setClasses] = useState(mockClasses);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm]   = useState({ name:'', grade:'10', section:'A', teacher:'', students:0 });

  const isAdmin = user?.role === 'admin';

  const openAdd = () => { setForm({ name:'', grade:'10', section:'A', teacher:'', students:0 }); setModal('add'); };
  const openEdit = (c) => { setSelected(c); setForm({...c}); setModal('edit'); };

  const handleSave = () => {
    if (!form.name) { toast.error('Class name required'); return; }
    if (modal === 'add') {
      setClasses(p => [{ ...form, _id:`c${Date.now()}`, subjects:[] }, ...p]);
      toast.success('Class created!');
    } else {
      setClasses(p => p.map(c => c._id === selected._id ? {...c,...form} : c));
      toast.success('Class updated!');
    }
    setModal(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Classes</h1>
          <p className="section-sub">{classes.length} active classes across {[...new Set(classes.map(c=>c.grade))].length} grades</p>
        </div>
        {isAdmin && <button onClick={openAdd} className="btn-primary"><Plus size={16} /> New Class</button>}
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label:'Total Classes',  value: classes.length },
          { label:'Total Students', value: classes.reduce((a,c)=>a+c.students,0) },
          { label:'Grades',         value: [...new Set(classes.map(c=>c.grade))].length },
          { label:'Avg Class Size', value: Math.round(classes.reduce((a,c)=>a+c.students,0)/classes.length) },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-2xl font-black text-dark-900">{s.value}</div>
            <div className="text-xs text-dark-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Class cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {classes.map((c, i) => (
          <div key={c._id} className="card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-5">
              <div className={`w-14 h-14 rounded-2xl ${gradeColors[i % gradeColors.length]} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-xl font-black">{c.name}</span>
              </div>
              <div>
                <div className="font-bold text-dark-900 text-lg">{c.name}</div>
                <div className="text-dark-500 text-sm">Grade {c.grade} · Section {c.section}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 p-3 bg-dark-50 rounded-xl">
                <Users size={15} className="text-primary-600" />
                <div>
                  <div className="text-xs text-dark-400">Students</div>
                  <div className="font-bold text-dark-800">{c.students}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-dark-50 rounded-xl">
                <BookOpen size={15} className="text-purple-600" />
                <div>
                  <div className="text-xs text-dark-400">Subjects</div>
                  <div className="font-bold text-dark-800">{c.subjects.length}</div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-xs text-dark-400 mb-2">Class Teacher</div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center">
                  <span className="text-purple-600 text-xs font-bold">{c.teacher[0]}</span>
                </div>
                <span className="text-sm font-semibold text-dark-700">{c.teacher}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {c.subjects.map(sub => (
                <span key={sub} className="badge-gray text-xs">{sub}</span>
              ))}
            </div>

            {isAdmin && (
              <div className="flex gap-2 pt-3 border-t border-dark-100">
                <button onClick={() => openEdit(c)} className="btn-secondary flex-1 justify-center py-2 text-xs"><Edit2 size={13}/> Edit</button>
                <button onClick={() => { setClasses(p=>p.filter(x=>x._id!==c._id)); toast.success('Class removed'); }} className="btn-danger flex-1 justify-center py-2 text-xs"><Trash2 size={13}/> Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {(modal==='add'||modal==='edit') && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal-box" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">{modal==='add'?'Create Class':'Edit Class'}</h2>
              <button onClick={()=>setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500"/></button>
            </div>
            <div className="modal-body grid grid-cols-2 gap-4">
              {[
                {label:'Class Name',key:'name',type:'text',span:2,placeholder:'e.g. 10-A'},
                {label:'Grade',key:'grade',type:'select',options:['8','9','10','11','12']},
                {label:'Section',key:'section',type:'select',options:['A','B','C','D']},
                {label:'Class Teacher',key:'teacher',type:'text',span:2,placeholder:'Teacher name'},
                {label:'Total Students',key:'students',type:'number'},
              ].map(f=>(
                <div key={f.key} className={`form-group ${f.span===2?'col-span-2':''}`}>
                  <label className="label">{f.label}</label>
                  {f.type==='select'?(
                    <select className="input" value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}>
                      {f.options.map(o=><option key={o}>{o}</option>)}
                    </select>
                  ):(
                    <input type={f.type} className="input" placeholder={f.placeholder} value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))} />
                  )}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button onClick={()=>setModal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleSave} className="btn-primary">{modal==='add'?'Create':'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
