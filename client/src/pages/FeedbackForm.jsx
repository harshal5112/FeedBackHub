import { useState } from 'react';
import api, { errorMessage } from '../services/api';
import StarRating from '../components/StarRating';

const empty = { customerName: '', rating: 0, comment: '' };

function check({ customerName, rating, comment }) {
  const errors = {};
  if (customerName.trim().length < 2) errors.customerName = 'Enter your name (at least 2 characters)';
  if (!rating) errors.rating = 'Choose a rating';
  if (comment.trim().length < 5) errors.comment = 'Write at least 5 characters';
  return errors;
}

export default function FeedbackForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, error: '', done: false });
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = check(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ busy: true, error: '', done: false });
    try {
      await api.post('/feedback', form);
      setForm(empty);
      setStatus({ busy: false, error: '', done: true });
    } catch (err) {
      setStatus({ busy: false, error: errorMessage(err), done: false });
    }
  };

  return (
    <main className="mx-auto max-w-md p-4">
      <form onSubmit={submit} noValidate className="card mt-8 space-y-4">
        <h1 className="text-2xl font-semibold">How was your visit?</h1>
        {status.done && <p role="status" className="text-green-700">Thank you. Your feedback was sent.</p>}
        <label className="block">Your name
          <input className="input" maxLength={60} value={form.customerName} onChange={(e) => set('customerName', e.target.value)} />
          {errors.customerName && <span className="error block">{errors.customerName}</span>}
        </label>
        <div>
          <StarRating value={form.rating} onChange={(n) => set('rating', n)} />
          {errors.rating && <p className="error">{errors.rating}</p>}
        </div>
        <label className="block">Your feedback
          <textarea className="input" rows={4} maxLength={1000} value={form.comment} onChange={(e) => set('comment', e.target.value)} />
          {errors.comment && <span className="error block">{errors.comment}</span>}
        </label>
        {status.error && <p role="alert" className="error">{status.error}</p>}
        <button className="btn w-full" disabled={status.busy}>{status.busy ? 'Sending…' : 'Send feedback'}</button>
      </form>
    </main>
  );
}
