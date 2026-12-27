export default function ContentFaqsPage() {
  const faqs = [
    "How far in advance should I book my designer outfit?",
    "How does the refundable security deposit work?",
    "Is dry-cleaning included in the rental price?",
    "Do you offer minor alterations for a personalized fit?",
  ];
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold text-[#064442]">FAQs Management</h1>
      <div className="space-y-3">
        {faqs.map((q) => (
          <div key={q} className="bg-white rounded-2xl border border-[#E7DFCF] p-4 text-sm font-medium text-[#172D2B]">
            {q}
          </div>
        ))}
      </div>
    </div>
  );
}
