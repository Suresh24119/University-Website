import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Atom, 
  Dna, 
  Leaf, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  FlaskConical,
  Target,
  CheckCircle2,
  ArrowRight,
  Microscope,
  Beaker
} from "lucide-react";
import { Link } from "wouter";

export default function NaturalSciencesPage() {
  const programs = [
    {
      title: "Physics",
      description: "Classical mechanics, quantum physics, and astrophysics",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Atom
    },
    {
      title: "Chemistry",
      description: "Organic, inorganic, physical, and analytical chemistry",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: FlaskConical
    },
    {
      title: "Biology",
      description: "Molecular biology, genetics, ecology, and biotechnology",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Dna
    },
    {
      title: "Environmental Science",
      description: "Climate change, conservation, and sustainable development",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Leaf
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Research Excellence",
      description: "Leading research programs and publications"
    },
    {
      icon: Microscope,
      title: "Advanced Labs",
      description: "State-of-the-art research laboratories"
    },
    {
      icon: Globe,
      title: "Field Studies",
      description: "Hands-on field research opportunities"
    },
    {
      icon: Target,
      title: "93% Placement",
      description: "Excellent placement in research and industry"
    }
  ];

  const facilities = [
    "Advanced physics laboratory",
    "Chemistry research lab with fume hoods",
    "Molecular biology and genetics lab",
    "Environmental monitoring station",
    "Electron microscopy facility",
    "Greenhouse and botanical garden"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-teal-500/10 via-background to-emerald-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-teal-500/10 text-teal-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Globe className="h-4 w-4" />
                  Department of Natural Sciences
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Explore the <span className="text-teal-600">Natural</span> World
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Discover the wonders of nature through our comprehensive programs in physics, chemistry, biology, and environmental science.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-teal-600 hover:bg-teal-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">20</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Globe className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">2,200+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">93%</div>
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
                Comprehensive natural sciences programs for aspiring scientists and researchers
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-teal-500 to-emerald-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-teal-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Natural Sciences?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in scientific education with cutting-edge research facilities
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-teal-600" />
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
                <h2 className="text-3xl font-bold mb-6">State-of-the-Art Research Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our natural sciences department features advanced laboratories and research equipment.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-teal-600" />
                      <div>
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-sm text-muted-foreground">Research Labs</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Beaker className="h-12 w-12 text-teal-600" />
                      <div>
                        <div className="text-2xl font-bold">450+</div>
                        <div className="text-sm text-muted-foreground">Research Projects</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-teal-600" />
                      <div>
                        <div className="text-2xl font-bold">200+</div>
                        <div className="text-sm text-muted-foreground">Publications/Year</div>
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
                Our graduates pursue diverse careers in science and research
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Research & Development</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Research Scientist</li>
                  <li>• Laboratory Technician</li>
                  <li>• R&D Specialist</li>
                  <li>• Quality Control Analyst</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Industry & Environment</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Environmental Consultant</li>
                  <li>• Biotechnology Specialist</li>
                  <li>• Pharmaceutical Scientist</li>
                  <li>• Conservation Scientist</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Academia & Education</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• University Professor</li>
                  <li>• Science Teacher</li>
                  <li>• Science Communicator</li>
                  <li>• Research Fellow</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-teal-600 to-emerald-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Begin Your Scientific Journey</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of scientists and researchers exploring the mysteries of nature.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-teal-600"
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
