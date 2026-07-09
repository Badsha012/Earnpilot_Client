import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Chrome, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.friendlyMessage || err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const fillAdmin = () => {
    setForm({ email: 'admin@earnpilot.dev', password: 'Admin@12345' });
    setError('');
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await googleLogin();
      navigate('/dashboard');
    } catch (err) {
      setError(err.friendlyMessage || err.message || 'Google login failed. Check Firebase authorized domains and server connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-shell">
        <aside className="auth-info">
          <span className="eyebrow"><ShieldCheck size={16} /> Secure access</span>
          <h1>Welcome back to EarnPilot</h1>
          <p>Login to review tasks, manage coins, approve submissions, and keep your earning workflow organized.</p>
          <div className="auth-mini-stats">
            <div><strong>JWT</strong><span>private route persistence</span></div>
            <div><strong>Role</strong><span>Worker Buyer Admin</span></div>
          </div>
        </aside>
        <form className="auth-card" onSubmit={submit}>
          <h2>Login</h2>
          <label>Email<div className="field-icon"><Mail size={18} /><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div></label>
          <label>Password<div className="field-icon"><LockKeyhole size={18} /><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div></label>
          {error && <p className="error">{error}</p>}
          <button className="primary-btn" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
          <button type="button" className="ghost-btn" disabled={loading} onClick={handleGoogle}><Chrome size={18} /> Continue with Google</button>
          <button type="button" className="text-btn" onClick={fillAdmin}>Use admin demo login</button>
          <p>New here? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </section>
  );
}
