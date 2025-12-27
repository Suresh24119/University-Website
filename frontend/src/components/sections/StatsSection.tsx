'use client'

import { motion } from 'framer-motion'
import { Users, BookOpen, Award, Building2 } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '15,000+',
    label: 'Students Enrolled',
    description: 'From over 50 countries worldwide'
  },
  {
    icon: BookOpen,
    value: '200+',
    label: 'Academic Programs',
    description: 'Undergraduate and graduate degrees'
  },
  {
    icon: Award,
    value: '95%',
    label: 'Placement Rate',
    description: 'Within 6 months of graduation'
  },
  {
    icon: Building2,
    value: '12',
    label: 'Departments',
    description: 'Across diverse fields of study'
  }
]

export function StatsSection() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Excellence in <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our commitment to academic excellence is reflected in our achievements and the success of our community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-colors duration-300"></div>
                <div className="relative w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                  <stat.icon className="h-10 w-10 text-primary" />
                </div>
              </div>
              
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-lg font-semibold mb-2">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}