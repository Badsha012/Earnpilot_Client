import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const load = () => api.get('/users').then(({ data }) => setUsers(data));
  useEffect(() => { load(); }, []);
  const changeRole = async (email, role) => {
    await api.patch(`/users/${email}/role`, { role });
    load();
  };
  const remove = async (email) => {
    await api.delete(`/users/${email}`);
    load();
  };
  return (
    <div className="panel">
      <h1>Manage Users</h1>
      <div className="table-wrap"><table><tbody>{users.map((user) => <tr key={user.email}><td><img className="tiny" src={user.photo} alt={user.name} /> {user.name}</td><td>{user.email}</td><td>{user.coin}</td><td><select value={user.role} onChange={(e) => changeRole(user.email, e.target.value)}><option>Admin</option><option>Buyer</option><option>Worker</option></select></td><td><button className="danger" onClick={() => remove(user.email)}>Remove</button></td></tr>)}</tbody></table></div>
    </div>
  );
}
