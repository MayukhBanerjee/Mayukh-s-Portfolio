"use client"

import { motion } from "framer-motion"
import { Mail, Linkedin, Github, Phone } from "lucide-react"

export function Contact() {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      href: "mailto:mayukhbanerjee011@gmail.com",
      text: "mayukhbanerjee011@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      href: "tel:+919620868983",
      text: "+91 9620868983",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mayukh-banerjee/",
      text: "LinkedIn",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/MayukhBanerjee",
      text: "GitHub",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Let's Connect & Build Together</h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            I'm always open to discussing new projects, opportunities, and ideas. Whether you're looking for
            collaboration, mentorship, or just want to chat about AI and technology, feel free to reach out!
          </p>

          <div className="grid sm:grid-cols-2 gap-4 py-8">
            {contactLinks.map((link, idx) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={idx}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 transition-all duration-300 flex items-center gap-3 justify-center sm:justify-start"
                >
                  <Icon className="w-5 h-5 text-cyan-400" />
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground">{link.label}</p>
                    <p className="text-foreground font-semibold">{link.text}</p>
                  </div>
                </motion.a>
              )
            })}
          </div>

          <motion.a
            href="mailto:mayukhbanerjee011@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mt-4 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-background hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Send Me an Email
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
