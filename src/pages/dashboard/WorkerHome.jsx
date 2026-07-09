import { useEffect, useState } from 'react';
import api from '../../lib/api';
import StatGrid from '../../components/StatGrid.jsx';

export default function WorkerHome() {
  const [stats, setStats] = useState({});
  const [approved, setApproved] = useState([]);
  useEffect(() => {
    api.get('/stats').then(({ data }) => setStats(data));
    api.get('/submissions/approved').then(({ data }) => setApproved(data));
  }, []);
  return (
    <div className="panel">
      <StatGrid stats={[
        { label: 'Total Submission', value: stats.totalSubmissions || 0 },
        { label: 'Pending Submission', value: stats.pendingSubmissions || 0 },
        { label: 'Total Earning', value: stats.totalEarning || 0 }
      ]} />
      <h2>Approved Submission</h2>
      <div className="table-wrap"><table><tbody>{approved.map((item) => <tr key={item._id}><td>{item.taskTitle}</td><td>{item.payableAmount} coins</td><td>{item.buyerName}</td><td><span className="status ok">{item.status}</span></td></tr>)}</tbody></table></div>
    </div>
  );
}
