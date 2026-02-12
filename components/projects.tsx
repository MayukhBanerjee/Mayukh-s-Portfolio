"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "AI Scheduling Agent & Voice Assistant",
    status: "Ongoing",
    description:
      "A sophisticated multi-modal agent that processes voice and text requests through an end-to-end pipeline.",
    details: [
      "Multi-modal agent with Speech-to-Text, LangGraph, and Text-to-Speech pipeline",
      "Timezone-aware Google Calendar API integration with dynamic tool orchestration",
      "Python FastAPI backend with Next.js/React frontend for dual-interface dashboard",
      "Seamless voice and text chat capabilities with real-time processing",
    ],
    tech: ["Python", "FastAPI", "LangGraph", "Next.js", "React", "Google Calendar API"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Fake News Detection & Explainable AI System",
    status: "Completed",
    description: "Dual-model pipeline achieving 92% accuracy with transparent AI decision-making.",
    details: [
      "92% accuracy on 40,000+ news articles with Logistic Regression + Agentic AI",
      "Preprocessed and vectorized 80,000+ text samples for optimal model performance",
      "Extracted top 5 weighted keywords per article for transparent explainability",
      "FastAPI backend with React frontend supporting text and URL inputs with <5s response time",
    ],
    tech: ["Python", "FastAPI", "React", "scikit-learn", "NLP"],
    color: "from-blue-500 to-purple-500",
  },
  {
    title: "Vulgarity Detector for Children",
    status: "Completed",
    description: "Child-safe content filtering system using advanced NLP techniques.",
    details: [
      "BERT and NLTK Vader for classifying 10,000+ texts into 5 sentiment categories",
      "BeautifulSoup web scraper analyzing 500+ paragraphs from 100+ HTML files",
      "Real-time content filter processing 1,000+ webpages per hour",
      "Ensures child-safe browsing with automatic language detection and filtering",
    ],
    tech: ["Python", "BERT", "BeautifulSoup", "NLTK", "Web Scraping"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Event Automation & Backend Systems",
    status: "Completed",
    description: "Large-scale event management system for 5,000+ applicants.",
    details: [
      "Automated workflows for Futurepreneurs 10.0 with 100+ Excel sheets",
      "Python + Google AppScript backend managing ₹1L prize pool distribution",
      "Real-time data processing for 200+ offline participants",
      "Technical leadership and execution of large-scale event infrastructure",
    ],
    tech: ["Python", "Google AppScript", "Excel", "Event Management"],
    color: "from-pink-500 to-cyan-500",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-balance mb-12"
        >
          Featured Projects
        </motion.h2>

        <div className="space-y-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{project.title}</h3>
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.color} bg-opacity-20`}
                    >
                      {project.status}
                    </div>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground mb-4">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.details.map((detail, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <span className="text-cyan-400 mt-1 flex-shrink-0">▸</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="bg-foreground/10">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
