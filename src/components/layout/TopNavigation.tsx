"use client"

import { Bell, Search, Flame } from "lucide-react"

export default function TopNavigation() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-6 w-full">
      <div className="flex w-full items-center justify-between">
        {/* Left Side: Global Search Mock */}
        <div className="relative w-96">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
          </div>
          <input
            id="search"
            className="block w-full rounded-md border-0 bg-slate-900 py-1.5 pl-10 pr-3 text-slate-300 ring-1 ring-inset ring-slate-800 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6"
            placeholder="Search projects, skills, or hackathons..."
            type="search"
            name="search"
          />
        </div>

        {/* Right Side: Quick Stats & Notifications */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full text-sm font-medium border border-orange-500/20">
            <Flame className="h-4 w-4" />
            <span>12 Day Streak</span>
          </div>
          
          <button type="button" className="relative p-1 text-slate-400 hover:text-white transition-colors">
            <span className="sr-only">View notifications</span>
            <Bell className="h-6 w-6" aria-hidden="true" />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-emerald-500"></span>
          </button>
        </div>
      </div>
    </header>
  )
}
