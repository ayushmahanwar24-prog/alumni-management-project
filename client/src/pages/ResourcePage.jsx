import { Plus, Search } from "lucide-react";
import { Button } from "../components/ui/Button.jsx";

export const ResourcePage = ({
  columns,
  createForm,
  description,
  emptyText,
  items,
  isLoading,
  onCreate,
  onSearch,
  search,
  title
}) => (
  <div className="mx-auto max-w-7xl space-y-6">
    <section className="flex flex-col gap-4 rounded-md border border-line bg-white p-5 shadow-sm sm:p-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-ink">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>
      </div>
      {onCreate ? (
        <Button form={`${title.toLowerCase()}-form`} type="submit">
          <Plus className="h-4 w-4" />
          Add {title.slice(0, -1)}
        </Button>
      ) : null}
    </section>

    {createForm ? (
      <section className="rounded-md border border-line bg-white p-5 shadow-sm">
        <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" id={`${title.toLowerCase()}-form`} onSubmit={onCreate}>
          {createForm}
        </form>
      </section>
    ) : null}

    <section className="rounded-md border border-line bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            className="h-10 w-full rounded-md border border-line bg-white pl-9 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}`}
            type="search"
            value={search}
          />
        </div>
        <p className="text-sm text-muted">{items.length} records</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              {columns.map((column) => (
                <th className="px-4 py-3 font-semibold" key={column.key}>
                  {column.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td className="px-4 py-12 text-center text-sm text-muted" colSpan={columns.length + 1}>
                  Loading {title.toLowerCase()}...
                </td>
              </tr>
            ) : items.length ? (
              items.map((item) => (
                <tr className="border-b border-line last:border-0" key={item.id}>
                  {columns.map((column) => (
                    <td className="whitespace-nowrap px-4 py-4 text-ink" key={column.key}>
                      {column.render ? column.render(item) : item[column.key] || "-"}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-4 py-4 text-right">
                    <button className="font-semibold text-brand-700 hover:text-brand-600" type="button">
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-12 text-center text-sm text-muted" colSpan={columns.length + 1}>
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  </div>
);
