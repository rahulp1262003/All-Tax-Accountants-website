"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      toast.success("Account created!");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-6 py-12">
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg border border-border bg-card p-8 shadow-sm"
      >
        <h1 className="font-heading text-2xl text-fg">Create your account</h1>
        <p className="mt-1 text-sm text-muted">Upload documents and track payments online.</p>

        <div className="mt-6 space-y-4">
          <input name="name" required placeholder="Full name" value={form.name} onChange={handleChange}
            className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none" />
          <input name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange}
            className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none" />
          <input name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange}
            className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none" />
          <input name="password" type="password" required placeholder="Password" value={form.password} onChange={handleChange}
            className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none" />
        </div>

        <button type="submit" disabled={loading}
          className="mt-6 w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-light disabled:opacity-60">
          {loading ? "Creating..." : "Create account"}
        </button>

        <p className="mt-4 text-center text-sm text-muted">
          Already a client? <a href="/login" className="font-medium text-brand">Sign in</a>
        </p>
      </motion.form>
    </div>
  );
}
