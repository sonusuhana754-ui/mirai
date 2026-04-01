"use client"

import { useState } from "react"
import StepGuidePanel from "@/components/studio/StepGuidePanel"
import CodeEditorPanel from "@/components/studio/CodeEditorPanel"
import LivePreviewPanel from "@/components/studio/LivePreviewPanel"

const DEFAULT_CODE = `<html>
  <head>
    <style>
      body { font-family: sans-serif; text-align: center; background: #0f172a; color: white; padding: 50px; }
      .btn { background: #10b981; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; }
    </style>
  </head>
  <body>
    <h1>Mirai Image Generator</h1>
    <p>Build something amazing.</p>
    <button class="btn" onclick="alert('Deploying!')">Deploy Now</button>
  </body>
</html>`

export default function StudioPage() {
  const [code, setCode] = useState(DEFAULT_CODE)

  return (
    <div className="flex h-full w-full bg-slate-950 overflow-hidden rounded-xl border border-slate-800 -m-2">
      <div className="w-1/4 h-full border-r border-slate-800">
        <StepGuidePanel />
      </div>
      <div className="w-2/4 h-full border-r border-slate-800">
        <CodeEditorPanel code={code} onChange={(val) => setCode(val || "")} />
      </div>
      <div className="w-1/4 h-full bg-white">
        <LivePreviewPanel code={code} />
      </div>
    </div>
  )
}
