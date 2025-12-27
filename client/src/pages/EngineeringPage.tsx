import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  FlaskConical, 
  Cog, 
  Zap, 
  Radio, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Wrench,
  Factory
} from "lucide-react";
import { Link } from "wouter";

export default function EngineeringPage() {
  const programs = [
    {
      title: "Mechanical Engineering",
      description: "Thermodynamics, robotics, manufacturing, and automotive systems",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Cog
    },
    {
      title: "Civil Engineering",
      description: "Structural design, construction management, and urban planning",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Building2
    },
    {
      title: "Electrical Engineering",
      description: "Power systems, renewable energy, and electrical machines",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Zap
    },
    {
      title: "Electronics Engineering",
      description: "Embedded systems, VLSI design, and communication systems",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Radio
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Accredited Programs",
      description: "ABET accredited programs recognized globally"
    },
    {
      icon: Factory,
      title: "Industry Labs",
      description: "Hands-on experience with industrial-grade equipment"
    },
    {
      icon: Globe,
      title: "Global Exposure",
      description: "International internships and exchange programs"
    },
    {
      icon: Target,
      title: "98% Placement",
      description: "Excellent placement record with top engineering firms"
    }
  ];

  const facilities = [
    "Advanced CAD/CAM laboratories",
    "Robotics and automation workshop",
    "High-voltage electrical lab",
    "Materials testing and analysis center",
    "Civil engineering surveying lab",
    "Electronics and communication lab"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-orange-500/10 via-background to-amber-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <FlaskConical className="h-4 w-4" />
                  Department of Engineering
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Build the <span className="text-orange-600">Infrastructure</span> of Tomorrow
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master the principles of engineering across mechanical, civil, electrical, and electronics disciplines with our comprehensive programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-orange-600 hover:bg-orange-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">35</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <FlaskConical className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">4,500+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">98%</div>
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
                Comprehensive engineering programs covering all major disciplines
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-orange-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Engineering?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                World-class engineering education with practical industry experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-orange-600" />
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
                  Our engineering department features industry-standard equipment and laboratories for hands-on learning.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Wrench className="h-12 w-12 text-orange-600" />
                      <div>
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-sm text-muted-foreground">Engineering Labs</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-orange-600" />
                      <div>
                        <div className="text-2xl font-bold">800+</div>
                        <div className="text-sm text-muted-foreground">Research Projects</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-orange-600" />
                      <div>
                        <div className="text-2xl font-bold">75+</div>
                        <div className="text-sm text-muted-foreground">Industry Partners</div>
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
                Our graduates work with leading engineering and construction companies worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Design & Development</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Product Design Engineer</li>
                  <li>• R&D Engineer</li>
                  <li>• CAD/CAM Specialist</li>
                  <li>• Systems Engineer</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Construction & Infrastructure</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Project Manager</li>
                  <li>• Structural Engineer</li>
                  <li>• Site Engineer</li>
                  <li>• Quality Control Engineer</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Power & Energy</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Power Systems Engineer</li>
                  <li>• Renewable Energy Specialist</li>
                  <li>• Control Systems Engineer</li>
                  <li>• Energy Consultant</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-orange-600 to-amber-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Engineer Your Future</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of innovators and problem-solvers shaping the world's infrastructure.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-orange-600"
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
