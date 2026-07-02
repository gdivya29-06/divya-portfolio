import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, MapPin } from "lucide-react"
import { profile } from "../../assets/data/content"

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("")

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center px-6 py-24"
    >
      {/* Ambient background blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange opacity-40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-24 w-[28rem] h-[28rem] rounded-full bg-pink opacity-40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-10 w-40 h-40 rounded-full bg-mint opacity-30 blur-2xl hidden md:block"
      />

      <div className="relative z-10 w-full max-w-3xl">
        {/* Eyebrow: game boot text */}
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-sm tracking-widest text-plum/60 mb-4"
        >
          NEW GAME → CHARACTER SELECT
        </motion.p>

        {/* Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pixel-border bg-white/80 backdrop-blur-sm rounded-[28px] p-8 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            {/* Avatar frame */}
            <div className="shrink-0 relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-orange to-pink flex items-center justify-center border-4 border-plum shadow-[4px_4px_0px_0px_theme(colors.plum)]">
                <span className="font-display text-4xl text-white drop-shadow-sm">
                  {initials}
                </span>
              </div>
              <span className="absolute -bottom-3 -right-3 font-mono text-xs bg-gold text-plum font-bold px-2 py-1 rounded-full border-2 border-plum">
                LVL 02
              </span>
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <p className="font-mono text-xs tracking-widest text-orange-deep font-bold mb-1">
                PLAYER
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-plum leading-tight">
                {profile.name}
              </h1>
              <p className="font-mono text-sm sm:text-base text-ink mt-2">
                CLASS: {profile.tagline}
              </p>
              <p className="flex items-center justify-center sm:justify-start gap-1.5 text-sm text-ink/70 mt-2">
                <MapPin size={14} className="text-pink-deep" />
                {profile.location}
              </p>

              {/* XP bar */}
              <div className="mt-5">
                <div className="flex justify-between font-mono text-[11px] text-plum/70 mb-1">
                  <span>XP — BUILDING SKILLS</span>
                  <span>890 / 1000</span>
                </div>
                <div className="h-3 w-full bg-cream-deep rounded-full border-2 border-plum overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "89%" }}
                    transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-mint to-mint-deep rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons — inventory style */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-8">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm px-4 py-2.5 rounded-xl bg-plum text-cream border-2 border-plum hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_theme(colors.orange)] transition-all"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm px-4 py-2.5 rounded-xl bg-white text-plum border-2 border-plum hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_theme(colors.pink)] transition-all"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 font-display text-sm px-4 py-2.5 rounded-xl bg-white text-plum border-2 border-plum hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_theme(colors.mint)] transition-all"
            >
              <Mail size={16} /> Email
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 font-display text-sm px-4 py-2.5 rounded-xl bg-gold text-plum border-2 border-plum hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_theme(colors.plum)] transition-all"
            >
              <Download size={16} /> Resume
            </a>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center font-mono text-xs text-plum/50 mt-8 tracking-wide"
        >
          PRESS ↓ SCROLL TO BEGIN
        </motion.p>
      </div>
    </section>
  )
}
