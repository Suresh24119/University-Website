'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { 
  Menu, 
  GraduationCap, 
  ChevronDown, 
  BookOpen, 
  Users, 
  Building2, 
  Phone,
  Sun,
  Moon
} from 'lucide-react'
import { useTheme } from 'next-themes'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const aboutLinks = [
  { title: 'History', href: '/about/history', icon: BookOpen },
  { title: 'Mission & Vision', href: '/about/mission', icon: Building2 },
  { title: 'Leadership', href: '/about/leadership', icon: Users },
  { title: 'Library', href: '/library', icon: Building2 },
]

const academicsLinks = [
  { title: 'Departments', href: '/academics/departments' },
  { title: 'Courses', href: '/courses' },
  { title: 'Faculty', href: '/academics/faculty' },
  { title: 'Programs', href: '/academics/programs' },
]

const admissionsLinks = [
  { title: 'Undergraduate', href: '/admissions/undergraduate' },
  { title: 'Postgraduate', href: '/admissions/postgraduate' },
  { title: 'Apply Online', href: '/admissions/apply' },
  { title: 'Fees & Scholarships', href: '/admissions/fees' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/95 backdrop-blur-md border-b shadow-sm' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl"></div>
              <div className="relative bg-gradient-to-br from-primary to-primary/80 p-2 rounded-xl">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold">Excellence University</span>
              <span className="text-xs text-muted-foreground">Est. 1950</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {/* About Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  About <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {aboutLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="flex items-center gap-2">
                      <link.icon className="h-4 w-4" />
                      {link.title}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Academics Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  Academics <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {academicsLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href}>{link.title}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Admissions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  Admissions <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {admissionsLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href}>{link.title}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" asChild>
              <Link href="/research">Research</Link>
            </Button>

            <Button variant="ghost" asChild>
              <Link href="/news">News</Link>
            </Button>

            <Button variant="ghost" asChild>
              <Link href="/events">Events</Link>
            </Button>

            <Button variant="ghost" asChild>
              <Link href="/contact">
                <Phone className="h-4 w-4 mr-2" />
                Contact
              </Link>
            </Button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            <Button variant="outline" asChild className="hidden lg:flex">
              <Link href="/login">Login</Link>
            </Button>

            <Button asChild className="hidden lg:flex">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground px-2">About</h3>
                    {aboutLinks.map((link) => (
                      <Button
                        key={link.href}
                        variant="ghost"
                        className="w-full justify-start gap-2"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <Link href={link.href}>
                          <link.icon className="h-4 w-4" />
                          {link.title}
                        </Link>
                      </Button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground px-2">Academics</h3>
                    {academicsLinks.map((link) => (
                      <Button
                        key={link.href}
                        variant="ghost"
                        className="w-full justify-start"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <Link href={link.href}>{link.title}</Link>
                      </Button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-muted-foreground px-2">Quick Links</h3>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      asChild
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/research">Research</Link>
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      asChild
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/news">News</Link>
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      asChild
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/contact">Contact</Link>
                    </Button>
                  </div>

                  <div className="pt-4 space-y-2 border-t">
                    <Button
                      variant="outline"
                      className="w-full"
                      asChild
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button
                      className="w-full"
                      asChild
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/admissions/apply">Apply Now</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}