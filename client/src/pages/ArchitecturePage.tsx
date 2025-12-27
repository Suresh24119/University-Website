import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  Home, 
  Ruler, 
  PenTool, 
  BookOpen,
  Award,
  GraduationCap,
  Building,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Layers,
  Map
} from "lucide-react";
import { Link } from "wouter";

export default function ArchitecturePage() {
  const programs = [
    {
      title: "Architecture",
      description: "Building design, sustainable architecture, and urban development",
      duration: "5 Years",
      degree: "Bachelor of Architecture (B.Arch)",
      icon: Building2
    },
    {
      title: "Interior Design",
      description: "Space planning, furniture design, and interior decoration",
      duration: "4 Years",
      degree: "Bachelor of Design (B.Des)",
      icon: Home
    },
    {
      title: "Urban Planning",
      description: "City planning, transportation systems, and community development",
      duration: "4 Years",
      degree: "Bachelor of Planning (B.Plan)",
      icon: Map
    },
    {
      title: "Landscape Architecture",
      description: "Outdoor space design, environmental planning, and green infrastructure",
      duration: "4 Years",
      degree: "Bachelor of Landscape Architecture (BLA)",
      icon: Layers
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Accredited Programs",
      description: "Recognized by national and international architecture councils"
    },
    {
      icon: PenTool,
      title: "Design Studios",
      description: "State-of-the-art design studios and workshops"
    },
    {
      icon: Globe,
      title: "Global Exposure",
      description: "International study tours and exchange programs"
    },
    {
      icon: Target,
      title: "94% Placement",
      description: "Excellent placement with top architecture firms"
    }
  ];

  const facilities = [
    "Digital design labs with CAD/BIM software",
    "Physical model-making workshop",
    "Material library and resource center",
    "3D printing and fabrication lab",
    "Photography and visualization studio",
    "Sustainable design research center"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-cyan-500/10 via-background to-teal-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Building2 className="h-4 w-4" />
                  Department of Architecture
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Design the <span className="text-cyan-600">Built</span> Environment
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Create innovative spaces and sustainable structures through our comprehensive architecture, interior design, and urban planning programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-cyan-500 to-teal-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">15</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Building2 className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">1,200+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">94%</div>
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
                Comprehensive design education programs for aspiring architects and planners
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-cyan-500 to-teal-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Architecture?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in design education with hands-on learning and industry exposure
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-cyan-600" />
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
                  Our architecture school features cutting-edge design studios and fabrication facilities.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Ruler className="h-12 w-12 text-cyan-600" />
                      <div>
                        <div className="text-2xl font-bold">10</div>
                        <div className="text-sm text-muted-foreground">Design Studios</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-cyan-600" />
                      <div>
                        <div className="text-2xl font-bold">400+</div>
                        <div className="text-sm text-muted-foreground">Design Projects/Year</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-cyan-600" />
                      <div>
                        <div className="text-2xl font-bold">35+</div>
                        <div className="text-sm text-muted-foreground">Partner Firms</div>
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
                Our graduates work with leading architecture and design firms worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Architecture Practice</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Licensed Architect</li>
                  <li>• Project Architect</li>
                  <li>• Design Architect</li>
                  <li>• Construction Manager</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Design & Planning</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Interior Designer</li>
                  <li>• Urban Planner</li>
                  <li>• Landscape Architect</li>
                  <li>• Sustainability Consultant</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Specialized Roles</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• BIM Specialist</li>
                  <li>• Architectural Visualizer</li>
                  <li>• Heritage Conservation Architect</li>
                  <li>• Real Estate Developer</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-cyan-600 to-teal-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Shape the Future of Design</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of creative designers and architects transforming the built environment.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-cyan-600"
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
