const values = ["Integrity", "Timely Compliance", "Clear Communication", "Practical Advisory", "Digital Workflows", "Client Focus"];

const About = () => {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">About KeepBooks</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-slate-950">The Digital Accountants of India</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">KeepBooks is built by a team of CA, CS, ICWA, and legal professionals who understand the realities of Indian business compliance. With 30 years of industry experience, we combine professional judgment with digital systems that make accounting easier to manage.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-950">Our Mission</h2>
          <p className="mt-4 leading-8 text-slate-600">To help businesses use accounting as a growth tool, not only a compliance task. We keep records clean, deadlines visible, and financial information useful for everyday decision making.</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-950">Our Team</h2>
          <p className="mt-4 leading-8 text-slate-600">Our professionals bring expertise across taxation, company law, payroll compliance, internal controls, legal support, and business advisory.</p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-950">Values</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => <div key={value} className="rounded-lg border border-slate-200 p-5 font-semibold text-slate-800">{value}</div>)}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
