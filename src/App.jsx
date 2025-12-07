import React from "react";
import DragDrop from "./FileUploader";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-black via-slate-950 to-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-neutral-900/80 border border-emerald-500/40 rounded-2xl p-6 md:p-8 shadow-xl">
        <h1 className="text-2xl md:text-3xl font-semibold text-emerald-400">
          Upload your files
        </h1>
        <p className="mt-2 text-sm md:text-base text-neutral-300">
          Drag & drop images or click the box below. Max size: 2&nbsp;MB per
          file.
        </p>

        <div className="mt-6">
          <DragDrop />
        </div>

        <p className="mt-4 text-xs text-neutral-500">
          Supported types: JPG, PNG, GIF & PDF
        </p>
      </div>
    </div>
  );
}

export default App;
