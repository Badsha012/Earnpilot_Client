import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Coins, Search, UsersRound } from 'lucide-react';
import api from '../../lib/api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tasks')
      .then(({ data }) => setTasks(data))
      .catch((err) => setError(err.friendlyMessage || err.response?.data?.message || 'Could not load tasks.'))
      .finally(() => setLoading(false));
  }, []);

  const filteredTasks = tasks.filter((task) => `${task.title} ${task.buyerName}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="panel">
      <div className="list-toolbar">
        <div>
          <span>TaskList</span>
          <h1>Available earning tasks</h1>
        </div>
        <label className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks or buyer" /></label>
      </div>

      {loading && <div className="loader">Loading available tasks...</div>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filteredTasks.length === 0 && <p className="empty-state">No matching tasks are available right now.</p>}

      <div className="task-grid">
        {filteredTasks.map((task) => (
          <article className="task-card" key={task._id}>
            <img src={task.image || 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop'} alt={task.title} />
            <h2>{task.title}</h2>
            <p>{task.buyerName}</p>
            <div className="task-meta">
              <span><Coins size={16} /> {task.payableAmount} coins</span>
              <span><UsersRound size={16} /> {task.requiredWorkers} workers</span>
              <span><CalendarDays size={16} /> {task.completionDate}</span>
            </div>
            <Link className="primary-btn" to={`/dashboard/tasks/${task._id}`}>View Details</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
