"use client"

import { FileText, Mic, Send, Bot } from "lucide-react"

export default function GroomingPage() {
  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col pt-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Grooming Lab</h1>
        <p className="text-slate-400">Refine your resume and practice mock interviews.</p>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col shadow-xl">
        {/* Chat Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950 p-2 gap-2">
          <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition">
            <Mic className="h-4 w-4 text-emerald-400" />
            Mock Interview
          </button>
          <button className="flex-1 bg-transparent hover:bg-slate-800 text-slate-400 font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition border border-transparent hover:border-slate-700">
            <FileText className="h-4 w-4" />
            Resume Review AI
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 bg-indigo-500/20 rounded-lg flex items-center justify-center border border-indigo-500/30 flex-shrink-0">
              <Bot className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="bg-slate-800 rounded-xl rounded-tl-none px-4 py-3 text-slate-200 border border-slate-700 max-w-2xl">
              Hello Alex! Let's practice your Next.js interview for the Frontend Intern role at Vercel. 
              <br/><br/>
              My first question: <strong>Explain the difference between Server Components and Client Components in App Router.</strong>
            </div>
          </div>
          <div className="flex items-start gap-4 flex-row-reverse">
            <div className="h-10 w-10 bg-emerald-600 rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0 shadow-lg shadow-emerald-600/20">
              A
            </div>
            <div className="bg-emerald-600 rounded-xl rounded-tr-none px-4 py-3 text-white max-w-2xl shadow-lg">
              Server Components render entirely on the server and are the default in App Router, offering great performance natively. Client components run in the browser for interactivity and use the "use client" directive.
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 bg-indigo-500/20 rounded-lg flex items-center justify-center border border-indigo-500/30 flex-shrink-0">
              <Bot className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="bg-slate-800 rounded-xl rounded-tl-none px-4 py-3 text-slate-200 border border-slate-700 max-w-2xl">
              <span className="text-emerald-400 text-xs font-bold block mb-1">SCORE: 9/10</span>
              Excellent summary! You concisely mentioned performance benefits and the correct directive. Next question: How does routing work in Next.js compared to React Router?
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <div className="relative">
            <input 
              type="text"
              placeholder="Type your answer..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-4 pr-12 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
              defaultValue="Routing is file-system based in Next.js..."
            />
            <button className="absolute right-2 top-2 bottom-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg px-4 flex items-center justify-center transition shadow-lg shadow-emerald-500/20">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
