"use client";

import { useState } from "react";

export default function UploadBox() {

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {

    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    try {

      setLoading(true);

      // Create form data
      const formData = new FormData();

      formData.append("file", file);

      // Send request
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setMessage(data.message);

    } catch (error) {

      console.error(error);

      setMessage("Upload failed");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="p-6 bg-zinc-900 rounded-xl space-y-4">

      <h2 className="text-2xl font-bold">
        Upload PDF 📄
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {

          if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
          }

        }}
        className="block w-full"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-white text-black px-4 py-2 rounded"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {message && (
        <p className="text-green-400">
          {message}
        </p>
      )}

    </div>
  );
}