"use client"

import Editor from "@monaco-editor/react"
import { Play, Rocket } from "lucide-react"

interface CodeEditorPanelProps {
  code: string;
  onChange: (value: string | undefined) => void;
}

export default function CodeEditorPanel({ code, onChange }: CodeEditorPanelProps) {
  return (
    <div className="flex flex-col h-full bg-slate-950">
      <div className="flex items-center justify-between p-3 border-b border-slate-800 bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            <div className="h-3 w-3 rounded-full bg-red-500/50"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-500/50"></div>
            <div className="h-3 w-3 rounded-full bg-emerald-500/50"></div>
          </div>
          <span className="text-sm font-mono text-slate-400">index.html</span>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-sm transition font-medium">
            <Play className="h-4 w-4 text-emerald-400" />
            Run
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm transition font-medium shadow shadow-indigo-500/20">
            <Rocket className="h-4 w-4" />
            Deploy Demo
          </button>
        </div>
      </div>
      
      <div className="flex-1 w-full">
        <Editor
          height="100%"
          defaultLanguage="html"
          theme="vs-dark"
          value={code}
          onChange={onChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
          }}
        />
      </div>
    </div>
  )
}
