"use client"

import { CheckCircle2, CircleDashed, Bot } from "lucide-react"

export default function StepGuidePanel() {
  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-white relative">
      <div className="p-4 border-b border-slate-800">
        <h2 className="font-bold border-b border-slate-800 pb-2 mb-2">Build: AI Image Generator</h2>
        <p className="text-xs text-slate-400">Follow the path to complete your project. Ask your AI mentor if you get stuck.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="flex items-start gap-4 opacity-50">
          <CheckCircle2 className="h-6 w-6 text-emerald-500 mt-1" />
          <div>
            <h4 className="font-medium text-slate-300">1. Setup basic HTML/CSS</h4>
            <p className="text-sm text-slate-500 mt-1">Create the canvas and button layout.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <CircleDashed className="h-6 w-6 text-indigo-400 mt-1 animate-spin-slow" />
          <div className="bg-slate-800 p-3 rounded-lg border border-indigo-500/30">
            <h4 className="font-medium text-white mb-1">2. Wire Frontend Form</h4>
            <p className="text-sm text-slate-400 mb-3">Add an input field for the prompt and an empty div for the generated image result.</p>
            <div className="bg-slate-950 p-2 text-xs text-emerald-400 font-mono rounded">{'<input id="prompt" />'}</div>
          </div>
        </div>

        <div className="flex items-start gap-4 opacity-30">
          <div className="h-6 w-6 rounded-full border-2 border-slate-600 flex items-center justify-center text-xs mt-1">3</div>
          <div>
            <h4 className="font-medium text-slate-400">3. Connect to Backend API</h4>
            <p className="text-sm text-slate-500 mt-1">Fetch results from `/api/generate`.</p>
          </div>
        </div>
      </div>

      {/* AI Mentor Chat Mock */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-900 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-2">
          <Bot className="h-5 w-5 text-indigo-400" />
          <span className="text-sm font-bold text-white">AI Mentor</span>
        </div>
        <div className="bg-slate-800 rounded-lg p-3 text-sm text-slate-300 mb-3 border border-slate-700">
          I noticed you're working on Step 2. Do you need help formatting the input tag?
        </div>
        <input 
          type="text" 
          placeholder="Ask me anything..." 
          className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
        />
      </div>
    </div>
  )
}
