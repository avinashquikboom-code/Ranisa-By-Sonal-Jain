export default function UsersSettingsPage() {
  const roles = ["Super Admin", "Admin", "Manager", "Booking Staff", "Inventory Staff", "Finance Staff"];
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">Staff &amp; Roles (RBAC)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {roles.map((r) => (
          <div key={r} className="bg-white rounded-2xl border border-[#E7DFCF] p-4 flex items-center justify-between">
            <span className="font-semibold text-[#064442] text-sm">{r}</span>
            <i className="ri-shield-user-line text-[#B18B35] text-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
