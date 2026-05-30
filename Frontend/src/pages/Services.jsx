const services = [
  { title: "GST Compliance", description: "Monthly and quarterly GST returns, input tax credit reconciliation, e-way bill guidance, notices, and GST health checks for Indian businesses." },
  { title: "Income Tax", description: "Income tax return filing, tax planning, advance tax support, assessment responses, and practical advisory for individuals, firms, and companies." },
  { title: "TDS", description: "TDS payment support, return filing, correction statements, Form 16 and 16A, compliance calendars, and deduction review." },
  { title: "P-Tax", description: "Professional tax registration, monthly payments, return filing, employee records, and state-level compliance support." },
  { title: "PF", description: "Provident Fund registration, challan preparation, return filing, employee onboarding, exits, and compliance management." },
  { title: "ESI", description: "ESI registration, contribution filing, employee records, compliance tracking, and payroll-linked statutory support." },
  { title: "ROC", description: "Annual ROC filings, company law compliance, board documentation, forms, registers, and secretarial coordination." },
  { title: "Internal Audit", description: "Process audits, internal control review, risk checks, management reporting, and actionable recommendations for better governance." },
];

const Services = () => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Our Services</p>
        <h1 className="mt-3 text-4xl font-extrabold text-slate-950">Accounting, tax, and compliance under one roof</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">KeepBooks brings experienced CA, CS, ICWA, and legal professionals together to keep your business compliant and decision-ready.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">{service.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Services;
