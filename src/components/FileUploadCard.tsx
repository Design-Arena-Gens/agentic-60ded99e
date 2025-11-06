"use client";

import { useRef, useState } from "react";

interface FileUploadCardProps {
  title: string;
  description: string;
  accept?: string;
  onUpload: (file: File) => Promise<void>;
  footer?: React.ReactNode;
}

export const FileUploadCard = ({ title, description, accept = ".csv", onUpload, footer }: FileUploadCardProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [fileName, setFileName] = useState<string | undefined>();

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    const file = files[0];
    setFileName(file.name);
    await onUpload(file);
  };

  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border border-dashed border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md ${
        hovered ? "border-brand-400" : ""
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setHovered(true);
      }}
      onDragLeave={() => setHovered(false)}
      onDrop={(event) => {
        event.preventDefault();
        setHovered(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <button
          type="button"
          className="rounded-full border border-brand-500 px-3 py-1 text-sm font-medium text-brand-600 transition hover:bg-brand-500/10"
          onClick={() => inputRef.current?.click()}
        >
          Upload CSV
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={(event) => handleFiles(event.target.files)}
        className="hidden"
      />
      <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
        {fileName ? (
          <div>
            <p className="font-semibold text-slate-600">Uploaded file</p>
            <p className="mt-1 text-slate-500">{fileName}</p>
          </div>
        ) : (
          <p>Drop your export here or click upload. Supports CSV exports from GSTN & Tally.</p>
        )}
      </div>
      {footer && <div className="text-sm text-slate-500">{footer}</div>}
    </div>
  );
};
