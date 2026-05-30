import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, LogOut, Search, Trash2 } from "lucide-react";
import * as XLSX from "xlsx";
import api from "../utils/axios";

const statuses = ["New", "Called", "Converted"];
const services = ["GST Compliance", "Income Tax", "TDS", "P-Tax", "PF", "ESI", "ROC", "Internal Audit"];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [service, setService] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (status) params.status = status;
    if (service) params.service = service;

    try {
      const { data } = await api.get("/api/leads", { params });
      setLeads(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetchLeads();
  }, [status, service]);

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const month = new Date().getMonth();
    const year = new Date().getFullYear();

    return {
      total: leads.length,
      newToday: leads.filter((lead) => new Date(lead.createdAt).toDateString() === today).length,
      converted: leads.filter((lead) => lead.status === "Converted").length,
      thisMonth: leads.filter((lead) => {
        const date = new Date(lead.createdAt);
        return date.getMonth() === month && date.getFullYear() === year;
      }).length,
    };
  }, [leads]);

  const updateStatus = async (id, nextStatus) => {
    await api.patch(`/api/leads/${id}/status`, { status: nextStatus });
    setLeads((current) => current.map((lead) => (lead._id === id ? { ...lead, status: nextStatus } : lead)));
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead?")) return;
    await api.delete(`/api/leads/${id}`);
    setLeads((current) => current.filter((lead) => lead._id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const exportToExcel = () => {
    const rows = leads.map((lead) => ({
      Name: lead.name,
      Phone: lead.phone,
      Email: lead.email,
      Business: lead.businessName,
      Service: lead.service,
      Status: lead.status,
      Date: new Date(lead.createdAt).toLocaleString(),
    }));
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");
    XLSX.writeFile(workbook, "keepbooks-leads.xlsx");
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="grid lg:grid-cols-[240px_1fr]">
        <aside className="bg-slate-950 p-6 text-white lg:min-h-screen">
          <div className="text-2xl font-extrabold"><span className="text-slate-300">Keep</span><span className="text-primary">Books</span></div>
          <nav className="mt-8 space-y-2">
            <div className="rounded-md bg-white/10 px-4 py-3 font-semibold">Dashboard</div>
            <div className="rounded-md px-4 py-3 text-slate-300">Leads</div>
            <button onClick={logout} className="flex w-full items-center gap-2 rounded-md px-4 py-3 text-left text-slate-300 hover:bg-white/10"><LogOut size={18} /> Logout</button>
          </nav>
        </aside>

        <section className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-950">Admin Dashboard</h1>
              <p className="mt-1 text-slate-600">Manage website leads and consultation requests.</p>
            </div>
            <button onClick={exportToExcel} className="inline-flex items-center gap-2 rounded-md bg-darkBlue px-4 py-2.5 font-semibold text-white hover:bg-primary"><Download size={18} /> Export to Excel</button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Leads" value={stats.total} />
            <StatCard label="New Today" value={stats.newToday} />
            <StatCard label="Converted" value={stats.converted} />
            <StatCard label="This Month" value={stats.thisMonth} />
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="grid gap-3 md:grid-cols-[1fr_180px_220px_auto]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or phone" className="w-full rounded-md border border-slate-300 py-2.5 pl-10 pr-3" />
              </div>
              <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-md border border-slate-300 px-3 py-2.5">
                <option value="">All Status</option>
                {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select value={service} onChange={(event) => setService(event.target.value)} className="rounded-md border border-slate-300 px-3 py-2.5">
                <option value="">All Services</option>
                {services.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <button onClick={fetchLeads} className="rounded-md bg-primary px-4 py-2.5 font-semibold text-white hover:bg-darkBlue">Search</button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Business</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {loading ? (
                    <tr><td colSpan="7" className="px-4 py-8 text-center text-slate-500">Loading leads...</td></tr>
                  ) : leads.length === 0 ? (
                    <tr><td colSpan="7" className="px-4 py-8 text-center text-slate-500">No leads found.</td></tr>
                  ) : (
                    leads.map((lead) => (
                      <tr key={lead._id} className="bg-white">
                        <td className="px-4 py-3 font-semibold text-slate-900">{lead.name}</td>
                        <td className="px-4 py-3">{lead.phone}</td>
                        <td className="px-4 py-3">{lead.businessName || "-"}</td>
                        <td className="px-4 py-3">{lead.service}</td>
                        <td className="px-4 py-3">
                          <select value={lead.status} onChange={(event) => updateStatus(lead._id, event.target.value)} className="rounded-md border border-slate-300 px-2 py-1.5">
                            {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => deleteLead(lead._id)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-red-600 hover:bg-red-50" aria-label="Delete lead"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

const StatCard = ({ label, value }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <p className="mt-2 text-3xl font-bold text-slate-950">{value}</p>
  </div>
);

export default AdminDashboard;
