"use client"

import { Maximize2, RotateCw } from "lucide-react"

interface LivePreviewPanelProps {
  code: string;
}

export default function LivePreviewPanel({ code }: LivePreviewPanelProps) {
  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center justify-between p-2 border-b border-gray-200 bg-gray-50 absolute top-0 w-full z-10 opacity-0 hover:opacity-100 transition-opacity">
        <div className="text-xs font-medium text-gray-500 flex items-center gap-2">
          <div className="flex gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-gray-300"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-gray-300"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-gray-300"></div>
          </div>
          localhost:3000
        </div>
        <div className="flex gap-2">
          <button className="p-1 hover:bg-gray-200 rounded text-gray-500 transition">
            <RotateCw className="h-4 w-4" />
          </button>
          <button className="p-1 hover:bg-gray-200 rounded text-gray-500 transition">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 w-full bg-white pt-8">
        <iframe
          srcDoc={code}
          title="Live Preview"
          sandbox="allow-scripts"
          className="w-full h-full border-none"
        />
      </div>
    </div>
  )
}
