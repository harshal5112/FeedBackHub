import { useCallback, useEffect, useState } from 'react';
import api, { errorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import FeedbackItem from '../components/FeedbackItem';

const cards = { total: 'Total feedback', averageRating: 'Average rating', pending: 'Pending', reviewed: 'Reviewed' };

export default function Dashboard() {
  const { logout } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const handle = useCallback((err) => {
    if (err.response?.status === 401) logout();
    else setError(errorMessage(err));
  }, [logout]);

  const load = useCallback(async () => {
    try {
      const [stats, list] = await Promise.all([api.get('/dashboard/stats'), api.get('/feedback')]);
      setData({ stats: stats.data.data, list: list.data.data });
      setError('');
    } catch (err) {
      handle(err);
    }
  }, [handle]);

  // Load once on mount.
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const act = async (request) => {
    try {
      await request();
      await load();
    } catch (err) {
      handle(err);
    }
  };

  return (
    <div className="min-h-screen md:flex">
      <aside className="flex items-center justify-between border-b border-slate-200 bg-white p-4 md:w-52 md:flex-col md:items-start md:justify-start md:gap-6 md:border-r">
        <strong className="text-indigo-700">FeedbackHub</strong>
        <nav className="flex gap-4 md:flex-col">
          <a className="link" href="#overview">Dashboard</a>
          <a className="link" href="#feedback">Feedback</a>
          <button className="link text-left" onClick={logout}>Log out</button>
        </nav>
      </aside>
      <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
        <h1 id="overview" className="text-2xl font-semibold">Dashboard</h1>
        {error && <p role="alert" className="error">{error} <button className="link" onClick={load}>Try again</button></p>}
        {!data && !error && <p>Loading…</p>}
        {data && (
          <>
            <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {Object.entries(cards).map(([key, label]) => (
                <div key={key} className="card"><dt className="text-sm text-slate-500">{label}</dt><dd className="text-2xl font-semibold">{data.stats[key]}</dd></div>
              ))}
            </dl>
            <h2 id="feedback" className="text-lg font-semibold">Feedback</h2>
            {!data.list.length && <p>No feedback yet. Share the home page with your customers.</p>}
            <ul className="space-y-3">
              {data.list.map((item) => (
                <FeedbackItem key={item._id} item={item}
                  onToggle={() => act(() => api.patch(`/feedback/${item._id}/status`, { status: item.status === 'pending' ? 'reviewed' : 'pending' }))}
                  onDelete={() => window.confirm(`Delete feedback from ${item.customerName}?`) && act(() => api.delete(`/feedback/${item._id}`))} />
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
