import { Link } from "react-router-dom";

const services = ["GST Compliance", "Income Tax", "TDS", "P-Tax", "PF", "ESI", "ROC", "Internal Audit"];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            <span className="text-slate-300">Keep</span><span className="text-primary">Books</span>
          </Link>
          <p className="mt-3 text-slate-300">The Digital Accountants of India</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>86D Dr. Suresh Sarkar Road, Moulali, Kolkata 700014</p>
            <p>+91 90733 23070</p>
            <p>info@keepbooks.in</p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Services</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
            {services.map((service) => <Link key={service} to="/services" className="hover:text-primary">{service}</Link>)}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-sm text-slate-400">Copyright {new Date().getFullYear()} KeepBooks. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
