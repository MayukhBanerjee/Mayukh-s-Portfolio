"use client"

import { motion } from "framer-motion"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Mayukh Banerjee
            </h3>
            <p className="text-muted-foreground">Building intelligent systems, one line of code at a time.</p>
          </div>

          <div className="flex gap-6">
            {["GitHub", "LinkedIn", "Email"].map((link, idx) => (
              <motion.a
                key={idx}
                href="#"
                whileHover={{ scale: 1.1 }}
                className="text-muted-foreground hover:text-cyan-400 transition-colors text-sm font-medium"
              >
                {link}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>© {currentYear} Mayukh Banerjee. All rights reserved.</p>
          <p className="mt-2">Crafted with passion and cutting-edge technology</p>
        </div>
      </div>
    </footer>
  )
}
