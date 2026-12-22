"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { UploadCloud } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import api from "@/lib/api";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("bill");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (f) => {
    if (!f) return;
    const allowed = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowed.includes(f.type)) {
      toast.error("Only PDF or image files allowed");
      return;
    }
    setFile(f);
    if (!title) setTitle(f.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Choose a file first");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("category", category);

    setLoading(true);
    try {
      await api.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Document uploaded!");
      setFile(null);
      setTitle("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell>
      <h1 className="font-heading text-2xl text-brand">Upload a document</h1>
      <p className="mt-1 text-sm text-muted">Bills, receipts or tax documents — PDF, JPG or PNG, up to 10MB.</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-5">
        <label
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 text-center transition ${
            dragOver ? "border-brand bg-brand/10" : "border-border bg-card"
          }`}
        >
          <UploadCloud className="mb-3 text-brand" size={28} />
          <p className="text-sm font-medium text-fg">
            {file ? file.name : "Drag & drop or click to choose a file"}
          </p>
          <p className="mt-1 text-xs text-muted">PDF, JPG, PNG — max 10MB</p>
          <input
            type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </label>

        <input
          value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Document title"
          className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none"
        />

        <select
          value={category} onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none"
        >
          <option value="bill">Bill</option>
          <option value="invoice">Invoice</option>
          <option value="receipt">Receipt</option>
          <option value="tax-document">Tax document</option>
          <option value="other">Other</option>
        </select>

        <textarea
          value={notes} onChange={(e) => setNotes(e.target.value)} rows={4}
          placeholder="Notes or message (optional)"
          className="w-full rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-brand focus:outline-none max-h-40 resize-none"
        />

        <button
          type="submit" disabled={loading}
          className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-light disabled:opacity-60 dark:text-[#06110f]"
        >
          {loading ? "Uploading..." : "Upload document"}
        </button>
      </form>
    </DashboardShell>
  );
}
