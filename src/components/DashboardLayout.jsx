import { NavLink, Outlet } from 'react-router-dom';
import { Bell, Coins, Home, ListChecks, PlusCircle, Receipt, Users, WalletCards } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../state/AuthContext.jsx';
import api from '../lib/api';

const links = {
  Worker: [
    ['Home', '/dashboard/worker-home', Home],
    ['TaskList', '/dashboard/tasks', ListChecks],
    ['My Submissions', '/dashboard/my-submissions', Receipt],
    ['Withdrawals', '/dashboard/withdrawals', WalletCards]
  ],
  Buyer: [
    ['Home', '/dashboard/buyer-home', Home],
    ['Add new Tasks', '/dashboard/add-task', PlusCircle],
    ["My Task's", '/dashboard/my-tasks', ListChecks],
    ['Purchase Coin', '/dashboard/purchase-coin', Coins],
    ['Payment history', '/dashboard/payment-history', Receipt]
  ],
  Admin: [
    ['Home', '/dashboard/admin-home', Home],
    ['Manage Users', '/dashboard/manage-users', Users],
    ['Manage Task', '/dashboard/manage-tasks', ListChecks],
    ['Withdrawals', '/dashboard/withdrawals', WalletCards]
  ]
};

export default function DashboardLayout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get('/notifications').then(({ data }) => setNotifications(data)).catch(() => setNotifications([]));
  }, []);

  return (
    <div className="dash">
      <aside className="sidebar">
        <div className="dash-brand">EarnPilot</div>
        <div className="profile-row">
          <img src={user.photo} alt={user.name} />
          <div><strong>{user.name}</strong><span>{user.role}</span></div>
        </div>
        <span className="coin-pill"><Coins size={16} /> {user.coin} coins</span>
        <nav className="side-nav">
          {(links[user.role] || []).map(([label, href, Icon]) => (
            <NavLink to={href} key={href}><Icon size={18} /> {label}</NavLink>
          ))}
        </nav>
      </aside>
      <section className="dash-main" onClick={() => open && setOpen(false)}>
        <header className="dash-head">
          <div><strong>{user.role} Dashboard</strong><span>Track tasks, coins, and approvals in one place.</span></div>
          <button className="icon-btn" onClick={(event) => { event.stopPropagation(); setOpen(!open); }} title="Notifications">
            <Bell size={19} />
          </button>
          {open && (
            <div className="notification-pop">
              {notifications.length ? notifications.map((item) => <p key={item._id}>{item.message}</p>) : <p>No notifications yet.</p>}
            </div>
          )}
        </header>
        <Outlet />
      </section>
    </div>
  );
}
