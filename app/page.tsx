"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [loading, setLoading] = useState(false);

  const shorten = async () => {
    if (!url) return alert("Enter a URL");
    setLoading(true);
    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.shortUrl) {
        setShort(data.shortUrl);
        try { await navigator.clipboard.writeText(data.shortUrl); } catch {}
        alert("Short URL copied to clipboard");
      } else {
        alert("Error creating short URL");
      }
    } catch (err) {
      alert("Server error");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-xl w-full p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-bold text-center">URL Shortener</h1>
        <div className="mt-4 flex gap-2">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/..."
            className="flex-1 border p-2 rounded"
          />
          <button onClick={shorten} className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
            {loading ? "Creating..." : "Shorten"}
          </button>
        </div>

        {short && (
          <div className="mt-4">
            <p>Short URL:</p>
            <a href={short} target="_blank" rel="noreferrer" className="text-blue-600 underline">{short}</a>
          </div>
        )}
      </div>
    </main>
  );
}
