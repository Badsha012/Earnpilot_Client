import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  useEffect(() => { api.get('/payments/mine').then(({ data }) => setPayments(data)); }, []);
  return (
    <div className="panel">
      <h1>Payment History</h1>
      <div className="table-wrap"><table><tbody>{payments.map((item) => <tr key={item._id}><td>{item.transactionId}</td><td>{item.coins} coins</td><td>${item.dollars}</td><td>{new Date(item.date).toLocaleDateString()}</td></tr>)}</tbody></table></div>
    </div>
  );
}
