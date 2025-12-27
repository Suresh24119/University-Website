'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Computer, FlaskConical, Calculator, Briefcase, Heart, Building2 } from 'lucide-react'
import Link from 'next/link'

const departments = [
  {
    icon: Computer,
    title: 'Computer Science',
    description: 'AI, Machine Learning, and cutting-edge software development',
    coursesCount: 28,
    href: '/academics/departments/cs'
  },
  {
    icon: FlaskConical,
    title: 'Engineering',
    description: 'Mechanical, Civil, Electrical, and Electronics excellence',
    coursesCount: 35,
    href: '/academics/departments/engineering'
  },
  {
    icon: Calculator,
    title: 'Mathematics',
    description: 'Pure mathematics, applied statistics, and data analytics',
    coursesCount: 18,
    href: '/academics/departments/math'
  },
  {
    icon: Briefcase,
    title: 'Business Administration',
    description: 'MBA, Finance, Marketing, and Entrepreneurship programs',
    coursesCount: 24,
    href: '/academics/departments/business'
  },
  {
    icon: Heart,
    title: 'Medical Sciences',
    description: 'Medicine, Nursing, Pharmacy, and allied health sciences',
    coursesCount: 22,
    href: '/academics/departments/medical'
  },
  {
    icon: Building2,
    title: 'Architecture',
    description: 'Sustainable design, urban planning, and construction technology',
    coursesCount: 16,
    href: '/academics/departments/architecture'
  }
]

export function DepartmentsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Academic <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of academic departments, each offering world-class education and research opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href={dept.href}>
                <div className="bg-card border rounded-xl p-6 card-hover cursor-pointer">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                      <dept.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{dept.title}</h3>
                      <p className="text-sm text-muted-foreground">{dept.coursesCount} courses</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{dept.description}</p>
                  
                  <div className="flex items-center text-primary font-medium group-hover:text-primary/80 transition-colors">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button size="lg" asChild>
            <Link href="/academics/departments">
              View All Departments
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}