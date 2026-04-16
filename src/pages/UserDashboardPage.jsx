import { MessageCircleMore, Star } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/http";
import SectionHeader from "../components/common/SectionHeader";
import { createBookingShareLink, formatCurrency, formatDateTime } from "../lib/utils";

const UserDashboardPage = () => {
  const [bookings, setBookings] = useState([]);
  const [reviewDrafts, setReviewDrafts] = useState({});
  const [feedback, setFeedback] = useState("");

  const loadBookings = async () => {
    const { data } = await api.get("/bookings/mine");
    setBookings(data.bookings || []);
  };

  useEffect(() => {
    loadBookings().catch(() => setBookings([]));
  }, []);

  const handleReviewSubmit = async (bookingId) => {
    const draft = reviewDrafts[bookingId];

    if (!draft?.rating) {
      return;
    }

    try {
      await api.post("/reviews", {
        bookingId,
        rating: Number(draft.rating),
        comment: draft.comment
      });

      setFeedback("Review submitted successfully.");
      setReviewDrafts((current) => ({
        ...current,
        [bookingId]: { rating: "", comment: "" }
      }));
    } catch (error) {
      setFeedback(error.response?.data?.message || "Unable to submit review.");
    }
  };

  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeader
        eyebrow="Dashboard"
        title="Track bookings, share updates, and rate completed work"
        description="Users can see status changes, open a quick WhatsApp share, and review technicians once the job is completed."
      />

      {feedback && (
        <div className="rounded-[24px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">
          {feedback}
        </div>
      )}

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <article key={booking._id} className="glass-card rounded-[30px] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-coral">
                  {booking.bookingCode}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold">
                  {booking.service?.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Scheduled for {formatDateTime(booking.scheduledAt)} with{" "}
                  {booking.provider?.user?.name}
                </p>
              </div>
              <div className="rounded-[24px] bg-slate-100/80 px-4 py-3 text-right dark:bg-white/10">
                <p className="text-xs uppercase tracking-wide text-slate-500">Status</p>
                <p className="mt-2 text-lg font-bold">{booking.bookingStatus}</p>
                <p className="text-sm text-slate-500">{formatCurrency(booking.pricing?.totalAmount)}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={createBookingShareLink(booking)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircleMore size={16} />
                Share booking
              </a>
              <a
                href={`https://wa.me/${booking.provider?.user?.phone || ""}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/10 px-4 py-2.5 text-sm font-semibold dark:border-white/10"
              >
                Chat with provider
              </a>
            </div>

            <div className="mt-6 rounded-[28px] bg-slate-100/80 p-5 dark:bg-white/10">
              <p className="font-semibold">Status timeline</p>
              <div className="mt-4 grid gap-3">
                {(booking.timeline || []).map((entry, index) => (
                  <div
                    key={`${entry.status}-${index}`}
                    className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-coral" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {entry.status}
                      </p>
                      <p>{entry.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {booking.bookingStatus === "COMPLETED" && (
              <div className="mt-6 rounded-[28px] border border-dashed border-ink/10 p-5 dark:border-white/10">
                <p className="font-semibold">Rate this booking</p>
                <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr_auto]">
                  <select
                    value={reviewDrafts[booking._id]?.rating || ""}
                    onChange={(event) =>
                      setReviewDrafts((current) => ({
                        ...current,
                        [booking._id]: {
                          ...current[booking._id],
                          rating: event.target.value
                        }
                      }))
                    }
                    className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
                  >
                    <option value="">Select rating</option>
                    {[5, 4, 3, 2, 1].map((value) => (
                      <option key={value} value={value}>
                        {value} stars
                      </option>
                    ))}
                  </select>
                  <input
                    value={reviewDrafts[booking._id]?.comment || ""}
                    onChange={(event) =>
                      setReviewDrafts((current) => ({
                        ...current,
                        [booking._id]: {
                          ...current[booking._id],
                          comment: event.target.value
                        }
                      }))
                    }
                    placeholder="How was the service?"
                    className="h-12 rounded-2xl border border-ink/10 bg-white px-4 outline-none dark:border-white/10 dark:bg-white/5"
                  />
                  <button
                    type="button"
                    onClick={() => handleReviewSubmit(booking._id)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 font-semibold text-white dark:bg-white dark:text-slate-900"
                  >
                    <Star size={16} />
                    Submit
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}

        {!bookings.length && (
          <div className="glass-card rounded-[30px] p-10 text-center text-slate-600 dark:text-slate-300">
            No bookings yet. Browse services and book a local pro to see tracking here.
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboardPage;
