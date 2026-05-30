import { useState } from "react";
import api from "../utils/axios";

const services = ["GST Compliance", "Income Tax", "TDS", "P-Tax", "PF", "ESI", "ROC", "Internal Audit"];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  businessName: "",
  service: "GST Compliance",
  message: "",
};

const inputClass = "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-primary focus:ring-2 focus:ring-sky-100";

const LeadForm = ({ compact = false }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await api.post("/api/leads", form);
      setSuccess("Thank you. Our team will contact you soon.");
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className={compact ? "space-y-3" : "grid gap-4 sm:grid-cols-2"}>
        <input className={inputClass} name="name" value={form.name} onChange={updateField} placeholder="Full Name*" required />
        <input className={inputClass} name="phone" value={form.phone} onChange={updateField} placeholder="Phone*" required />
        <input className={inputClass} type="email" name="email" value={form.email} onChange={updateField} placeholder="Email" />
        <input className={inputClass} name="businessName" value={form.businessName} onChange={updateField} placeholder="Business Name" />
        <select className={inputClass} name="service" value={form.service} onChange={updateField}>
          {services.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
        <textarea className={`${inputClass} min-h-28 ${compact ? "" : "sm:col-span-2"}`} name="message" value={form.message} onChange={updateField} placeholder="Message" />
      </div>
      {success && <p className="mt-4 rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>}
      {error && <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={loading} className="mt-5 w-full rounded-md bg-primary px-5 py-3 font-semibold text-white hover:bg-darkBlue disabled:cursor-not-allowed disabled:opacity-70">
        {loading ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
};

export default LeadForm;
