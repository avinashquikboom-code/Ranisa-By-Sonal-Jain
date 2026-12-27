import { BookingsTableView } from "@/components/bookings/BookingsTableView";

export default function ActiveRentalsPage() {
  return (
    <BookingsTableView
      title="Active Rentals"
      subtitle="Outfits currently with customers for their celebrations."
      initialStatus="In Use"
      lockStatus
    />
  );
}
