import { BookingsTableView } from "@/components/bookings/BookingsTableView";

export default function UpcomingReturnsPage() {
  return (
    <BookingsTableView
      title="Upcoming Returns"
      subtitle="Picked-up outfits due back for boutique inspection."
      initialStatus="Picked Up"
      lockStatus
    />
  );
}
