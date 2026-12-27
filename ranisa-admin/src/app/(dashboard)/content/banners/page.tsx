import Image from "next/image";

export default function ContentBannersPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">
        Homepage Banners
      </h1>
      <div className="bg-white rounded-2xl border border-[#E7DFCF] p-5 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative w-full sm:w-64 aspect-[16/10] rounded-xl overflow-hidden bg-[#F5EFE0]">
          <Image
            src="/images/banners/hero-bridal.jpg"
            alt="Primary hero banner"
            fill
            sizes="256px"
            className="object-cover object-top"
          />
        </div>
        <div className="flex-1 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B18B35]">
            Slide 1 • Active
          </p>
          <h2 className="font-display text-xl font-semibold text-[#064442]">
            Wear the Moment. Rent the Elegance.
          </h2>
          <p className="text-xs text-[#6D716B] mt-1">
            Auto-rotation interval: 4 seconds • Transition: 800ms fade + slide
          </p>
        </div>
      </div>
    </div>
  );
}
