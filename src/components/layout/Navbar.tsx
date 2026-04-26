export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-10 py-7">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="/" className="flex items-center gap-4">
          <img
            src="/logo/logo-icon.svg"
            alt="Precision Ski Lab"
            className="h-10 w-10"
          />

          <div className="leading-none">
            <div className="text-sm font-semibold tracking-[0.35em] text-white">
              PRECISION SKI LAB
            </div>
            <div className="mt-2 text-xs tracking-[0.6em] text-gray-500">
              SIBIU
            </div>
          </div>
        </a>

        <a
          href="tel:+407XXXXXXXX"
          className="rounded-full border border-white/30 px-5 py-2 text-sm text-white hover:bg-white hover:text-black"
        >
          Sună
        </a>
      </div>
    </nav>
  );
}
