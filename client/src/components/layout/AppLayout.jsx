import { Bell, BriefcaseBusiness, CalendarDays, LayoutDashboard, LogOut, Menu, Users } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "../ui/Button.jsx";
import { useAuthStore } from "../../store/authStore.js";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Alumni", icon: Users, href: "/alumni" },
  { label: "Events", icon: CalendarDays, href: "/events" },
  { label: "Jobs", icon: BriefcaseBusiness, href: "/jobs" }
];

export const AppLayout = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();
  const currentPage = navItems.find((item) => item.href === location.pathname)?.label || "Dashboard";

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white px-4 py-5 lg:block">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-ink text-sm font-bold text-white">
            AM
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">AlumniSync</p>
            <p className="text-xs text-muted">Cloud alumni platform</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-slate-100 text-ink" : "text-muted hover:bg-slate-50 hover:text-ink"
                }`
              }
              end
              to={item.href}
              key={item.label}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-line bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Alumni Management</p>
              <h1 className="truncate text-lg font-semibold text-ink sm:text-xl">{currentPage}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                aria-label="Main menu"
                className="grid h-10 w-10 place-items-center rounded-md border border-line bg-white text-muted hover:text-ink lg:hidden"
                type="button"
              >
                <Menu className="h-4 w-4" />
              </button>
              <button
                aria-label="Notifications"
                className="grid h-10 w-10 place-items-center rounded-md border border-line bg-white text-muted hover:text-ink"
                type="button"
              >
                <Bell className="h-4 w-4" />
              </button>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-ink">{user?.name}</p>
                <p className="text-xs text-muted">{user?.email}</p>
              </div>
              <Button onClick={logout} variant="secondary">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
          <nav className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
            {navItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-slate-100 text-ink" : "text-muted hover:bg-slate-50 hover:text-ink"
                  }`
                }
                end
                key={item.label}
                to={item.href}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
