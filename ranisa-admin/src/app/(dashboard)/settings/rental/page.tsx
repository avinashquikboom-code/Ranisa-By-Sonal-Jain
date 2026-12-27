export default function RentalSettingsPage() {
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Rental Configuration</h1>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-6 space-y-2 text-sm">
        <p><strong>Default Durations:</strong> 3 Days, 5 Days, 7 Days</p>
        <p><strong>Refundable Deposit Range:</strong> ₹1,500 – ₹5,000</p>
        <p><strong>Dry Cleaning:</strong> Included in rental rate</p>
      </div>
    </div>
  );
}
