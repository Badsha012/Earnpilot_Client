import { useState } from 'react';
import { useAuth } from '../../state/AuthContext.jsx';
import api from '../../lib/api';

export default function Withdrawals() {
  const { user } = useAuth();
  const [coin, setCoin] = useState(200);
  const [paymentSystem, setPaymentSystem] = useState('Bkash');
  const [accountNumber, setAccountNumber] = useState('');
  const [message, setMessage] = useState('');
  if (user.role === 'Admin') return <p className="panel">Admin withdrawal approvals are available on Admin Home.</p>;
  const submit = async (event) => {
    event.preventDefault();
    await api.post('/withdrawals', { withdrawalCoin: coin, paymentSystem, accountNumber });
    setMessage('Withdrawal request submitted for admin review.');
  };
  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h1>Withdrawals</h1>
      <p>User Total Earning: {user.coin} coins | Withdrawal amount: ${(user.coin / 20).toFixed(2)}</p>
      {user.coin < 200 ? <p className="error">Insufficient coin</p> : <>
        <input type="number" min="200" max={user.coin} value={coin} onChange={(e) => setCoin(Number(e.target.value))} />
        <input readOnly value={`$${(coin / 20).toFixed(2)}`} />
        <select value={paymentSystem} onChange={(e) => setPaymentSystem(e.target.value)}><option>Stripe</option><option>Bkash</option><option>Rocket</option><option>Nagad</option></select>
        <input placeholder="Account Number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
        <button className="primary-btn">Withdraw</button>
      </>}
      {message && <p className="success">{message}</p>}
    </form>
  );
}
