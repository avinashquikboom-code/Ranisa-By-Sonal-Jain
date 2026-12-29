export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: number;
  children?: Array<{ label: string; href: string }>;
}

export const ADMIN_NAV: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "ri-dashboard-line",
  },
  {
    id: "bookings",
    label: "Bookings",
    href: "/bookings",
    icon: "ri-calendar-check-line",
    badge: 14,
    children: [
      { label: "All Bookings", href: "/bookings" },
      { label: "Create Booking", href: "/bookings/new" },
      { label: "Upcoming Pickups", href: "/bookings/upcoming-pickups" },
      { label: "Active Rentals", href: "/bookings/active-rentals" },
      { label: "Upcoming Returns", href: "/bookings/upcoming-returns" },
      { label: "Completed", href: "/bookings/completed" },
      { label: "Cancelled", href: "/bookings/cancelled" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    href: "/customers",
    icon: "ri-user-3-line",
    children: [
      { label: "All Customers", href: "/customers" },
      { label: "Add Customer", href: "/customers/new" },
      { label: "QR Registration", href: "/customers/qr-registration" },
    ],
  },
  {
    id: "outfits",
    label: "Outfits / Inventory",
    href: "/outfits",
    icon: "ri-t-shirt-2-line",
    children: [
      { label: "All Outfits", href: "/outfits" },
      { label: "Add New Outfit", href: "/outfits/new" },
      { label: "Categories", href: "/outfits/categories" },
      { label: "Attributes", href: "/outfits/attributes" },
    ],
  },
  {
    id: "measurements",
    label: "Measurement & Fabric",
    href: "/measurements",
    icon: "ri-ruler-2-line",
    children: [
      { label: "Customer Measurement", href: "/measurements" },
      { label: "Fabric Estimation", href: "/measurements/fabric-estimation" },
      { label: "Measurement Templates", href: "/measurements/templates" },
    ],
  },
  {
    id: "availability",
    label: "Availability Calendar",
    href: "/availability",
    icon: "ri-calendar-2-line",
  },
  {
    id: "payments",
    label: "Payments & Deposits",
    href: "/payments",
    icon: "ri-bank-card-line",
  },
  {
    id: "returns",
    label: "Returns & Condition",
    href: "/returns",
    icon: "ri-arrow-go-back-line",
  },
  {
    id: "reports",
    label: "Reports & Analytics",
    href: "/reports",
    icon: "ri-bar-chart-2-line",
  },
  {
    id: "promotions",
    label: "Promotions & Offers",
    href: "/promotions",
    icon: "ri-price-tag-3-line",
  },
  {
    id: "content",
    label: "Content Management",
    href: "/content/banners",
    icon: "ri-layout-masonry-line",
    children: [
      { label: "Homepage Banners", href: "/content/banners" },
      { label: "Collections", href: "/content/collections" },
      { label: "Featured Outfits", href: "/content/featured-outfits" },
      { label: "FAQs", href: "/content/faqs" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    href: "/settings/general",
    icon: "ri-settings-3-line",
    children: [
      { label: "General Settings", href: "/settings/general" },
      { label: "Store Information", href: "/settings/store" },
      { label: "Payment Settings", href: "/settings/payments" },
      { label: "Rental Configuration", href: "/settings/rental" },
      { label: "Staff & Roles", href: "/settings/users" },
      { label: "Notifications", href: "/settings/notifications" },
    ],
  },
];
