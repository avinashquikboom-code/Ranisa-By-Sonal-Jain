export default function NotificationsSettingsPage() {
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Notifications</h1>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-6 space-y-3 text-sm">
        {["New Booking Alerts", "Pickup Reminders", "Return Due Alerts", "Low Inventory Alerts"].map((label) => (
          <label key={label} className="flex items-center justify-between">
            <span>{label}</span>
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#064442]" />
          </label>
        ))}
      </div>
    </div>
  );
}
