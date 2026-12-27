import { BookingsTableView } from "@/components/bookings/BookingsTableView";

export default function CancelledBookingsPage() {
  return (
    <BookingsTableView
      title="Cancelled Bookings"
      subtitle="Bookings cancelled by customer or boutique staff."
      initialStatus="Cancelled"
      lockStatus
    />
  );
}
