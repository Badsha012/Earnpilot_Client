import { useEffect, useState } from 'react';
import api from '../../lib/api';
import StatGrid from '../../components/StatGrid.jsx';

export default function AdminHome() {
  const [stats, setStats] = useState({});
  const [withdrawals, setWithdrawals] = useState([]);
  const load = () => {
    api.get('/stats').then(({ data }) => setStats(data));
    api.get('/withdrawals/pending').then(({ data }) => setWithdrawals(data));
  };
  useEffect(load, []);
  const approve = async (id) => {
    await api.patch(`/withdrawals/${id}/approve`);
    load();
  };
  return (
    <div className="panel">
      <StatGrid stats={[
        { label: 'Total Worker', value: stats.totalWorker || 0 },
        { label: 'Total Buyer', value: stats.totalBuyer || 0 },
        { label: 'Total Available Coin', value: stats.totalCoin || 0 },
        { label: 'Total Payments', value: `$${stats.totalPayments || 0}` }
      ]} />
      <h2>Withdraw Request</h2>
      <div className="table-wrap"><table><tbody>{withdrawals.map((item) => <tr key={item._id}><td>{item.workerName}</td><td>{item.withdrawalCoin} coins</td><td>${item.withdrawalAmount}</td><td>{item.paymentSystem}</td><td><button onClick={() => approve(item._id)}>Payment Success</button></td></tr>)}</tbody></table></div>
    </div>
  );
}
