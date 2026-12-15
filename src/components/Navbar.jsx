
import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                <a href="/" className="text-2xl font-extrabold tracking-tight text-stone-900">
                    MINI<span className="text-amber-600">SHOP.</span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    <a href="/" className="text-sm font-medium text-stone-700 hover:text-amber-600">
                        Home
                    </a>
                    <a href="#products" className="text-sm font-medium text-stone-700 hover:text-amber-600">
                        Products
                    </a>
                    <a href="#about" className="text-sm font-medium text-stone-700 hover:text-amber-600">
                        About
                    </a>
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>
            </nav>

            {menuOpen && (
                <div className="flex flex-col gap-4 border-t border-stone-200 bg-white px-5 py-5 md:hidden">
                    <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                </div>
            )}
        </header>
    );
}

export default Navbar;
