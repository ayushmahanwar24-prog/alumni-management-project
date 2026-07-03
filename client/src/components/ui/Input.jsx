export const Input = ({ error, label, ...props }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
    <input
      className="h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      {...props}
    />
    {error ? <span className="mt-1 block text-sm text-red-600">{error}</span> : null}
  </label>
);
