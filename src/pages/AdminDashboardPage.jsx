import { BarChart3, Settings2, Shield, UsersRound, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/http";
import SectionHeader from "../components/common/SectionHeader";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../lib/utils";

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [providers, setProviders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [settings, setSettings] = useState(null);
  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "ADMIN",
    scope: "LOCAL"
  });
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const [
      dashboardResponse,
      usersResponse,
      providersResponse,
      bookingsResponse,
      settingsResponse
    ] = await Promise.all([
      api.get("/admin/dashboard"),
      api.get("/admin/users"),
      api.get("/admin/providers"),
      api.get("/admin/bookings"),
      api.get("/admin/settings")
    ]);

    setDashboard(dashboardResponse.data);
    setUsers(usersResponse.data.users || []);
    setProviders(providersResponse.data.providers || []);
    setBookings(bookingsResponse.data.bookings || []);
    setSettings(settingsResponse.data.settings);
  };

  useEffect(() => {
    loadData().catch(() => {
      setDashboard(null);
      setUsers([]);
      setProviders([]);
      setBookings([]);
      setSettings(null);
    });
  }, []);

  const metrics = useMemo(() => {
    if (!dashboard?.metrics) {
      return [];
    }

    return [
      { label: "Users", value: dashboard.metrics.users, icon: UsersRound },
      { label: "Providers", value: dashboard.metrics.providers, icon: Wrench },
      { label: "Bookings", value: dashboard.metrics.bookings, icon: BarChart3 },
      {
        label: "Revenue",
        value: formatCurrency(dashboard.metrics.revenue),
        icon: Shield
      }
    ];
  }, [dashboard]);

  const approveProvider = async (providerId) => {
    await api.patch(`/admin/providers/${providerId}/approve`);
    setMessage("Provider approved successfully.");
    await loadData();
  };

  const toggleUser = async (targetUser) => {
    await api.patch(`/admin/users/${targetUser._id}`, {
      isActive: !targetUser.isActive
    });
    setMessage("User status updated.");
    await loadData();
  };

  const saveSettings = async () => {
    await api.patch("/admin/settings", settings);
    setMessage("Platform settings updated.");
    await loadData();
  };

  const createAdmin = async (event) => {
    event.preventDefault();
    await api.post("/admin/admins", newAdmin);
    setMessage("Admin created successfully.");
    setNewAdmin({
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "ADMIN",
      scope: "LOCAL"
    });
    await loadData();
  };

  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeader
        eyebrow={user?.role === "SUPER_ADMIN" ? "Super admin" : "Admin"}
        title="Platform control center"
        description="Monitor growth, approve providers, manage users and bookings, and adjust platform settings from one operations dashboard."
      />

      {message && (
        <div className="rounded-[24px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">
          {message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="glass-card rounded-[28px] p-5">
              <Icon className="text-coral" />
              <p className="mt-4 font-display text-3xl font-bold">{metric.value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{metric.label}</p>
            </div>
          );
        })}
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card rounded-[30px] p-6">
          <div className="mb-5 flex items-center gap-3">
            <Wrench className="text-coral" />
            <h2 className="font-display text-3xl font-bold">Provider approvals</h2>
          </div>
          <div className="space-y-4">
            {providers.map((provider) => (
              <div
                key={provider._id}
                className="rounded-[24px] bg-slate-100/80 p-5 dark:bg-white/10"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{provider.user?.name}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {provider.serviceCategories?.join(", ")} • {provider.area}, {provider.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => approveProvider(provider._id)}
                    disabled={provider.approved}
                    className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-slate-900"
                  >
                    {provider.approved ? "Approved" : "Approve"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[30px] p-6">
          <div className="mb-5 flex items-center gap-3">
            <Settings2 className="text-coral" />
            <h2 className="font-display text-3xl font-bold">Platform settings</h2>
          </div>
          {settings && (
            <div className="space-y-4">
              <input
                value={settings.supportPhone || ""}
                onChange={(event) =>
                  setSettings((current) => ({ ...current, supportPhone: event.target.value }))
                }
                placeholder="Support phone"
                className="h-12 w-full rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
              />
              <input
                value={settings.supportEmail || ""}
                onChange={(event) =>
                  setSettings((current) => ({ ...current, supportEmail: event.target.value }))
                }
                placeholder="Support email"
                className="h-12 w-full rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
              />
              <input
                type="number"
                value={settings.platformFeePercent || 0}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    platformFeePercent: Number(event.target.value)
                  }))
                }
                placeholder="Platform fee %"
                className="h-12 w-full rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
              />
              {user?.role === "SUPER_ADMIN" && (
                <button
                  type="button"
                  onClick={saveSettings}
                  className="h-12 w-full rounded-2xl bg-ink px-4 font-semibold text-white dark:bg-white dark:text-slate-900"
                >
                  Save settings
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="glass-card rounded-[30px] p-6">
          <div className="mb-5 flex items-center gap-3">
            <UsersRound className="text-coral" />
            <h2 className="font-display text-3xl font-bold">Users</h2>
          </div>
          <div className="space-y-3">
            {users.slice(0, 8).map((entry) => (
              <div
                key={entry._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] bg-slate-100/80 p-4 dark:bg-white/10"
              >
                <div>
                  <p className="font-semibold">{entry.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {entry.role} • {entry.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleUser(entry)}
                  className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold dark:border-white/10"
                >
                  {entry.isActive ? "Deactivate" : "Activate"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[30px] p-6">
          <div className="mb-5 flex items-center gap-3">
            <BarChart3 className="text-coral" />
            <h2 className="font-display text-3xl font-bold">Recent bookings</h2>
          </div>
          <div className="space-y-3">
            {bookings.slice(0, 8).map((booking) => (
              <div
                key={booking._id}
                className="rounded-[24px] bg-slate-100/80 p-4 dark:bg-white/10"
              >
                <p className="font-semibold">{booking.service?.title}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {booking.user?.name} with {booking.provider?.user?.name}
                </p>
                <p className="mt-2 text-sm font-semibold text-coral">
                  {booking.bookingStatus} • {formatCurrency(booking.pricing?.totalAmount)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {user?.role === "SUPER_ADMIN" && (
        <section className="glass-card rounded-[30px] p-6">
          <div className="mb-5 flex items-center gap-3">
            <Shield className="text-coral" />
            <h2 className="font-display text-3xl font-bold">Create admin</h2>
          </div>
          <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" onSubmit={createAdmin}>
            <input
              value={newAdmin.name}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Name"
              required
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            />
            <input
              value={newAdmin.email}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, email: event.target.value }))
              }
              placeholder="Email"
              required
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            />
            <input
              value={newAdmin.phone}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, phone: event.target.value }))
              }
              placeholder="Phone"
              required
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            />
            <input
              value={newAdmin.password}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, password: event.target.value }))
              }
              placeholder="Password"
              required
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            />
            <select
              value={newAdmin.role}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, role: event.target.value }))
              }
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            >
              <option value="ADMIN">ADMIN</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            </select>
            <select
              value={newAdmin.scope}
              onChange={(event) =>
                setNewAdmin((current) => ({ ...current, scope: event.target.value }))
              }
              className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
            >
              <option value="LOCAL">LOCAL</option>
              <option value="REGIONAL">REGIONAL</option>
              <option value="PLATFORM">PLATFORM</option>
            </select>
            <button
              type="submit"
              className="h-12 rounded-2xl bg-ink px-4 font-semibold text-white dark:bg-white dark:text-slate-900"
            >
              Create admin
            </button>
          </form>
        </section>
      )}
    </div>
  );
};

export default AdminDashboardPage;
