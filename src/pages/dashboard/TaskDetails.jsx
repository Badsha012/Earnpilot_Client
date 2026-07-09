import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../lib/api';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [submissionDetails, setSubmissionDetails] = useState('');
  useEffect(() => { api.get(`/tasks/${id}`).then(({ data }) => setTask(data)); }, [id]);
  const submit = async (event) => {
    event.preventDefault();
    await api.post('/submissions', { taskId: id, submissionDetails });
    navigate('/dashboard/my-submissions');
  };
  if (!task) return <div className="loader">Loading task...</div>;
  return (
    <section className="panel detail">
      <img src={task.image} alt={task.title} />
      <h1>{task.title}</h1>
      <p>{task.detail}</p>
      <p><strong>Buyer:</strong> {task.buyerName}</p>
      <p><strong>Payable:</strong> {task.payableAmount} coins</p>
      <p><strong>Submission instruction:</strong> {task.submissionInfo}</p>
      <form onSubmit={submit}>
        <label>Submission Details<textarea required value={submissionDetails} onChange={(e) => setSubmissionDetails(e.target.value)} /></label>
        <button className="primary-btn">Submit Proof</button>
      </form>
    </section>
  );
}
