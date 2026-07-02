import { useEffect, useState } from "react"
import { Home, User, Sparkles, Swords, Map, MessageCircle } from "lucide-react"

const levels = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "Stats", icon: User },
  { id: "skills", label: "Skill Tree", icon: Sparkles },
  { id: "projects", label: "Quests", icon: Swords },
  { id: "journey", label: "Journey", icon: Map },
  { id: "contact", label: "Contact", icon: MessageCircle },
]

export default function LevelNav() {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const sections = levels
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      aria-label="Section navigation"
      className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-50 flex-col gap-3"
    >
      {levels.map((l) => {
        const Icon = l.icon
        const isActive = active === l.id
        return (
          <div key={l.id} className="group relative flex items-center justify-end">
            {/* Tooltip label */}
            <span
              className={`absolute right-full mr-3 whitespace-nowrap font-mono text-[11px] tracking-widest font-bold px-2.5 py-1 rounded-full border-2 border-plum bg-white text-plum opacity-0 -translate-x-1 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0`}
            >
              {l.label.toUpperCase()}
            </span>

            <button
              onClick={() => scrollTo(l.id)}
              aria-label={`Go to ${l.label}`}
              aria-current={isActive ? "true" : undefined}
              className={`flex items-center justify-center rounded-full border-2 border-plum transition-all ${
                isActive
                  ? "w-11 h-11 bg-plum shadow-[3px_3px_0px_0px_theme(colors.gold)]"
                  : "w-9 h-9 bg-white/80 hover:bg-cream-deep"
              }`}
            >
              <Icon
                size={isActive ? 18 : 15}
                className={isActive ? "text-gold" : "text-plum"}
                strokeWidth={2.2}
              />
            </button>
          </div>
        )
      })}
    </nav>
  )
}
