import { motion } from "framer-motion"
import { Code2, LayoutTemplate, Server, Database, Brain, Wrench, BookOpen } from "lucide-react"
import { skills } from "../../assets/data/content"

const branchMeta = {
  "Programming Languages": { icon: Code2, color: "orange" },
  "Frontend": { icon: LayoutTemplate, color: "pink" },
  "Backend": { icon: Server, color: "mint" },
  "Database": { icon: Database, color: "gold" },
  "AI / ML": { icon: Brain, color: "orange" },
  "Developer Tools": { icon: Wrench, color: "pink" },
  "Core CS": { icon: BookOpen, color: "mint" },
}

const colorMap = {
  orange: { bg: "bg-orange", text: "text-orange-deep", ring: "ring-orange" },
  pink: { bg: "bg-pink", text: "text-pink-deep", ring: "ring-pink" },
  mint: { bg: "bg-mint", text: "text-mint-deep", ring: "ring-mint" },
  gold: { bg: "bg-gold", text: "text-plum", ring: "ring-gold" },
}

export default function Skills() {
  const branches = Object.entries(skills)

  return (
    <section id="skills" className="relative px-6 py-24 sm:py-28 bg-cream-deep/50">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-sm tracking-widest text-orange-deep font-bold mb-2"
        >
          LEVEL UP → TALENT MENU
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-center font-display text-4xl sm:text-5xl text-plum mb-4"
        >
          Skill Tree
        </motion.h2>
        <p className="text-center text-ink/70 max-w-lg mx-auto mb-14">
          Every branch below has been unlocked through real projects, hackathons, and coursework.
        </p>

        {/* Trunk + branches */}
        <div className="relative">
          {/* Central trunk line (desktop only) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-plum/15 rounded-full"
          />

          <div className="space-y-8 md:space-y-10">
            {branches.map(([category, list], i) => {
              const meta = branchMeta[category] || { icon: Code2, color: "orange" }
              const c = colorMap[meta.color]
              const Icon = meta.icon
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`md:flex items-start gap-6 ${isLeft ? "" : "md:flex-row-reverse"}`}
                >
                  {/* Branch node */}
                  <div
                    className={`md:w-[45%] flex items-center gap-3 mb-3 md:mb-0 ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${isLeft ? "md:flex-row-reverse" : ""}`}
                    >
                      <span
                        className={`shrink-0 w-11 h-11 rounded-xl ${c.bg} border-2 border-plum flex items-center justify-center shadow-[3px_3px_0px_0px_theme(colors.plum)]`}
                      >
                        <Icon size={20} className="text-plum" strokeWidth={2.2} />
                      </span>
                      <h3 className="font-display text-xl text-plum">{category}</h3>
                    </div>
                  </div>

                  {/* connector dot on trunk (desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block w-3 h-3 rounded-full bg-plum border-2 border-cream-deep mt-3.5 shrink-0 relative left-[-6px]"
                  />

                  {/* Skill node chips */}
                  <div className="md:w-[45%] flex flex-wrap gap-2 pl-14 md:pl-0">
                    {list.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-plum bg-white border-2 border-plum rounded-full px-3 py-1.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_0px_theme(colors.plum)] transition-all cursor-default`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${c.bg}`} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
