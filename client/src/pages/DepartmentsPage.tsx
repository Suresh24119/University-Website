import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Computer, 
  FlaskConical, 
  Calculator, 
  Briefcase, 
  Heart, 
  Building2,
  Monitor,
  Globe,
  Scale,
  Palette,
  Music,
  Users,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function DepartmentsPage() {
  const departments = [
    {
      icon: Computer,
      title: "Computer Science",
      description: "AI, Machine Learning, and cutting-edge software development",
      courses: "28 Courses Available",
      color: "from-blue-500 to-blue-600",
      href: "/academics/departments/cs"
    },
    {
      icon: FlaskConical,
      title: "Engineering",
      description: "Mechanical, Civil, Electrical, and Electronics excellence",
      courses: "35 Courses Available",
      color: "from-orange-500 to-orange-600",
      href: "/academics/departments/engineering"
    },
    {
      icon: Calculator,
      title: "Mathematics",
      description: "Pure mathematics, applied statistics, and data analytics",
      courses: "18 Courses Available",
      color: "from-purple-500 to-purple-600",
      href: "/academics/departments/math"
    },
    {
      icon: Briefcase,
      title: "Business Administration",
      description: "MBA, Finance, Marketing, and Entrepreneurship programs",
      courses: "24 Courses Available",
      color: "from-green-500 to-green-600",
      href: "/academics/departments/business"
    },
    {
      icon: Heart,
      title: "Medical Sciences",
      description: "Medicine, Nursing, Pharmacy, and allied health sciences",
      courses: "22 Courses Available",
      color: "from-red-500 to-red-600",
      href: "/academics/departments/medical"
    },
    {
      icon: Building2,
      title: "Architecture",
      description: "Architecture, Interior Design, and urban planning",
      courses: "15 Courses Available",
      color: "from-cyan-500 to-cyan-600",
      href: "/academics/departments/architecture"
    },
    {
      icon: Monitor,
      title: "Information Technology",
      description: "Cybersecurity, Networking, Cloud Computing, and Data Science",
      courses: "22 Courses Available",
      color: "from-indigo-500 to-indigo-600",
      href: "/academics/departments/it"
    },
    {
      icon: Globe,
      title: "Natural Sciences",
      description: "Physics, Chemistry, Biology, and Environmental Science",
      courses: "20 Courses Available",
      color: "from-teal-500 to-teal-600",
      href: "/academics/departments/sciences"
    },
    {
      icon: Scale,
      title: "Law & Legal Studies",
      description: "Constitutional, Criminal, and Corporate Law programs",
      courses: "18 Courses Available",
      color: "from-amber-500 to-amber-600",
      href: "/academics/departments/law"
    },
    {
      icon: Palette,
      title: "Fine Arts",
      description: "Visual Arts, Painting, Sculpture, and Digital Arts",
      courses: "12 Courses Available",
      color: "from-pink-500 to-pink-600",
      href: "/academics/departments/arts"
    },
    {
      icon: Music,
      title: "Performing Arts",
      description: "Music, Theatre, Dance, and Cinematography",
      courses: "16 Courses Available",
      color: "from-violet-500 to-violet-600",
      href: "/academics/departments/performing"
    },
    {
      icon: Users,
      title: "Social Sciences",
      description: "Sociology, Psychology, Economics & Political Science",
      courses: "26 Courses Available",
      color: "from-rose-500 to-rose-600",
      href: "/academics/departments/social"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-4">
                Our <span className="text-primary">Departments</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our diverse academic programs
              </p>
            </div>
          </div>
        </section>

        {/* Departments Grid */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept) => (
                <div
                  key={dept.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 card-effect"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${dept.color} shadow-lg`}>
                      <dept.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {dept.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {dept.description}
                    </p>
                    <p className="text-sm font-medium text-muted-foreground">
                      {dept.courses}
                    </p>
                  </div>

                  {/* View Courses Button */}
                  <Link href={dept.href}>
                    <Button 
                      variant="ghost" 
                      className="w-full mt-6 group-hover:bg-primary/10 transition-all duration-200"
                    >
                      View Courses
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">12</div>
                <div className="text-sm text-muted-foreground">Academic Departments</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">256</div>
                <div className="text-sm text-muted-foreground">Total Courses</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Expert Faculty</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Departments?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                World-class education with industry-leading faculty and state-of-the-art facilities
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Faculty</h3>
                <p className="text-muted-foreground">
                  Learn from industry professionals and renowned academics with years of experience
                </p>
              </div>

              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Modern Facilities</h3>
                <p className="text-muted-foreground">
                  State-of-the-art labs, libraries, and learning spaces equipped with latest technology
                </p>
              </div>

              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Global Recognition</h3>
                <p className="text-muted-foreground">
                  Internationally accredited programs recognized by leading institutions worldwide
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Explore our courses and find the perfect program that matches your passion and career goals.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/courses">
                  <Button size="lg" variant="secondary" className="rounded-xl">
                    Browse All Courses
                  </Button>
                </Link>
                <Link href="/admissions/apply">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-xl bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
