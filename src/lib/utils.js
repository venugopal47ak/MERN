export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

export const formatDateTime = (value) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));

export const createBookingShareLink = (booking) => {
  const text = `Booking ${booking.bookingCode} for ${booking.service?.title || "service"} is ${booking.bookingStatus}. Scheduled on ${formatDateTime(booking.scheduledAt)}.`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
};

