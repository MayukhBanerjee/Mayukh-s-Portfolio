"use client"

import { motion } from "framer-motion"

export function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">About Me</h2>

          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a B.Tech Information Technology student at Vellore Institute of Technology (VIT), Vellore, graduating
              in June 2027. My passion lies in building intelligent, scalable systems that leverage cutting-edge AI and
              machine learning techniques to solve real-world problems.
            </p>

            <p>
              With hands-on experience in AI agents, NLP, full-stack development, and agentic systems, I've worked on
              projects ranging from multi-modal voice assistants to explainable AI systems. I thrive in environments
              where I can push the boundaries of what's possible with technology while maintaining a focus on clean,
              production-ready code.
            </p>

            <p>
              Beyond coding, I'm deeply interested in event management and technical leadership, having led large-scale
              initiatives at VIT's E-Cell. I believe in continuous learning and staying updated with the latest
              advancements in AI, ML, and web technologies. When I'm not building systems, you'll find me exploring new
              technologies or mentoring fellow developers.
            </p>
          </div>

          <div className="pt-4 space-y-3">
            <p className="font-semibold text-cyan-400">Education</p>
            <p className="text-foreground">
              B.Tech Information Technology • <span className="text-cyan-400">VIT Vellore</span>
            </p>
            <p className="text-muted-foreground">Expected June 2027 • GPA: 8.35/10</p>
            <p className="text-muted-foreground text-sm">
              Concentrations: Machine Learning, AI, Full Stack Development
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
