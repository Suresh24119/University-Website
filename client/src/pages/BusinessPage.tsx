import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  TrendingUp, 
  DollarSign, 
  Users, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  LineChart,
  Lightbulb
} from "lucide-react";
import { Link } from "wouter";

export default function BusinessPage() {
  const programs = [
    {
      title: "Master of Business Administration (MBA)",
      description: "Comprehensive management education with leadership focus",
      duration: "2 Years",
      degree: "MBA",
      icon: Briefcase
    },
    {
      title: "Finance & Accounting",
      description: "Financial management, investment banking, and corporate finance",
      duration: "4 Years",
      degree: "Bachelor of Business Administration (BBA)",
      icon: DollarSign
    },
    {
      title: "Marketing & Brand Management",
      description: "Digital marketing, consumer behavior, and brand strategy",
      duration: "4 Years",
      degree: "Bachelor of Business Administration (BBA)",
      icon: TrendingUp
    },
    {
      title: "Entrepreneurship & Innovation",
      description: "Startup management, venture capital, and business development",
      duration: "4 Years",
      degree: "Bachelor of Business Administration (BBA)",
      icon: Lightbulb
    }
  ];

  const features = [
    {
      icon: Award,
      title: "AACSB Accredited",
      description: "Internationally recognized business school accreditation"
    },
    {
      icon: Users,
      title: "Industry Mentors",
      description: "Learn from successful business leaders and entrepreneurs"
    },
    {
      icon: Globe,
      title: "Global Exposure",
      description: "International exchange programs and study tours"
    },
    {
      icon: Target,
      title: "97% Placement",
      description: "Outstanding placement record with top companies"
    }
  ];

  const facilities = [
    "Bloomberg Terminal Lab for financial analysis",
    "Entrepreneurship incubation center",
    "Case study discussion rooms",
    "Business simulation software",
    "Executive education center",
    "Corporate resource library"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-500/10 via-background to-emerald-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Briefcase className="h-4 w-4" />
                  Department of Business Administration
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Lead the <span className="text-green-600">Business</span> World
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Develop leadership skills and business acumen through our comprehensive MBA, finance, marketing, and entrepreneurship programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-green-600 hover:bg-green-700 rounded-xl">
                      Apply Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="rounded-xl">
                      Contact Department
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">24</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Briefcase className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">2,800+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">97%</div>
                        <div className="text-sm opacity-90">Placement Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Programs</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive business education programs designed for future leaders
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-green-600 transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {program.description}
                      </p>
                      <div className="flex gap-4 text-sm">
                        <span className="text-muted-foreground">
                          <strong>Duration:</strong> {program.duration}
                        </span>
                        <span className="text-muted-foreground">
                          <strong>Degree:</strong> {program.degree}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Business Administration?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                World-class business education with strong industry connections
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">World-Class Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our business school features cutting-edge facilities and resources for practical learning.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-green-600" />
                      <div>
                        <div className="text-2xl font-bold">6</div>
                        <div className="text-sm text-muted-foreground">Specialized Centers</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <LineChart className="h-12 w-12 text-green-600" />
                      <div>
                        <div className="text-2xl font-bold">200+</div>
                        <div className="text-sm text-muted-foreground">Corporate Partners</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-green-600" />
                      <div>
                        <div className="text-2xl font-bold">60+</div>
                        <div className="text-sm text-muted-foreground">Global Universities</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Career Opportunities */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Career Opportunities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our graduates excel in diverse business roles across industries
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Management</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Business Consultant</li>
                  <li>• Operations Manager</li>
                  <li>• Project Manager</li>
                  <li>• Strategy Analyst</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Finance & Marketing</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Investment Banker</li>
                  <li>• Financial Analyst</li>
                  <li>• Marketing Manager</li>
                  <li>• Brand Strategist</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Entrepreneurship</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Startup Founder</li>
                  <li>• Business Development Manager</li>
                  <li>• Venture Capitalist</li>
                  <li>• Innovation Consultant</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Start Your Business Journey</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of future business leaders and entrepreneurs.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/admissions/apply">
                  <Button size="lg" variant="secondary" className="rounded-xl">
                    Apply Now
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-green-600"
                  >
                    View All Courses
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
