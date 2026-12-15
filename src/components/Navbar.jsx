
function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <a href="/" className="text-2xl font-black tracking-tight text-stone-900">
          MINI<span className="text-amber-600">SHOP.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <a href="/" className="transition hover:text-amber-600">
            Home
          </a>
          <a href="#products" className="transition hover:text-amber-600">
            Products
          </a>
          <a href="#about" className="transition hover:text-amber-600">
            About
          </a>
        </div>

        <a
          href="#products"
          className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Shop Now
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
