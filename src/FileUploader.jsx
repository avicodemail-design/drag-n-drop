import React, { useState } from "react"
import { FileUploader } from "react-drag-drop-files"

const fileTypes = ["JPG", "PNG", "GIF", "PDF"]

function DragDrop() {
  const [file, setFile] = useState([])

  const handleChange = (incoming) => {
    const arr = Array.from(incoming)
    setFile((prev) => [...prev, ...arr])
  }

  return (
    <>
      <FileUploader
        handleChange={handleChange}
        types={fileTypes}
        multiple={true}
        maxSize={2}
        hoverTitle="Drop like it's hot"
      />

      {file.length > 0 && (
        <div className="mt-4 space-y-2">
          {file.map((f, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-neutral-900
                         border border-neutral-700 rounded-lg px-4 py-2 text-white"
            >
              <span className="truncate">{f.name}</span>
              <span className="text-xs text-neutral-400">
                {(f.size / 1024).toFixed(1)} KB
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default DragDrop
