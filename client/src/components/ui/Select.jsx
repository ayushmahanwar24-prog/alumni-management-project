export const Select = ({ children, label, ...props }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
    <select
      className="h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      {...props}
    >
      {children}
    </select>
  </label>
);
