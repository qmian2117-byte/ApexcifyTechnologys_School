import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Fill in all fields'); return; }
    setLoading(true);
    try {
      const u = await login(email, password);
      toast.success(`Welcome back, ${u.name.split(' ')[0]}! 🎉`);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      const msg = err?.response?.data?.message || err.message || 'Invalid credentials';
      toast.error(msg);
      if (err.message === 'Network Error') {
         alert('Network Error: Cannot connect to backend running on port 5000. Please ensure the backend is running and CORS is configured.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-dark-900 via-primary-950 to-dark-900 relative overflow-hidden p-12">
        {/* Decorative circles */}
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-150px] left-[-80px] w-[350px] h-[350px] bg-accent-purple/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center shadow-glow-lg">
              <GraduationCap size={26} className="text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-xl">EduManage</div>
              <div className="text-primary-400 text-xs font-medium">School Management System</div>
            </div>
          </div>

          <h1 className="text-4xl font-black text-white leading-tight mb-6">
            Empowering<br />
            <span className="text-gradient bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
              Modern Education
            </span>
          </h1>
          <p className="text-dark-300 text-lg leading-relaxed mb-12">
            A complete school management platform for admins, teachers, students and parents — all in one place.
          </p>

          {/* Feature list */}
          {[
            '📊 Real-time dashboards & analytics',
            '📚 Class & attendance management',
            '💰 Fee tracking & invoicing',
            '📝 Exam & results portal',
            '🔔 Smart notifications system',
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
              <span className="text-dark-300 text-sm">{f}</span>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="relative z-10 mt-auto grid grid-cols-3 gap-4">
          {[
            { label: 'Students', value: '1,500+' },
            { label: 'Teachers', value: '80+' },
            { label: 'Classes',  value: '60+' },
          ].map(s => (
            <div key={s.label} className="glass rounded-2xl p-4 text-center border border-white/10">
              <div className="text-2xl font-black text-white">{s.value}</div>
              <div className="text-xs text-dark-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col items-center justify-center bg-dark-50 p-8">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div className="font-bold text-dark-800 text-lg">EduManage</div>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-dark-900">Welcome back 👋</h2>
            <p className="text-dark-500 mt-2">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="form-group">
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@school.edu"
                  className="input pl-11"
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                <input
                  type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input pl-11 pr-11"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-dark-600">Remember me</span>
              </label>
              <a href="#" className="text-primary-600 font-medium hover:underline">Forgot password?</a>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base">
              {loading ? (
                <span className="flex items-center gap-2"><span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />Signing in...</span>
              ) : (
                <span className="flex items-center gap-2">Sign In <ArrowRight size={18} /></span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
