import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { useAuth } from '../../state/AuthContext.jsx';

export default function MyTasks() {
  const { refreshUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const load = () => api.get('/tasks/mine').then(({ data }) => setTasks(data));
  useEffect(() => { load(); }, []);
  const remove = async (id) => {
    await api.delete(`/tasks/${id}`);
    await refreshUser();
    load();
  };
  const quickUpdate = async (task) => {
    const title = prompt('Update title', task.title);
    if (!title) return;
    await api.patch(`/tasks/${task._id}`, { title, detail: task.detail, submissionInfo: task.submissionInfo });
    load();
  };
  return (
    <div className="panel">
      <h1>My Task's</h1>
      <div className="table-wrap"><table><tbody>{tasks.map((task) => <tr key={task._id}><td>{task.title}</td><td>{task.requiredWorkers}</td><td>{task.payableAmount}</td><td>{task.completionDate}</td><td><button onClick={() => quickUpdate(task)}>Update</button><button className="danger" onClick={() => remove(task._id)}>Delete</button></td></tr>)}</tbody></table></div>
    </div>
  );
}
