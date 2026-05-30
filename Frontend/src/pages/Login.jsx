import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/api/auth/login", form);
      localStorage.setItem("token", data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to manage KeepBooks leads.</p>
        <div className="mt-6 space-y-4">
          <input type="email" required value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="Email" className="w-full rounded-md border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-sky-100" />
          <input type="password" required value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} placeholder="Password" className="w-full rounded-md border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-sky-100" />
        </div>
        {error && <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-md bg-primary px-5 py-3 font-semibold text-white hover:bg-darkBlue disabled:opacity-70">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
};

export default Login;
