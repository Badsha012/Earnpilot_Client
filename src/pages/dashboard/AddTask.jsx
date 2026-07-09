import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Coins, Image, Info, UsersRound } from 'lucide-react';
import api from '../../lib/api';
import { useAuth } from '../../state/AuthContext.jsx';

export default function AddTask() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', detail: '', requiredWorkers: 1, payableAmount: 1, completionDate: '', submissionInfo: '', image: '' });
  const update = (key, value) => setForm({ ...form, [key]: value });
  const totalCost = Number(form.requiredWorkers || 0) * Number(form.payableAmount || 0);
  const canAfford = Number(user?.coin || 0) >= totalCost;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!canAfford) {
      setError('Not available Coin. Purchase Coin.');
      return navigate('/dashboard/purchase-coin');
    }
    setLoading(true);
    try {
      await api.post('/tasks', form);
      await refreshUser();
      navigate('/dashboard/my-tasks');
    } catch (err) {
      setError(err.friendlyMessage || err.response?.data?.message || 'Could not add task.');
      if ((err.response?.data?.message || '').includes('Purchase Coin')) navigate('/dashboard/purchase-coin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="task-compose">
      <form className="panel form-grid" onSubmit={submit}>
        <div className="panel-title">
          <span>Add new Tasks</span>
          <h1>Create a worker-ready campaign</h1>
          <p>Write clear instructions, set a fair reward, and make sure your available coin balance covers the full campaign cost.</p>
        </div>

        <label>Task title<input placeholder="Watch my product video and write a useful comment" required value={form.title} onChange={(e) => update('title', e.target.value)} /></label>
        <label>Task detail<textarea placeholder="Describe the exact steps workers need to complete." required value={form.detail} onChange={(e) => update('detail', e.target.value)} /></label>

        <div className="form-row">
          <label>Required workers<div className="field-icon"><UsersRound size={18} /><input type="number" min="1" value={form.requiredWorkers} onChange={(e) => update('requiredWorkers', e.target.value)} /></div></label>
          <label>Payable amount<div className="field-icon"><Coins size={18} /><input type="number" min="1" value={form.payableAmount} onChange={(e) => update('payableAmount', e.target.value)} /></div></label>
        </div>

        <label>Completion date<div className="field-icon"><CalendarDays size={18} /><input type="date" required value={form.completionDate} onChange={(e) => update('completionDate', e.target.value)} /></div></label>
        <label>Submission info<textarea placeholder="Example: submit screenshot, profile name, and short proof note." required value={form.submissionInfo} onChange={(e) => update('submissionInfo', e.target.value)} /></label>
        <label>Task image URL<div className="field-icon"><Image size={18} /><input placeholder="https://..." value={form.image} onChange={(e) => update('image', e.target.value)} /></div></label>

        {error && <p className="error">{error}</p>}
        <button className="primary-btn" disabled={loading}>{loading ? 'Publishing task...' : 'Add Task'}</button>
      </form>

      <aside className="budget-panel">
        <div>
          <span><Info size={16} /> Budget Preview</span>
          <strong>{totalCost} coins</strong>
          <p>{form.requiredWorkers || 0} workers x {form.payableAmount || 0} coins per worker</p>
        </div>
        <div>
          <span>Available coin</span>
          <strong>{user?.coin || 0} coins</strong>
          <p className={canAfford ? 'success' : 'error'}>{canAfford ? 'Enough balance to publish this task.' : 'Balance is low. Purchase coins before publishing.'}</p>
        </div>
        <img src={form.image || 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=900&auto=format&fit=crop'} alt="Task preview" />
      </aside>
    </section>
  );
}
