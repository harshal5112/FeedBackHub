export default function StarRating({ value, onChange }) {
  return (
    <div role="group" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button type="button" key={n} aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={value === n}
          onClick={() => onChange(n)} className={`p-1 text-4xl ${n <= value ? 'text-amber-500' : 'text-slate-300'}`}>★</button>
      ))}
    </div>
  );
}
