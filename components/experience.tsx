"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function Experience() {
  const experiences = [
    {
      role: "Technical Lead & Backend Developer",
      organization: "Futurepreneurs 10.0 & E-Summit – E-Cell VIT",
      period: "2024 - Present",
      details: [
        "Architected and executed technical infrastructure for large-scale business competition",
        "Automated workflows managing 5,000+ applications and 200+ offline participants",
        "Designed Python + Google AppScript backend for managing ₹1 Lakh prize pool",
        "Led technical team in executing seamless event operations with real-time data processing",
      ],
    },
  ]

  const certifications = [
    "Machine Learning A-Z: AI, Python & R",
    "Prompt Engineering",
    "Complete Python Developer Course",
    "IBM DevOps & Agile Design",
  ]

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-balance mb-12"
        >
          Experience & Leadership
        </motion.h2>

        <div className="space-y-8 mb-16">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border border-border">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-cyan-400 font-semibold mt-1">{exp.organization}</p>
                  <p className="text-muted-foreground text-sm mt-1">{exp.period}</p>
                </div>
                <ul className="space-y-2">
                  {exp.details.map((detail, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <span className="text-cyan-400 mt-1 flex-shrink-0">▸</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-balance mb-6">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <Card
                key={idx}
                className="p-4 bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 transition-colors"
              >
                <p className="text-foreground font-semibold">{cert}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
