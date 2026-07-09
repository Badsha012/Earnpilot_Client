import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Camera, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', photo: '', password: '', role: 'Worker' });

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Use a valid email address.');
    if (form.password.length < 8 || !/[A-Z]/.test(form.password) || !/\d/.test(form.password)) {
      return setError('Password needs 8 characters, one capital letter, and one number.');
    }
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.friendlyMessage || err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-shell register-shell">
        <aside className="auth-info">
          <span className="eyebrow"><UserRound size={16} /> Start with coins</span>
          <h1>Create your earning profile</h1>
          <p>Workers receive 10 starter coins. Buyers receive 50 starter coins for publishing their first campaign.</p>
          <div className="auth-mini-stats">
            <div><strong>10</strong><span>worker starter coins</span></div>
            <div><strong>50</strong><span>buyer starter coins</span></div>
          </div>
        </aside>
        <form className="auth-card" onSubmit={submit}>
          <h2>Register</h2>
          <label>Name<div className="field-icon"><UserRound size={18} /><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div></label>
          <label>Email<div className="field-icon"><Mail size={18} /><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div></label>
          <label>Profile Picture URL<div className="field-icon"><Camera size={18} /><input value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} /></div></label>
          <label>Password<div className="field-icon"><LockKeyhole size={18} /><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div></label>
          <label>Role<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option>Worker</option><option>Buyer</option></select></label>
          {error && <p className="error">{error}</p>}
          <button className="primary-btn" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button>
          <p>Already registered? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </section>
  );
}
