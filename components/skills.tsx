"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "C++", "C", "JavaScript", "Java"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "ML & AI Frameworks",
    skills: ["TensorFlow", "PyTorch", "Keras", "Hugging Face", "scikit-learn", "XGBoost", "NLTK"],
    color: "from-blue-500 to-purple-500",
  },
  {
    title: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "Selenium", "Gemini API", "Google Calendar API"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Oracle SQL", "PyCharm", "Excel", "Google AppScript"],
    color: "from-pink-500 to-cyan-500",
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-balance mb-12"
        >
          Skills & Technologies
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 transition-all duration-300 h-full">
                <h3
                  className={`text-xl font-semibold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                >
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className={`px-4 py-2 rounded-full bg-gradient-to-r ${category.color} bg-opacity-20 border border-opacity-20 text-sm font-medium hover:bg-opacity-40 transition-all cursor-default`}
                    >
                      {skill}
                    </motion.div>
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
