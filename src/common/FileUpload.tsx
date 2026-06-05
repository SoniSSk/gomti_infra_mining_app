"use client";

import { useState } from "react";

interface FileUploadProps {
  label?: string;
  accept?: string;
  onUploadSuccess?: (url: string) => void;
}

export default function FileUpload({
  label = "Upload File",
  accept = "*",
  onUploadSuccess,
}: FileUploadProps) {
  const [loading, setLoading] = useState(false);
  const [fileUrl, setFileUrl] = useState("");

  const uploadFile = async (file: File) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setFileUrl(data.url);

        if (onUploadSuccess) {
          onUploadSuccess(data.url);
        }
      } else {
        alert("Upload Failed");
      }
    } catch (error) {
      console.error(error);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    await uploadFile(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">{label}</label>

      <input
        type="file"
        accept={accept}
        onChange={handleChange}
        className="w-full rounded border p-2"
      />

      {loading && <p className="text-sm text-blue-600">Uploading...</p>}

      {fileUrl && (
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-green-600 underline"
        >
          View Uploaded File
        </a>
      )}
    </div>
  );
}
