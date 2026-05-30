import LeadForm from "../components/LeadForm";

const Contact = () => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <section>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Contact</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-950">Get your free consultation</h1>
          <div className="mt-6 space-y-4 text-slate-700">
            <p><span className="font-semibold">Address:</span> 86D Dr. Suresh Sarkar Road, Moulali, Kolkata 700014</p>
            <p><span className="font-semibold">Phone:</span> +91 90733 23070</p>
            <p><span className="font-semibold">Email:</span> info@keepbooks.in</p>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <iframe title="KeepBooks office map" src="https://www.google.com/maps?q=Moulali%20Kolkata%20700014&output=embed" width="100%" height="320" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block" />
          </div>
        </section>
        <section><LeadForm /></section>
      </div>
    </main>
  );
};

export default Contact;
