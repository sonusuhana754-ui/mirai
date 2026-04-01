"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Code, Briefcase, GraduationCap, LayoutDashboard, Hexagon } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Studio", href: "/studio", icon: Code },
  { name: "Opportunities", href: "/opportunities", icon: Briefcase },
  { name: "Grooming Lab", href: "/grooming", icon: GraduationCap },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen flex-col border-r bg-slate-950 text-slate-300 w-64 border-slate-800">
      <div className="flex h-16 items-center px-6 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-emerald-400 transition-colors">
          <Hexagon className="h-6 w-6 text-emerald-500" />
          <span>Mirai</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-4">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  isActive 
                    ? "bg-slate-800 text-white font-medium" 
                    : "text-slate-400 hover:bg-slate-900 hover:text-white",
                  "group flex items-center px-3 py-2 text-sm rounded-md transition-all"
                )}
              >
                <item.icon
                  className={cn(
                    isActive ? "text-emerald-500" : "text-slate-500 group-hover:text-slate-300",
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/20">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Alex Hacker</span>
            <span className="text-xs text-emerald-500">Lvl 14 Builder</span>
          </div>
        </div>
      </div>
    </div>
  )
}
