import { Briefcase, Calendar, MapPin, Building, ChevronRight } from "lucide-react"

export default function OpportunitiesPage() {
  const internships = [
    { title: "SWE Intern 2027", company: "Google", location: "Remote", match: 85, iconColor: "text-blue-500", bgColor: "bg-blue-500/10" },
    { title: "Frontend Intern", company: "Vercel", location: "San Francisco", match: 92, iconColor: "text-neutral-200", bgColor: "bg-neutral-800" },
  ]
  const hackathons = [
    { title: "Google Solutions Challenge", time: "Ends Oct 30", prize: "$10k + Swag", iconColor: "text-green-500", bgColor: "bg-green-500/10" },
    { title: "AI Builder Jam", time: "Starts Tomorrow", prize: "$5k", iconColor: "text-purple-500", bgColor: "bg-purple-500/10" },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Opportunities</h1>
        <p className="text-slate-400 mt-2">Curated for your level and tech stack preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Internships</h2>
            <button className="text-sm font-medium text-emerald-500 hover:text-emerald-400">View All</button>
          </div>
          <div className="space-y-4">
            {internships.map(job => (
              <div key={job.company} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition group cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={`h-12 w-12 rounded-lg ${job.bgColor} flex items-center justify-center border border-slate-700`}>
                      <Building className={`h-6 w-6 ${job.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-emerald-400 transition">{job.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                        <span>{job.company}</span>
                        <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-1 rounded border border-emerald-500/30">
                    {job.match}% Match
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Hackathons</h2>
            <button className="text-sm font-medium text-emerald-500 hover:text-emerald-400">View All</button>
          </div>
          <div className="space-y-4">
            {hackathons.map(hack => (
              <div key={hack.title} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition group cursor-pointer flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-lg ${hack.bgColor} flex items-center justify-center border border-slate-700`}>
                    <Calendar className={`h-5 w-5 ${hack.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white group-hover:text-emerald-400 transition">{hack.title}</h3>
                    <div className="text-sm text-slate-400 mt-1">{hack.time} • <span className="text-emerald-500 font-medium">{hack.prize}</span></div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-slate-300 transition" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
