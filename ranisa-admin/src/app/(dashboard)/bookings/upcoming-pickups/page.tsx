import { BookingsTableView } from "@/components/bookings/BookingsTableView";

export default function UpcomingPickupsPage() {
  return (
    <BookingsTableView
      title="Upcoming Pickups"
      subtitle="Confirmed bookings scheduled for store pickup."
      initialStatus="Confirmed"
      lockStatus
    />
  );
}
