export default function EventActions({ showBrochure = false }: { showBrochure?: boolean }) {
  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <a
        href="tel:+919831241212"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00999E] px-6 py-3 text-center text-base font-semibold text-white shadow-md transition hover:bg-[#00777E] sm:text-lg"
      >
        📞 Need Help Registering for an Event?
      </a>
      {showBrochure && (
        <a
          href="/images/Taksheela-Brochure.pdf"
          download="Taksheela Brochure.pdf"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00999E] px-6 py-3 text-center text-base font-semibold text-white shadow-md transition hover:bg-[#00777E] sm:text-lg"
        >
          Download Free Study Abroad Brochure <span aria-hidden="true">↓</span>
        </a>
      )}
    </div>
  );
}
