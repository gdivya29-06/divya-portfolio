import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Phone, Download } from "lucide-react"
import { profile } from "../../assets/data/content"

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    color: "bg-orange",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    icon: Phone,
    color: "bg-mint",
  },
  {
    label: "GitHub",
    value: "gdivya29-06",
    href: profile.github,
    icon: Github,
    color: "bg-pink",
  },
  {
    label: "LinkedIn",
    value: "Gummala Divya",
    href: profile.linkedin,
    icon: Linkedin,
    color: "bg-gold",
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:py-28">
      {/* Ambient blobs to bookend the page, echoing the Hero */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-10 w-72 h-72 rounded-full bg-pink opacity-30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-orange opacity-30 blur-3xl"
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm tracking-widest text-orange-deep font-bold mb-2"
        >
          NEXT LEVEL → CO-OP MODE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-4xl sm:text-5xl text-plum mb-4"
        >
          Ready for the Next Quest?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-ink/75 mb-12 max-w-md mx-auto"
        >
          I'm looking for a Software Engineering / Frontend / Full Stack internship where I can
          build real things. Send a message, an email, or just say hi.
        </motion.p>

        {/* Contact channel cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {channels.map((c, i) => {
            const Icon = c.icon
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="pixel-border bg-white/85 rounded-2xl p-5 flex items-center gap-4 text-left hover:-translate-y-1 transition-transform"
              >
                <span
                  className={`shrink-0 w-11 h-11 rounded-xl ${c.color} border-2 border-plum flex items-center justify-center`}
                >
                  <Icon size={19} className="text-plum" strokeWidth={2.2} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-widest text-plum/50 font-bold">
                    {c.label.toUpperCase()}
                  </span>
                  <span className="block font-semibold text-plum truncate">{c.value}</span>
                </span>
              </motion.a>
            )
          })}
        </div>

        {/* Primary CTA */}
        <motion.a
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 font-display text-lg px-7 py-3.5 rounded-2xl bg-plum text-cream border-2 border-plum hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_theme(colors.gold)] transition-all"
        >
          <Mail size={19} /> Start a Conversation
        </motion.a>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          href={profile.resumeUrl}
          download
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-plum/60 hover:text-orange-deep mt-6 mx-auto justify-center"
        >
          <Download size={13} /> DOWNLOAD RESUME
        </motion.a>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-24 pt-8 border-t-2 border-dashed border-plum/15 text-center">
        <p className="font-mono text-xs text-plum/50">
          GAME OVER? NO — {new Date().getFullYear()} · Built by {profile.name} · {profile.location}
        </p>
      </footer>
    </section>
  )
}
