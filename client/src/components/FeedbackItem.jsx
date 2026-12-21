export default function FeedbackItem({ item, onToggle, onDelete }) {
  return (
    <li className="card">
      <div className="flex flex-wrap justify-between gap-2">
        <strong className="break-all">{item.customerName}</strong>
        <span className="text-sm text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</span>
      </div>
      <p className="text-amber-600" aria-label={`${item.rating} out of 5`}>{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</p>
      <p className="my-2 whitespace-pre-wrap break-words">{item.comment}</p>
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-sm capitalize">{item.status}</span>
        <button className="link" onClick={onToggle}>Mark as {item.status === 'pending' ? 'reviewed' : 'pending'}</button>
        <button className="link !text-red-700" onClick={onDelete}>Delete</button>
      </div>
    </li>
  );
}
