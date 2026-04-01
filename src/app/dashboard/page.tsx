import NextActionHero from "@/components/dashboard/NextActionHero"
import WeeklyPlanner from "@/components/dashboard/WeeklyPlanner"
import ActiveProjectCard from "@/components/dashboard/ActiveProjectCard"
import { Briefcase, Trophy } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, Alex.</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Hero spans 2 columns */}
        <div className="md:col-span-2">
          <NextActionHero />
        </div>
        
        {/* Weekly planner gets 1 column */}
        <div className="md:col-span-1 md:row-span-2">
          <WeeklyPlanner />
        </div>

        {/* Active Project underneath Hero */}
        <div className="md:col-span-1">
          <ActiveProjectCard />
        </div>

        {/* Opportunities Teaser */}
        <div className="md:col-span-1 border border-slate-800 bg-slate-900 rounded-xl p-6 flex items-start gap-4 hover:border-slate-700 transition cursor-pointer">
          <div className="h-10 w-10 shrink-0 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30">
            <Briefcase className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Google SWE Internship</h4>
            <p className="text-sm text-slate-400 mb-3">Your profile is an 85% match based on your recent Next.js projects.</p>
            <span className="text-xs font-semibold text-blue-400 bg-blue-400/10 px-2 py-1 rounded">Apply by Oct 24</span>
          </div>
        </div>

      </div>

      {/* Badges Section */}
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Your Badges</h3>
      <div className="flex gap-4">
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-lg pr-8">
          <div className="p-2 bg-yellow-500/20 rounded-md border border-yellow-500/30">
            <Trophy className="h-5 w-5 text-yellow-500" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Active Builder</div>
            <div className="text-xs text-slate-500">Completed 3 projects</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-lg pr-8">
          <div className="p-2 bg-purple-500/20 rounded-md border border-purple-500/30">
            <Trophy className="h-5 w-5 text-purple-500" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Interview Ready</div>
            <div className="text-xs text-slate-500">Passed 5 Mock Interviews</div>
          </div>
        </div>
      </div>

    </div>
  )
}
