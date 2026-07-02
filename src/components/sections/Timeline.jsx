import { motion } from "framer-motion"
import { GraduationCap, Users, Swords, Heart, Rocket } from "lucide-react"
import { timeline } from "../../assets/data/content"

const typeMeta = {
  education: { icon: GraduationCap, color: "orange", label: "Education" },
  activity: { icon: Users, color: "pink", label: "Activity" },
  hackathon: { icon: Swords, color: "mint", label: "Hackathon" },
  volunteer: { icon: Heart, color: "pink", label: "Volunteer" },
  goal: { icon: Rocket, color: "gold", label: "Current Quest" },
}

const colorMap = {
  orange: "bg-orange",
  pink: "bg-pink",
  mint: "bg-mint",
  gold: "bg-gold",
}

export default function Timeline() {
  // Display oldest → newest so it reads like a real unlock path
  const chronological = [...timeline].reverse()

  return (
    <section id="journey" className="relative px-6 py-24 sm:py-28 bg-cream-deep/50">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-sm tracking-widest text-orange-deep font-bold mb-2"
        >
          MAP → UNLOCK PATH
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-center font-display text-4xl sm:text-5xl text-plum mb-4"
        >
          Journey
        </motion.h2>
        <p className="text-center text-ink/70 max-w-lg mx-auto mb-16">
          Every stop unlocked the next. Here's the path so far.
        </p>

        <div className="relative">
          {/* Path line */}
          <div
            aria-hidden="true"
            className="absolute left-6 sm:left-7 top-2 bottom-2 w-[3px] bg-plum/15 rounded-full"
          />

          <div className="space-y-10">
            {chronological.map((item, i) => {
              const meta = typeMeta[item.type] || typeMeta.activity
              const Icon = meta.icon
              const isGoal = item.type === "goal"

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative flex gap-5 sm:gap-6"
                >
                  {/* Node badge */}
                  <div className="relative shrink-0">
                    <span
                      className={`relative z-10 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-plum ${colorMap[meta.color]} ${
                        isGoal ? "border-dashed animate-pulse" : ""
                      } shadow-[3px_3px_0px_0px_theme(colors.plum)]`}
                    >
                      <Icon size={22} className="text-plum" strokeWidth={2.2} />
                    </span>
                  </div>

                  {/* Content card */}
                  <div
                    className={`flex-1 rounded-2xl border-2 border-plum p-5 mb-1 ${
                      isGoal ? "bg-plum text-cream border-dashed" : "bg-white/85"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-[11px] tracking-widest font-bold ${
                          isGoal ? "text-gold" : "text-orange-deep"
                        }`}
                      >
                        {meta.label.toUpperCase()} · {item.date}
                      </span>
                      {isGoal && (
                        <span className="font-mono text-[10px] tracking-widest bg-gold text-plum font-bold px-2 py-0.5 rounded-full">
                          IN PROGRESS
                        </span>
                      )}
                    </div>
                    <h3 className={`font-display text-xl mb-0.5 ${isGoal ? "text-cream" : "text-plum"}`}>
                      {item.title}
                    </h3>
                    {item.org && (
                      <p className={`text-xs font-semibold mb-2 ${isGoal ? "text-cream/70" : "text-ink/60"}`}>
                        {item.org}
                      </p>
                    )}
                    <p className={`text-sm leading-relaxed ${isGoal ? "text-cream/85" : "text-ink"}`}>
                      {item.description}
                    </p>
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
