import { useState } from 'react';
import { CreditCard, DollarSign, AlertCircle, Check, Download, Search, Plus, Receipt } from 'lucide-react';
import { mockFees } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const statusConfig = {
  paid:    { color:'badge-green',  label:'Paid' },
  unpaid:  { color:'badge-red',    label:'Unpaid' },
  partial: { color:'badge-amber',  label:'Partial' },
  overdue: { color:'badge-red',    label:'Overdue' },
};

export default function Fees() {
  const { user } = useAuth();
  const [fees, setFees] = useState(mockFees);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ student:'', amount:1500, type:'Tuition', dueDate:'', month:'' });

  const isAdmin = user?.role === 'admin';
  const myFees = user?.role === 'student' || user?.role === 'parent'
    ? fees.filter(f => f.student === 'Ethan Carter')
    : fees;

  const filtered = myFees.filter(f => {
    const q = search.toLowerCase();
    return (!q || f.student.toLowerCase().includes(q) || f.type.toLowerCase().includes(q)) &&
           (!filterStatus || f.status === filterStatus);
  });

  const totalCollected = myFees.filter(f=>f.status==='paid').reduce((a,f)=>a+f.paid,0);
  const totalPending   = myFees.filter(f=>f.status!=='paid').reduce((a,f)=>a+f.due,0);
  const overdueCount   = myFees.filter(f=>f.status==='overdue').length;

  const markPaid = (id) => {
    setFees(p => p.map(f => f._id===id ? {...f, status:'paid', paid:f.amount, due:0} : f));
    toast.success('Payment marked as paid!');
  };

  const handleAdd = () => {
    if (!form.student || !form.amount) { toast.error('Fill required fields'); return; }
    setFees(p => [{ ...form, _id:`f${Date.now()}`, paid:0, due:form.amount, status:'unpaid' }, ...p]);
    toast.success('Fee record added!');
    setModal(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Fees & Invoices</h1>
          <p className="section-sub">Track payments and fee management</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary"><Download size={15} /> Export</button>
          {isAdmin && <button onClick={() => { setForm({student:'',amount:1500,type:'Tuition',dueDate:'',month:''}); setModal('add'); }} className="btn-primary"><Plus size={15}/> Add Fee</button>}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card flex items-center gap-4 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
          <div className="stat-icon bg-emerald-500"><DollarSign size={22} className="text-white"/></div>
          <div>
            <div className="text-2xl font-black text-emerald-700">${totalCollected.toLocaleString()}</div>
            <div className="text-sm text-emerald-600 font-medium">Total Collected</div>
          </div>
        </div>
        <div className="card flex items-center gap-4 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="stat-icon bg-red-500"><CreditCard size={22} className="text-white"/></div>
          <div>
            <div className="text-2xl font-black text-red-700">${totalPending.toLocaleString()}</div>
            <div className="text-sm text-red-600 font-medium">Total Pending</div>
          </div>
        </div>
        <div className="card flex items-center gap-4 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <div className="stat-icon bg-amber-500"><AlertCircle size={22} className="text-white"/></div>
          <div>
            <div className="text-2xl font-black text-amber-700">{overdueCount}</div>
            <div className="text-sm text-amber-600 font-medium">Overdue Records</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="search-bar flex-1">
          <Search size={14}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search student or fee type..." />
        </div>
        <select className="input sm:w-40" value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          {['paid','unpaid','partial','overdue'].map(s=><option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead><tr>
            {isAdmin && <th>Student</th>}
            <th>Type</th><th>Month</th><th>Amount</th><th>Paid</th><th>Due</th><th>Due Date</th><th>Status</th>
            {isAdmin && <th>Action</th>}
          </tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={isAdmin?9:7} className="py-10 text-center text-dark-400">No fee records found</td></tr>
            ) : filtered.map(f => (
              <tr key={f._id}>
                {isAdmin && (
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center"><span className="text-white text-xs font-bold">{f.student[0]}</span></div>
                      <span className="font-medium text-dark-800 text-sm">{f.student}</span>
                    </div>
                  </td>
                )}
                <td className="font-medium text-dark-700"><Receipt size={13} className="inline mr-1.5 text-dark-400"/>{f.type}</td>
                <td className="text-dark-500 text-sm">{f.month}</td>
                <td className="font-bold text-dark-800">${f.amount.toLocaleString()}</td>
                <td className="font-semibold text-emerald-600">${f.paid.toLocaleString()}</td>
                <td className={`font-semibold ${f.due>0?'text-red-600':'text-dark-400'}`}>${f.due.toLocaleString()}</td>
                <td className="text-dark-500 text-sm">{f.dueDate}</td>
                <td><span className={statusConfig[f.status]?.color||'badge-gray'}>{statusConfig[f.status]?.label}</span></td>
                {isAdmin && (
                  <td>
                    {f.status !== 'paid' && (
                      <button onClick={() => markPaid(f._id)} className="btn-success text-xs py-1.5">
                        <Check size={12}/> Mark Paid
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {modal === 'add' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">Add Fee Record</h2>
              <button onClick={() => setModal(null)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500"/></button>
            </div>
            <div className="modal-body grid grid-cols-2 gap-4">
              {[
                {label:'Student Name',key:'student',type:'text',span:2},
                {label:'Fee Type',key:'type',type:'select',options:['Tuition','Library Fee','Lab Fee','Transport','Sports']},
                {label:'Amount ($)',key:'amount',type:'number'},
                {label:'Month',key:'month',type:'text',placeholder:'e.g. April 2026'},
                {label:'Due Date',key:'dueDate',type:'date'},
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
              <button onClick={() => setModal(null)} className="btn-secondary">Cancel</button>
              <button onClick={handleAdd} className="btn-primary">Add Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
