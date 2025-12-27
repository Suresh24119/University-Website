import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Menu, GraduationCap, Search, ChevronDown, Sparkles, BookOpen, Users, Building2, Trophy, Phone } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const aboutLinks = [
    { title: "History", href: "/about/history", icon: BookOpen },
    { title: "Mission & Vision", href: "/about/mission", icon: Sparkles },
    { title: "Library", href: "/library", icon: Building2 },
    { title: "Alumni Network", href: "/alumni", icon: Users },
  ];

  const academicsLinks = [
    { title: "Departments", href: "/academics/departments" },
    { title: "Courses & Syllabus", href: "/academics/courses" },
    { title: "Browse Courses", href: "/courses" },
    { title: "Faculty Members", href: "/academics/faculty" },
  ];

  const admissionsLinks = [
    { title: "Undergraduate", href: "/admissions/undergraduate" },
    { title: "Postgraduate", href: "/admissions/postgraduate" },
    { title: "Fees & Scholarships", href: "/admissions/fees" },
    { title: "Apply Online", href: "/admissions/apply" },
  ];

  const studentLifeLinks = [
    { title: "Clubs & Societies", href: "/student-life/clubs" },
    { title: "Events & Festivals", href: "/student-life/events" },
    { title: "Hostel & Facilities", href: "/student-life/hostel" },
    { title: "Sports", href: "/student-life/sports" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-effect ${
      scrolled 
        ? 'bg-background/70 backdrop-blur-2xl border-b border-border/40 shadow-2xl' 
        : 'bg-background/50 backdrop-blur-xl border-b border-border/20'
    }`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl group-hover:bg-primary/30 transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-primary to-primary/80 p-2 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text leading-tight">
                Excellence University
              </span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-wide leading-tight">
                Est. 1950 • Shaping Futures
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
            {/* About Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1 rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                  About
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 rounded-xl p-2">
                {aboutLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <DropdownMenuItem className="rounded-lg cursor-pointer gap-3 p-3">
                      <link.icon className="h-4 w-4 text-primary" />
                      <span>{link.title}</span>
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Academics Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1 rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                  Academics
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 rounded-xl p-2">
                {academicsLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <DropdownMenuItem className="rounded-lg cursor-pointer p-3">
                      {link.title}
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Admissions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1 rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                  Admissions
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 rounded-xl p-2">
                {admissionsLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <DropdownMenuItem className="rounded-lg cursor-pointer p-3">
                      {link.title}
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Research Link */}
            <Link href="/research">
              <Button variant="ghost" size="sm" className="rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                Research
              </Button>
            </Link>

            {/* Student Life Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1 rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                  Student Life
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 rounded-xl p-2">
                {studentLifeLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <DropdownMenuItem className="rounded-lg cursor-pointer p-3">
                      {link.title}
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Courses - Highlighted */}
            <Link href="/courses">
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md hover:shadow-lg transition-all duration-200 px-3">
                <BookOpen className="h-3.5 w-3.5 mr-1.5" />
                Courses
              </Button>
            </Link>

            {/* Placements Link */}
            <Link href="/placements">
              <Button variant="ghost" size="sm" className="rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                <Trophy className="h-3.5 w-3.5 mr-1.5" />
                Placements
              </Button>
            </Link>

            {/* Contact Link */}
            <Link href="/contact">
              <Button variant="ghost" size="sm" className="rounded-xl hover:bg-primary/10 transition-all duration-200 px-3">
                <Phone className="h-3.5 w-3.5 mr-1.5" />
                Contact
              </Button>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            <Button size="icon" variant="ghost" className="rounded-xl hidden xl:flex h-9 w-9">
              <Search className="h-4 w-4" />
            </Button>
            
            <ThemeToggle />
            
            <Link href="/login" className="hidden xl:block">
              <Button variant="outline" size="sm" className="rounded-xl border-2 hover:bg-primary/5 transition-all duration-200 px-3">
                Login
              </Button>
            </Link>
            
            <Link href="/admissions/apply" className="hidden lg:block">
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-accent to-accent/90 hover:from-accent/90 hover:to-accent text-accent-foreground shadow-md hover:shadow-lg transition-all duration-200 px-3">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Apply Now
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button size="icon" variant="ghost" className="lg:hidden rounded-xl">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    Menu
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col gap-4">
                  {/* Mobile About Section */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground px-2">About</p>
                    {aboutLinks.map((link) => (
                      <Link key={link.href} href={link.href}>
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start gap-3 rounded-xl"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <link.icon className="h-4 w-4 text-primary" />
                          {link.title}
                        </Button>
                      </Link>
                    ))}
                  </div>

                  {/* Mobile Academics Section */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground px-2">Academics</p>
                    {academicsLinks.map((link) => (
                      <Link key={link.href} href={link.href}>
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start rounded-xl"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.title}
                        </Button>
                      </Link>
                    ))}
                  </div>

                  {/* Mobile Quick Links */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground px-2">Quick Links</p>
                    <Link href="/courses">
                      <Button 
                        className="w-full justify-start rounded-xl bg-primary"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <BookOpen className="h-4 w-4 mr-2" />
                        Courses
                      </Button>
                    </Link>
                    <Link href="/placements">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-xl"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Trophy className="h-4 w-4 mr-2" />
                        Placements
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-xl"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                    </Link>
                  </div>

                  {/* Mobile Actions */}
                  <div className="pt-4 space-y-2 border-t">
                    <Link href="/login">
                      <Button 
                        variant="outline" 
                        className="w-full rounded-xl"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/admissions/apply">
                      <Button 
                        className="w-full rounded-xl bg-gradient-to-r from-accent to-accent/90"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Decorative bottom border with shimmer */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent shimmer"></div>
      
      {/* Subtle glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm"></div>
    </nav>
  );
}
