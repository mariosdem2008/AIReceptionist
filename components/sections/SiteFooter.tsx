export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-slate-900">Hotel Voice AI</p>
          <p>Built in Cyprus.</p>
        </div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-slate-900">
            Contact
          </a>
          <a href="#" className="hover:text-slate-900">
            Privacy
          </a>
          <a href="#" className="hover:text-slate-900">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
