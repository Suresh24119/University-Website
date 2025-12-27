'use client'

import Link from 'next/link'
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const footerLinks = {
  academics: [
    { title: 'Departments', href: '/academics/departments' },
    { title: 'Courses', href: '/courses' },
    { title: 'Faculty', href: '/academics/faculty' },
    { title: 'Research', href: '/research' },
  ],
  admissions: [
    { title: 'Apply Online', href: '/admissions/apply' },
    { title: 'Requirements', href: '/admissions/requirements' },
    { title: 'Fees & Aid', href: '/admissions/fees' },
    { title: 'International', href: '/admissions/international' },
  ],
  campus: [
    { title: 'Library', href: '/library' },
    { title: 'Events', href: '/events' },
    { title: 'News', href: '/news' },
    { title: 'Student Life', href: '/student-life' },
  ],
  about: [
    { title: 'History', href: '/about/history' },
    { title: 'Mission', href: '/about/mission' },
    { title: 'Leadership', href: '/about/leadership' },
    { title: 'Contact', href: '/contact' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold">Excellence University</div>
                <div className="text-xs text-muted-foreground">Est. 1950</div>
              </div>
            </Link>
            
            <p className="text-muted-foreground mb-6 max-w-sm">
              Empowering minds and shaping futures through world-class education, 
              innovative research, and community engagement.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                123 University Ave, Academic City, AC 12345
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mr-2" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2" />
                info@excellenceuniversity.edu
              </div>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Academics</h3>
            <ul className="space-y-2">
              {footerLinks.academics.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Admissions</h3>
            <ul className="space-y-2">
              {footerLinks.admissions.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Campus Life</h3>
            <ul className="space-y-2">
              {footerLinks.campus.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-muted-foreground mb-4 md:mb-0">
            © 2024 Excellence University. All rights reserved.
          </div>
          
          <div className="flex space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}