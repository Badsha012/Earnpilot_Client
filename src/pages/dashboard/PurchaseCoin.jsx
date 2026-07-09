import api from '../../lib/api';
import { useAuth } from '../../state/AuthContext.jsx';

const packs = [
  [10, 1],
  [150, 10],
  [500, 20],
  [1000, 35]
];

export default function PurchaseCoin() {
  const { refreshUser } = useAuth();
  const buy = async (coins, dollars) => {
    await api.post('/payments', { coins, dollars });
    await refreshUser();
    alert(`Dummy payment successful: ${coins} coins added.`);
  };
  return (
    <div className="task-grid">
      {packs.map(([coins, dollars]) => <button className="coin-card" key={coins} onClick={() => buy(coins, dollars)}><strong>{coins} coins</strong><span>= ${dollars}</span></button>)}
    </div>
  );
}
