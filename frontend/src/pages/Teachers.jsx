import { useState, useEffect } from 'react';
import { Search, Plus, Eye, Edit2, Trash2, Mail, Phone, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import api from '../utils/api';

export default function Teachers() {
  const { user } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await api.get('/users?role=teacher');
      setTeachers(res.data.data.map(t => ({ ...t, classes: [] })));
    } catch (err) {
      toast.error('Failed to load teachers');
    } finally {
      setLoading(false);
    }
  };
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name:'', subject:'', email:'', phone:'', experience:'', status:'active' });

  const isAdmin = user?.role === 'admin';
  const filtered = teachers.filter(t => {
    const q = search.toLowerCase();
    return !q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.email.toLowerCase().includes(q);
  });

  const openAdd = () => { setForm({ name:'', subject:'', email:'', phone:'', experience:'', status:'active' }); setModal('add'); };
  const openEdit = (t) => { setSelected(t); setForm({ ...t }); setModal('edit'); };
  const openView = (t) => { setSelected(t); setModal('view'); };

  const handleSave = async () => {
    if (!form.name || !form.email) { toast.error('Name and email required'); return; }
    try {
      if (modal === 'add') {
        const res = await api.post('/auth/register', { ...form, role: 'teacher', password: 'password123' });
        setTeachers(p => [{ ...res.data.user, classes: [] }, ...p]);
        toast.success('Teacher added! Default password: password123');
      } else {
        await api.put(`/users/${selected._id}`, form);
        setTeachers(p => p.map(t => t._id === selected._id ? { ...t, ...form } : t));
        toast.success('Teacher updated!');
      }
      setModal(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save teacher');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this teacher?')) return;
    try {
      await api.delete(`/users/${id}`);
      setTeachers(p => p.filter(x => x._id !== id));
      toast.success('Teacher removed');
    } catch (err) {
      toast.error('Failed to remove teacher');
    }
  };

  const subjectColors = { Mathematics:'badge-blue', Science:'badge-green', English:'badge-purple', Chemistry:'badge-red', History:'badge-amber' };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Teachers</h1>
          <p className="section-sub">{filtered.length} faculty members</p>
        </div>
        {isAdmin && <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Add Teacher</button>}
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="search-bar max-w-md">
          <Search size={15} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teachers..." />
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-full py-10 text-center text-dark-400">Loading teachers...</div>
        ) : filtered.length === 0 ? (
          <div className="col-span-full py-10 text-center text-dark-400">No teachers found</div>
        ) : filtered.map(t => (
          <div key={t._id} className="card hover:shadow-card-hover group cursor-pointer" onClick={() => openView(t)}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-700 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl font-black">{t.name[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-dark-900">{t.name}</div>
                <div className="text-dark-500 text-sm">{t.subject}</div>
                <span className={`badge mt-1 ${subjectColors[t.subject] || 'badge-gray'}`}>{t.subject}</span>
              </div>
              {t.status === 'active' && <span className="badge-green">Active</span>}
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="p-2.5 bg-dark-50 rounded-xl">
                <div className="text-xs text-dark-400 mb-0.5">Experience</div>
                <div className="font-bold text-dark-800">{t.experience}</div>
              </div>
              <div className="p-2.5 bg-dark-50 rounded-xl">
                <div className="text-xs text-dark-400 mb-0.5">Classes</div>
                <div className="font-bold text-dark-800">{t.classes.join(', ') || '—'}</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-dark-500 border-t border-dark-100 pt-3">
              <div className="flex items-center gap-2"><Mail size={12} />{t.email}</div>
              <div className="flex items-center gap-2"><Phone size={12} />{t.phone}</div>
            </div>

            {isAdmin && (
              <div className="flex gap-2 mt-4 pt-3 border-t border-dark-100 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                <button onClick={() => openEdit(t)} className="btn-secondary flex-1 justify-center py-2 text-xs"><Edit2 size={13} /> Edit</button>
                <button onClick={() => handleDelete(t._id)} className="btn-danger flex-1 justify-center py-2 text-xs"><Trash2 size={13} /> Remove</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">{modal === 'add' ? 'Add Teacher' : 'Edit Teacher'}</h2>
              <button onClick={() => setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500" /></button>
            </div>
            <div className="modal-body grid grid-cols-2 gap-4">
              {[
                { label:'Full Name', key:'name', type:'text', span:2 },
                { label:'Subject', key:'subject', type:'text' },
                { label:'Experience', key:'experience', type:'text' },
                { label:'Email', key:'email', type:'email', span:2 },
                { label:'Phone', key:'phone', type:'text' },
                { label:'Status', key:'status', type:'select', options:['active','inactive'] },
              ].map(f => (
                <div key={f.key} className={`form-group ${f.span===2?'col-span-2':''}`}>
                  <label className="label">{f.label}</label>
                  {f.type==='select' ? (
                    <select className="input" value={form[f.key]} onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}>
                      {f.options.map(o=><option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type} className="input" value={form[f.key]} onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))} />
                  )}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button onClick={() => setModal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleSave} className="btn-primary">{modal==='add'?'Add Teacher':'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
