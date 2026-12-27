import { BookingsTableView } from "@/components/bookings/BookingsTableView";

export default function CompletedPage() {
  return (
    <BookingsTableView
      title="Completed Bookings"
      subtitle="Returned, inspected, and closed rental orders."
      initialStatus="Completed"
      lockStatus
    />
  );
}
