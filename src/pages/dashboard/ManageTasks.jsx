import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function ManageTasks() {
  const [tasks, setTasks] = useState([]);
  const load = () => api.get('/tasks').then(({ data }) => setTasks(data));
  useEffect(() => { load(); }, []);
  const remove = async (id) => {
    await api.delete(`/tasks/${id}`);
    load();
  };
  return (
    <div className="panel">
      <h1>Manage Task</h1>
      <div className="table-wrap"><table><tbody>{tasks.map((task) => <tr key={task._id}><td>{task.title}</td><td>{task.buyerName}</td><td>{task.requiredWorkers}</td><td>{task.payableAmount}</td><td><button className="danger" onClick={() => remove(task._id)}>Delete Task</button></td></tr>)}</tbody></table></div>
    </div>
  );
}
