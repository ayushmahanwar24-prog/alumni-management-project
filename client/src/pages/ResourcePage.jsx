import { Search } from "lucide-react";

export const ResourcePage = ({
  title,
  description,
  columns,
  items,
  isLoading,
  emptyText,
  search,
  onSearch
}) => {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="rounded-md border border-line bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </section>

      {onSearch && (
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full rounded-md border border-line bg-white py-2 pl-10 pr-4 text-sm"
          />
        </div>
      )}

      <div className="overflow-x-auto rounded-md border border-line bg-white shadow-sm">
        {isLoading ? (
          <div className="flex items-center justify-center px-6 py-12">
            <p className="text-sm text-muted">Loading...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex items-center justify-center px-6 py-12">
            <p className="text-sm text-muted">{emptyText}</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-line bg-surface">
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-line hover:bg-surface">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-sm text-ink">
                      {item[col.key] || "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
