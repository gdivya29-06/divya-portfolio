import { motion } from "framer-motion"
import { profile, characterClass, abilityScores, quickFacts } from "../../assets/data/content"

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-28">
      <div className="max-w-4xl mx-auto">
        {/* Section eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-sm tracking-widest text-orange-deep font-bold mb-2"
        >
          TAB → CHARACTER SHEET
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-center font-display text-4xl sm:text-5xl text-plum mb-12"
        >
          Character Stats
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Left: bio + class info (parchment-style card) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 pixel-border bg-white/80 backdrop-blur-sm rounded-[24px] p-7 sm:p-8"
          >
            <p className="font-mono text-xs tracking-widest text-pink-deep font-bold mb-3">
              BIO
            </p>
            <p className="text-ink leading-relaxed text-base sm:text-[17px]">
              {profile.bio}
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-3 border-t-2 border-dashed border-plum/20 pt-5">
              <StatLine label="Race" value={characterClass.race} />
              <StatLine label="Class" value={characterClass.class} />
              <StatLine label="Guild" value={characterClass.guild} />
              <StatLine label="Alignment" value={characterClass.alignment} />
            </div>
          </motion.div>

          {/* Right: ability scores */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 pixel-border bg-plum rounded-[24px] p-7 sm:p-8"
          >
            <p className="font-mono text-xs tracking-widest text-mint font-bold mb-5">
              ABILITY SCORES
            </p>
            <div className="space-y-5">
              {abilityScores.map((a, i) => (
                <AbilityBar key={a.stat} {...a} delay={0.15 + i * 0.08} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick facts row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6"
        >
          {quickFacts.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border-2 border-plum bg-cream-deep p-4 hover:-translate-y-1 transition-transform"
            >
              <p className="font-mono text-[11px] tracking-widest text-orange-deep font-bold mb-1">
                {f.label.toUpperCase()}
              </p>
              <p className="text-sm text-plum leading-snug">{f.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function StatLine({ label, value }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-widest text-plum/50 font-bold">
        {label.toUpperCase()}
      </p>
      <p className="text-sm text-plum font-semibold">{value}</p>
    </div>
  )
}

function AbilityBar({ label, stat, score, delay }) {
  const pct = (score / 10) * 100
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-cream text-sm font-semibold">{label}</span>
        <span className="font-mono text-xs text-gold">
          {stat} {score}/10
        </span>
      </div>
      <div className="h-2.5 w-full bg-plum-deep rounded-full border border-cream/20 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-orange to-pink-deep rounded-full"
        />
      </div>
    </div>
  )
}
