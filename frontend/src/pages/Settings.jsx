import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Bell, Palette, Save, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const tabs = [
  { key:'profile',  label:'Profile',       icon:User },
  { key:'security', label:'Security',      icon:Lock },
  { key:'notif',    label:'Notifications', icon:Bell },
  { key:'appear',   label:'Appearance',    icon:Palette },
];

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name||'', email: user?.email||'', phone: user?.phone||'' });
  const [passwords, setPasswords] = useState({ current:'', new_:'', confirm:'' });
  const [showPw, setShowPw] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({ email:true, sms:false, attendance:true, fees:true, exams:true, results:true });

  const saveProfile = () => {
    if (!form.name || !form.email) { toast.error('Name and email required'); return; }
    updateProfile(form);
    toast.success('Profile updated!');
  };

  const savePassword = () => {
    if (!passwords.current) { toast.error('Enter current password'); return; }
    if (passwords.new_.length < 6) { toast.error('New password must be 6+ characters'); return; }
    if (passwords.new_ !== passwords.confirm) { toast.error('Passwords do not match'); return; }
    toast.success('Password changed successfully!');
    setPasswords({ current:'', new_:'', confirm:'' });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="section-title text-2xl">Settings</h1>
        <p className="section-sub">Manage your account preferences and security</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar */}
        <div className="sm:w-48 flex-shrink-0">
          <div className="card p-2 space-y-1">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${tab===t.key?'bg-primary-600 text-white shadow-glow':'text-dark-600 hover:bg-dark-100'}`}
              >
                <t.icon size={16}/> {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {tab === 'profile' && (
            <div className="card space-y-6">
              <h2 className="text-lg font-bold text-dark-800">Profile Information</h2>
              {/* Avatar */}
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <span className="text-white text-3xl font-black">{user?.name?.[0]}</span>
                </div>
                <div>
                  <button className="btn-secondary text-sm" onClick={()=>toast('Avatar upload coming soon')}>Change Photo</button>
                  <p className="text-xs text-dark-400 mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group col-span-2 sm:col-span-1">
                  <label className="label">Full Name</label>
                  <input className="input" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} />
                </div>
                <div className="form-group col-span-2 sm:col-span-1">
                  <label className="label">Email</label>
                  <input type="email" className="input" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))} />
                </div>
                <div className="form-group col-span-2 sm:col-span-1">
                  <label className="label">Phone</label>
                  <input className="input" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))} />
                </div>
                <div className="form-group col-span-2 sm:col-span-1">
                  <label className="label">Role</label>
                  <input className="input bg-dark-50" value={user?.role} readOnly />
                </div>
              </div>

              {user?.role === 'student' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="label">Class</label>
                    <input className="input bg-dark-50" value={user?.class || '10-A'} readOnly />
                  </div>
                  <div className="form-group">
                    <label className="label">Roll Number</label>
                    <input className="input bg-dark-50" value={user?.rollNo || 'STU-2024-003'} readOnly />
                  </div>
                </div>
              )}

              <button onClick={saveProfile} className="btn-primary"><Save size={15}/> Save Changes</button>
            </div>
          )}

          {tab === 'security' && (
            <div className="card space-y-5">
              <h2 className="text-lg font-bold text-dark-800">Change Password</h2>
              {[
                { label:'Current Password', key:'current' },
                { label:'New Password',     key:'new_' },
                { label:'Confirm Password', key:'confirm' },
              ].map(f=>(
                <div key={f.key} className="form-group">
                  <label className="label">{f.label}</label>
                  <div className="relative">
                    <input
                      type={showPw?'text':'password'}
                      className="input pr-11"
                      value={passwords[f.key]}
                      onChange={e=>setPasswords(p=>({...p,[f.key]:e.target.value}))}
                    />
                    <button type="button" onClick={()=>setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400">
                      {showPw?<EyeOff size={15}/>:<Eye size={15}/>}
                    </button>
                  </div>
                </div>
              ))}
              <button onClick={savePassword} className="btn-primary"><Lock size={15}/> Update Password</button>

              <div className="pt-4 border-t border-dark-100">
                <h3 className="font-semibold text-dark-800 mb-3">Active Sessions</h3>
                <div className="p-3.5 bg-dark-50 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-dark-800">Current Session</div>
                    <div className="text-xs text-dark-400 mt-0.5">Windows · Chrome · Just now</div>
                  </div>
                  <span className="badge-green">Active</span>
                </div>
              </div>
            </div>
          )}

          {tab === 'notif' && (
            <div className="card space-y-5">
              <h2 className="text-lg font-bold text-dark-800">Notification Preferences</h2>

              {/* Channel */}
              <div>
                <h3 className="text-sm font-semibold text-dark-600 mb-3 uppercase tracking-wider">Delivery Channels</h3>
                {[
                  { key:'email', label:'Email Notifications', sub:'Receive notifications via email' },
                  { key:'sms',   label:'SMS Notifications',   sub:'Receive text messages' },
                ].map(n=>(
                  <div key={n.key} className="flex items-center justify-between p-4 border-b border-dark-100 last:border-0">
                    <div>
                      <div className="font-semibold text-dark-800">{n.label}</div>
                      <div className="text-xs text-dark-400">{n.sub}</div>
                    </div>
                    <label className="relative inline-flex cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={notifPrefs[n.key]} onChange={()=>setNotifPrefs(p=>({...p,[n.key]:!p[n.key]}))} />
                      <div className="w-11 h-6 bg-dark-200 peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer peer-checked:bg-primary-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                    </label>
                  </div>
                ))}
              </div>

              {/* Event types */}
              <div>
                <h3 className="text-sm font-semibold text-dark-600 mb-3 uppercase tracking-wider">Event Types</h3>
                {[
                  { key:'attendance', label:'Attendance Alerts' },
                  { key:'fees',       label:'Fee Reminders' },
                  { key:'exams',      label:'Exam Schedules' },
                  { key:'results',    label:'Result Publications' },
                ].map(n=>(
                  <div key={n.key} className="flex items-center justify-between p-4 border-b border-dark-100 last:border-0">
                    <span className="font-medium text-dark-700">{n.label}</span>
                    <label className="relative inline-flex cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={notifPrefs[n.key]} onChange={()=>setNotifPrefs(p=>({...p,[n.key]:!p[n.key]}))} />
                      <div className="w-11 h-6 bg-dark-200 rounded-full peer peer-checked:bg-primary-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                    </label>
                  </div>
                ))}
              </div>
              <button onClick={()=>toast.success('Preferences saved!')} className="btn-primary"><Save size={15}/> Save Preferences</button>
            </div>
          )}

          {tab === 'appear' && (
            <div className="card space-y-5">
              <h2 className="text-lg font-bold text-dark-800">Appearance</h2>
              <div>
                <h3 className="text-sm font-semibold text-dark-600 mb-3">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label:'Light', preview:'bg-white border-2 border-primary-500' },
                    { label:'Dark',  preview:'bg-dark-900 border-2 border-dark-300' },
                    { label:'Auto',  preview:'bg-gradient-to-r from-white to-dark-900 border-2 border-dark-200' },
                  ].map(t=>(
                    <button key={t.label} onClick={()=>toast(`${t.label} theme coming soon`)} className={`p-4 rounded-2xl border-2 border-dark-200 hover:border-primary-400 transition-colors ${t.label==='Light'?'border-primary-500':''}`}>
                      <div className={`h-12 rounded-xl ${t.preview} mb-3`}/>
                      <div className="text-sm font-semibold text-dark-700">{t.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-dark-600 mb-3">Sidebar</h3>
                <div className="p-4 bg-dark-50 rounded-xl text-sm text-dark-600">
                  Sidebar collapses automatically on smaller screens. You can manually toggle it using the arrow button.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
