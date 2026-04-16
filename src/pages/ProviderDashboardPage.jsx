import { Clock3, IndianRupee, Layers3, TimerReset } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/http";
import SectionHeader from "../components/common/SectionHeader";
import { formatCurrency, formatDateTime } from "../lib/utils";

const ProviderDashboardPage = () => {
  const [provider, setProvider] = useState(null);
  const [bookings, setBookings] = useState([]);

  const loadData = async () => {
    const [providerResponse, bookingResponse] = await Promise.all([
      api.get("/providers/me"),
      api.get("/bookings/mine")
    ]);
    setProvider(providerResponse.data.provider);
    setBookings(bookingResponse.data.bookings || []);
  };

  useEffect(() => {
    loadData().catch(() => {
      setProvider(null);
      setBookings([]);
    });
  }, []);

  const stats = useMemo(() => {
    const revenue = bookings
      .filter((booking) => booking.paymentStatus === "PAID")
      .reduce((sum, booking) => sum + (booking.pricing?.totalAmount || 0), 0);

    return [
      { label: "Pending requests", value: bookings.filter((b) => b.bookingStatus === "REQUESTED").length, icon: Layers3 },
      { label: "Avg response", value: `${provider?.responseTimeMinutes || 0} mins`, icon: TimerReset },
      { label: "Jobs completed", value: provider?.jobsCompleted || 0, icon: Clock3 },
      { label: "Revenue tracked", value: formatCurrency(revenue), icon: IndianRupee }
    ];
  }, [bookings, provider]);

  const updateStatus = async (bookingId, status) => {
    await api.patch(`/bookings/${bookingId}/status`, {
      status,
      note: `Updated to ${status} from provider dashboard`
    });
    await loadData();
  };

  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeader
        eyebrow="Provider desk"
        title="Manage incoming jobs and keep customers updated"
        description="Providers can review bookings, accept or reject them, move jobs through the timeline, and keep pricing transparent."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card rounded-[28px] p-5">
              <Icon className="text-coral" />
              <p className="mt-4 font-display text-3xl font-bold">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {provider && (
        <section className="glass-card rounded-[30px] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-coral">Profile status</p>
              <h2 className="mt-2 font-display text-3xl font-bold">{provider.user?.name}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {provider.approved ? "Approved and live" : "Pending admin approval"} •{" "}
                {provider.area}, {provider.city}
              </p>
            </div>
            <div className="rounded-[24px] bg-slate-100/80 px-4 py-3 dark:bg-white/10">
              <p className="text-sm font-semibold">Pricing starts at</p>
              <p className="mt-2 text-2xl font-bold text-coral">
                {formatCurrency(provider.pricingCatalog?.[0]?.basePrice || 0)}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="grid gap-6">
        {bookings.map((booking) => (
          <article key={booking._id} className="glass-card rounded-[30px] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-coral">
                  {booking.bookingCode}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {booking.service?.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {booking.user?.name} • {formatDateTime(booking.scheduledAt)}
                </p>
              </div>
              <div className="rounded-[24px] bg-slate-100/80 px-4 py-3 dark:bg-white/10">
                <p className="text-sm font-semibold">{booking.bookingStatus}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {formatCurrency(booking.pricing?.totalAmount)}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {[
                "ACCEPTED",
                "ON_THE_WAY",
                "IN_PROGRESS",
                "COMPLETED",
                "REJECTED"
              ].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateStatus(booking._id, status)}
                  className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold dark:border-white/10"
                >
                  {status.replaceAll("_", " ")}
                </button>
              ))}
            </div>
          </article>
        ))}

        {!bookings.length && (
          <div className="glass-card rounded-[30px] p-10 text-center text-slate-600 dark:text-slate-300">
            Once customers book you, the requests will appear here for quick status updates.
          </div>
        )}
      </section>
    </div>
  );
};

export default ProviderDashboardPage;
