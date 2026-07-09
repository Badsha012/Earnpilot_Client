import { useEffect, useState } from 'react';
import api from '../../lib/api';
import StatGrid from '../../components/StatGrid.jsx';

export default function BuyerHome() {
  const [stats, setStats] = useState({});
  const [subs, setSubs] = useState([]);
  const load = () => {
    api.get('/stats').then(({ data }) => setStats(data));
    api.get('/submissions/review').then(({ data }) => setSubs(data));
  };
  useEffect(load, []);
  const decide = async (id, status) => {
    await api.patch(`/submissions/${id}/status`, { status });
    load();
  };
  return (
    <div className="panel">
      <StatGrid stats={[
        { label: 'Total Task Count', value: stats.totalTasks || 0 },
        { label: 'Pending Task', value: stats.pendingTasks || 0 },
        { label: 'Total Payment Paid', value: stats.totalPaid || 0 }
      ]} />
      <h2>Task To Review</h2>
      <div className="table-wrap"><table><tbody>{subs.map((sub) => <tr key={sub._id}><td>{sub.workerName}</td><td>{sub.taskTitle}</td><td>{sub.payableAmount}</td><td>{sub.submissionDetails}</td><td><button onClick={() => decide(sub._id, 'approved')}>Approve</button><button className="danger" onClick={() => decide(sub._id, 'rejected')}>Reject</button></td></tr>)}</tbody></table></div>
    </div>
  );
}
