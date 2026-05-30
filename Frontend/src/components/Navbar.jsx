import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const activeClass = ({ isActive }) =>
    isActive ? "text-primary font-semibold" : "text-slate-700 hover:text-primary";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-slate-600">Keep</span><span className="text-primary">Books</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={activeClass}>{link.label}</NavLink>
          ))}
        </div>

        <Link to="/contact" className="hidden rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-darkBlue md:inline-flex">
          Get Free Consultation
        </Link>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 md:hidden" onClick={() => setIsOpen((value) => !value)} aria-label="Toggle menu">
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} className={activeClass} onClick={() => setIsOpen(false)}>{link.label}</NavLink>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="rounded-md bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white">
              Get Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
