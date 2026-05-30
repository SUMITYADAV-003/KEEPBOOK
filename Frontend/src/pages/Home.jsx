import { ArrowRight, BarChart3, ClipboardCheck, FileText, Landmark, LineChart, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import LeadForm from "../components/LeadForm";

const serviceCards = [
  { title: "GST Compliance", icon: ClipboardCheck, text: "Return filing, reconciliation, notices, and advisory." },
  { title: "Income Tax", icon: FileText, text: "Income tax planning, filing, scrutiny, and compliance." },
  { title: "TDS", icon: ShieldCheck, text: "TDS return filing, correction, payment, and certificates." },
  { title: "PF & ESI", icon: Landmark, text: "Payroll-linked statutory compliance handled on time." },
  { title: "ROC", icon: BarChart3, text: "Company law filings and annual compliance support." },
  { title: "Internal Audit", icon: LineChart, text: "Stronger controls, sharper reporting, and practical insight." },
];

const benefits = ["Increase Revenue", "Reduce Cost", "Better Decision Making", "Greater Visibility", "Identify Opportunities", "Increase Productivity"];
const clients = ["Vent Air", "Puma Exports", "eSpy", "Fyrax", "Alufoil", "Rupashree Jewellers", "Narissa", "Walletplus"];

const Home = () => {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">KeepBooks</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-slate-950 sm:text-5xl">Accounting made Easy</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">KeepBooks helps growing Indian businesses manage GST, income tax, TDS, payroll compliance, ROC work, and audit with a professional digital accounting team.</p>
            <Link to="/services" className="mt-8 inline-flex items-center gap-2 rounded-md bg-darkBlue px-6 py-3 font-semibold text-white hover:bg-primary">Explore Services <ArrowRight size={18} /></Link>
          </div>
          <LeadForm compact />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-950">Services</h2>
          <p className="mt-3 text-slate-600">End-to-end compliance and accounting support for businesses that want reliable numbers and fewer deadlines missed.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map(({ title, icon: Icon, text }) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="text-primary" size={34} />
              <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-950">Why KeepBooks</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => <div key={benefit} className="rounded-lg border border-slate-200 p-5 font-semibold text-slate-800">{benefit}</div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-slate-950">Trusted by Businesses</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {clients.map((client) => <div key={client} className="rounded-lg border border-slate-200 bg-white px-5 py-6 text-center font-bold text-slate-700 shadow-sm">{client}</div>)}
        </div>
      </section>

      <section className="bg-darkBlue">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-12 text-white sm:px-6 md:flex-row md:items-center lg:px-8">
          <h2 className="max-w-3xl text-2xl font-bold sm:text-3xl">Use Accounts for better Decision making & Growing your Business</h2>
          <Link to="/contact" className="rounded-md bg-white px-6 py-3 font-semibold text-darkBlue hover:bg-slate-100">Get Free Consultation</Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
