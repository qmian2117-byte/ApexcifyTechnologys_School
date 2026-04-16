import { useState } from 'react';
import { Upload, Download, Search, Plus, FileText, File, Presentation, Trash2 } from 'lucide-react';
import { mockMaterials } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const typeIcon = { PDF: FileText, DOCX: File, PPT: Presentation };
const typeColor = { PDF:'bg-red-100 text-red-600', DOCX:'bg-primary-100 text-primary-600', PPT:'bg-orange-100 text-orange-600' };

export default function Materials() {
  const { user } = useAuth();
  const [materials, setMaterials] = useState(mockMaterials);
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title:'', subject:'', class:'10-A', type:'PDF' });

  const isTeacherOrAdmin = user?.role === 'admin' || user?.role === 'teacher';
  const subjects = [...new Set(materials.map(m=>m.subject))];

  const filtered = materials.filter(m => {
    const q = search.toLowerCase();
    return (!q || m.title.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q)) &&
           (!filterSubject || m.subject === filterSubject);
  });

  const handleUpload = () => {
    if (!form.title || !form.subject) { toast.error('Title and subject required'); return; }
    setMaterials(p => [{ ...form, _id:`m${Date.now()}`, size:'—', uploadedBy: user?.name, date: new Date().toISOString().split('T')[0], downloads:0 }, ...p]);
    toast.success('Material uploaded!');
    setModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl">Study Materials</h1>
          <p className="section-sub">{filtered.length} resources available</p>
        </div>
        {isTeacherOrAdmin && (
          <button onClick={() => { setForm({title:'',subject:'',class:'10-A',type:'PDF'}); setModal(true); }} className="btn-primary">
            <Upload size={15}/> Upload Material
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="search-bar flex-1">
          <Search size={14}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search materials..." />
        </div>
        <select className="input sm:w-44" value={filterSubject} onChange={e=>setFilterSubject(e.target.value)}>
          <option value="">All Subjects</option>
          {subjects.map(s=><option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'PDF Files', value: materials.filter(m=>m.type==='PDF').length, color:'text-red-600', bg:'bg-red-50' },
          { label:'Documents', value: materials.filter(m=>m.type==='DOCX').length, color:'text-primary-600', bg:'bg-primary-50' },
          { label:'Slides',    value: materials.filter(m=>m.type==='PPT').length,  color:'text-orange-600', bg:'bg-orange-50' },
        ].map(s=>(
          <div key={s.label} className={`card text-center ${s.bg} border-0`}>
            <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-xs text-dark-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Materials grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(m => {
          const Icon = typeIcon[m.type] || FileText;
          return (
            <div key={m._id} className="card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${typeColor[m.type]||'bg-dark-100 text-dark-500'}`}>
                  <Icon size={22}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-dark-900 truncate">{m.title}</div>
                  <div className="text-xs text-dark-400 mt-0.5">{m.subject} · Class {m.class}</div>
                </div>
                <span className="badge-gray">{m.type}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                {[['Size',m.size],['Downloads',m.downloads],['Date',m.date.slice(5)]].map(([k,v])=>(
                  <div key={k} className="p-2 bg-dark-50 rounded-lg">
                    <div className="text-[10px] text-dark-400">{k}</div>
                    <div className="text-xs font-bold text-dark-700 mt-0.5">{v}</div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-dark-400 mb-4">By {m.uploadedBy}</div>

              <div className="flex gap-2">
                <button className="btn-primary flex-1 justify-center py-2 text-xs" onClick={() => toast.success('Downloading…')}>
                  <Download size={13}/> Download
                </button>
                {isTeacherOrAdmin && (
                  <button className="btn-icon hover:text-red-600" onClick={() => { setMaterials(p=>p.filter(x=>x._id!==m._id)); toast.success('Material removed'); }}>
                    <Trash2 size={15}/>
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length===0 && (
          <div className="col-span-3 py-16 text-center text-dark-400">
            <FileText size={40} className="mx-auto mb-3 opacity-30"/>
            <p>No materials found</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(false)}>
          <div className="modal-box" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-lg font-bold text-dark-800">Upload Study Material</h2>
              <button onClick={()=>setModal(false)} className="btn-icon"><Plus size={18} className="rotate-45 text-dark-500"/></button>
            </div>
            <div className="modal-body space-y-4">
              <div className="border-2 border-dashed border-dark-200 rounded-2xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer" onClick={()=>toast('File picker would open here')}>
                <Upload size={32} className="mx-auto text-dark-300 mb-3"/>
                <p className="text-dark-500 text-sm">Click to select file or drag & drop</p>
                <p className="text-dark-400 text-xs mt-1">PDF, DOCX, PPT up to 50MB</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {label:'Title',key:'title',type:'text',span:2},
                  {label:'Subject',key:'subject',type:'text'},
                  {label:'Class',key:'class',type:'select',options:['10-A','10-B','9-A','9-B','8-A']},
                  {label:'File Type',key:'type',type:'select',options:['PDF','DOCX','PPT']},
                ].map(f=>(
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
            </div>
            <div className="modal-footer">
              <button onClick={()=>setModal(false)} className="btn-secondary">Cancel</button>
              <button onClick={handleUpload} className="btn-primary"><Upload size={14}/> Upload</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
