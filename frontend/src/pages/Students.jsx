import { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit2, Trash2, Phone, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import api from '../utils/api';

const statusColor = { active: 'badge-green', inactive: 'badge-red' };

export default function Students() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/users?role=student');
      setStudents(res.data.data.map(s => ({ ...s, attendance: 100, gpa: 0.0 }))); 
    } catch (err) {
      console.error(err);
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | 'view' | 'edit'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name:'', rollNo:'', class:'', email:'', phone:'', status:'active' });

  const isAdmin = user?.role === 'admin' || user?.role === 'teacher';

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    return (
      (!q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)) &&
      (!filterClass  || s.class  === filterClass) &&
      (!filterStatus || s.status === filterStatus)
    );
  });

  const classes = [...new Set(students.map(s => s.class).filter(Boolean))];

  const openAdd = () => { setForm({ name:'', rollNo:'', class:'10-A', email:'', phone:'', status:'active' }); setModal('add'); };
  const openEdit = (s) => { setSelected(s); setForm({ ...s }); setModal('edit'); };
  const openView = (s) => { setSelected(s); setModal('view'); };

  const handleSave = async () => {
    if (!form.name || !form.email) { toast.error('Name and email are required'); return; }
    
    try {
      if (modal === 'add') {
        // Hit real backend to register student
        const res = await api.post('/auth/register', {
          ...form,
          role: 'student',
          password: 'password123' // default password for new students
        });
        
        const newStudent = { ...res.data.user, attendance: 100, gpa: 0.0 };
        setStudents(p => [newStudent, ...p]);
        toast.success(`Student added! Default password: password123`);
      } else {
        await api.put(`/users/${selected._id}`, form);
        setStudents(p => p.map(s => s._id === selected._id ? { ...s, ...form } : s));
        toast.success('Student updated!');
      }
      setModal(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save student');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await api.delete(`/users/${id}`);
      setStudents(p => p.filter(s => s._id !== id));
      toast.success('Student removed');
    } catch (err) {
      toast.error('Failed to delete student');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Students</h1>
          <p className="section-sub">{filtered.length} of {students.length} students</p>
        </div>
        {isAdmin && (
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add Student
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="search-bar flex-1">
          <Search size={15} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, roll no, email..." />
        </div>
        <select className="input sm:w-40" value={filterClass} onChange={e => setFilterClass(e.target.value)}>
          <option value="">All Classes</option>
          {classes.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="input sm:w-36" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead><tr>
            <th>Student</th><th>Class</th><th>Contact</th><th>Attendance</th><th>GPA</th><th>Status</th>
            {isAdmin && <th>Actions</th>}
          </tr></thead>
          <tbody>
            {loading ? (
               <tr><td colSpan={isAdmin ? 7 : 6} className="py-12 text-center text-dark-400">Loading students...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={isAdmin ? 7 : 6} className="py-12 text-center text-dark-400">No students found</td></tr>
            ) : filtered.map(s => (
              <tr key={s._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">{s.name[0]}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-dark-800">{s.name}</div>
                      <div className="text-xs text-dark-400">{s.rollNo}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge-blue">{s.class}</span></td>
                <td>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-1 text-xs text-dark-500"><Mail size={11} />{s.email}</div>
                    <div className="flex items-center gap-1 text-xs text-dark-400"><Phone size={11} />{s.phone}</div>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="progress-bar w-16">
                      <div className={`progress-fill ${s.attendance >= 85 ? 'bg-emerald-500' : s.attendance >= 70 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${s.attendance}%` }} />
                    </div>
                    <span className="text-xs font-bold">{s.attendance}%</span>
                  </div>
                </td>
                <td><span className="font-bold text-dark-800">{s.gpa}</span></td>
                <td><span className={statusColor[s.status] || 'badge-gray'}>{s.status}</span></td>
                {isAdmin && (
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => openView(s)} className="btn-icon text-dark-500 hover:text-primary-600"><Eye size={15} /></button>
                      <button onClick={() => openEdit(s)} className="btn-icon text-dark-500 hover:text-amber-600"><Edit2 size={15} /></button>
                      <button onClick={() => handleDelete(s._id)} className="btn-icon text-dark-500 hover:text-red-600"><Trash2 size={15} /></button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && modal !== 'view' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">{modal === 'add' ? 'Add New Student' : 'Edit Student'}</h2>
              <button onClick={() => setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500" /></button>
            </div>
            <div className="modal-body grid grid-cols-2 gap-4">
              {[
                { label: 'Full Name', key: 'name', type: 'text', span: 2 },
                { label: 'Roll Number', key: 'rollNo', type: 'text' },
                { label: 'Email', key: 'email', type: 'email' },
                { label: 'Phone', key: 'phone', type: 'text' },
                { label: 'Class', key: 'class', type: 'select', options: ['10-A','10-B','9-A','9-B','8-A'] },
              ].map(f => (
                <div key={f.key} className={`form-group ${f.span === 2 ? 'col-span-2' : ''}`}>
                  <label className="label">{f.label}</label>
                  {f.type === 'select' ? (
                    <select className="input" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}>
                      {f.options.map(o => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type} className="input" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                  )}
                </div>
              ))}
              <div className="form-group col-span-2">
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setModal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleSave} className="btn-primary">{modal === 'add' ? 'Add Student' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {modal === 'view' && selected && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">Student Profile</h2>
              <button onClick={() => setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500" /></button>
            </div>
            <div className="modal-body">
              <div className="flex items-center gap-5 mb-6 p-4 bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <span className="text-white text-2xl font-black">{selected.name[0]}</span>
                </div>
                <div>
                  <div className="text-xl font-black text-dark-900">{selected.name}</div>
                  <div className="text-dark-500 text-sm">{selected.rollNo} · Class {selected.class}</div>
                  <span className={`badge mt-1 ${selected.status === 'active' ? 'badge-green' : 'badge-red'}`}>{selected.status}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ['Email', selected.email], ['Phone', selected.phone],
                  ['Attendance', `${selected.attendance}%`], ['GPA', selected.gpa],
                ].map(([k,v]) => (
                  <div key={k} className="p-3 bg-dark-50 rounded-xl">
                    <div className="text-dark-400 text-xs mb-1">{k}</div>
                    <div className="font-semibold text-dark-800">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
