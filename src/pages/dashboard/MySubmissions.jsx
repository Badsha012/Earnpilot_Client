import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function MySubmissions() {
  const [data, setData] = useState({ items: [], page: 1, pages: 1 });
  const load = (page = 1) => api.get(`/submissions/mine?page=${page}`).then(({ data }) => setData(data));
  useEffect(() => { load(); }, []);
  return (
    <div className="panel">
      <h1>My Submission</h1>
      <div className="table-wrap"><table><tbody>{data.items.map((item) => <tr key={item._id}><td>{item.taskTitle}</td><td>{item.payableAmount}</td><td>{item.buyerName}</td><td><span className={`status ${item.status}`}>{item.status}</span></td></tr>)}</tbody></table></div>
      <div className="pager">
        <button disabled={data.page <= 1} onClick={() => load(data.page - 1)}>Previous</button>
        <span>Page {data.page} of {data.pages}</span>
        <button disabled={data.page >= data.pages} onClick={() => load(data.page + 1)}>Next</button>
      </div>
    </div>
  );
}
