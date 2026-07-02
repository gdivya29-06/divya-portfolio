import { motion } from "framer-motion"
import { Github, ExternalLink, Star } from "lucide-react"
import { projects } from "../../assets/data/content"

const difficultyMap = {
  Legendary: 5,
  Epic: 4,
  Rare: 3,
}

// Assign a difficulty tier per project based on scope/complexity
const difficultyFor = (p) => {
  if (p.id === "scholaros") return "Legendary"
  if (p.id === "legalease" || p.id === "ai-consulting-site") return "Epic"
  if (p.id === "fridgetofork") return "Epic"
  return "Rare"
}

function StarRating({ tier }) {
  const filled = difficultyMap[tier] || 3
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={i < filled ? "fill-gold text-plum" : "fill-transparent text-plum/25"}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="font-mono text-[11px] tracking-widest text-plum/60 font-bold">
        {tier.toUpperCase()}
      </span>
    </div>
  )
}

function QuestCard({ project, featured }) {
  const tier = difficultyFor(project)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`pixel-border rounded-[22px] p-7 flex flex-col ${
        featured ? "bg-plum text-cream" : "bg-white/85"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span
          className={`font-mono text-[11px] tracking-widest font-bold px-2.5 py-1 rounded-full border-2 ${
            featured
              ? "border-gold text-gold bg-plum-deep"
              : "border-plum text-orange-deep bg-cream-deep"
          }`}
        >
          {project.badge}
        </span>
      </div>

      <h3 className={`font-display text-2xl mb-2 ${featured ? "text-cream" : "text-plum"}`}>
        {project.name}
      </h3>

      <StarRating tier={tier} />

      <p className={`text-sm leading-relaxed mt-4 ${featured ? "text-cream/85" : "text-ink"}`}>
        {project.description}
      </p>

      {/* Reward line */}
      <div
        className={`mt-4 rounded-xl border-2 p-3 ${
          featured ? "border-gold/50 bg-plum-deep" : "border-plum/15 bg-cream-deep"
        }`}
      >
        <p
          className={`font-mono text-[10px] tracking-widest font-bold mb-1.5 ${
            featured ? "text-gold" : "text-mint-deep"
          }`}
        >
          ⭐ REWARDS UNLOCKED
        </p>
        <ul className="space-y-1">
          {project.highlights.slice(0, 4).map((h) => (
            <li
              key={h}
              className={`text-xs leading-snug flex gap-1.5 ${
                featured ? "text-cream/80" : "text-ink/80"
              }`}
            >
              <span className={featured ? "text-gold" : "text-orange-deep"}>▸</span>
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className={`text-[11px] font-semibold px-2 py-1 rounded-full border ${
              featured
                ? "border-cream/30 text-cream/80"
                : "border-plum/20 text-plum/70 bg-white"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 mt-5 pt-4 border-t-2 border-dashed border-current/15">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-sm font-bold ${
              featured ? "text-cream hover:text-gold" : "text-plum hover:text-orange-deep"
            }`}
          >
            <Github size={15} /> Code
          </a>
        ) : (
          <span className={`text-sm font-semibold ${featured ? "text-cream/40" : "text-plum/35"}`}>
            🔒 Repo private
          </span>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-sm font-bold ${
              featured ? "text-cream hover:text-gold" : "text-plum hover:text-orange-deep"
            }`}
          >
            <ExternalLink size={15} /> Live
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative px-6 py-24 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-sm tracking-widest text-orange-deep font-bold mb-2"
        >
          QUEST LOG → COMPLETED
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-center font-display text-4xl sm:text-5xl text-plum mb-4"
        >
          Completed Quests
        </motion.h2>
        <p className="text-center text-ink/70 max-w-xl mx-auto mb-14">
          Six quests logged so far — solo builds, hackathons, and team missions. Each one shipped real, working software.
        </p>

        {/* Featured quest, full width */}
        {featured && (
          <div className="mb-8">
            <QuestCard project={featured} featured />
          </div>
        )}

        {/* Rest of the quest log, grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <QuestCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
