import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Calculator, 
  TrendingUp, 
  PieChart, 
  Binary, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Sigma,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";

export default function MathematicsPage() {
  const programs = [
    {
      title: "Pure Mathematics",
      description: "Abstract algebra, topology, real and complex analysis",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Sigma
    },
    {
      title: "Applied Mathematics",
      description: "Differential equations, numerical methods, and optimization",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Calculator
    },
    {
      title: "Statistics & Data Analytics",
      description: "Statistical modeling, machine learning, and predictive analytics",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: BarChart3
    },
    {
      title: "Computational Mathematics",
      description: "Algorithms, scientific computing, and mathematical modeling",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Binary
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Expert Faculty",
      description: "Learn from award-winning mathematicians and researchers"
    },
    {
      icon: PieChart,
      title: "Research Focus",
      description: "Engage in cutting-edge mathematical research projects"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Collaborations with top mathematical institutes worldwide"
    },
    {
      icon: Target,
      title: "Career Success",
      description: "96% placement in analytics, finance, and research roles"
    }
  ];

  const facilities = [
    "Advanced computational mathematics lab",
    "Statistical software suite (R, Python, MATLAB)",
    "Mathematics research library",
    "Collaborative study and seminar rooms",
    "High-performance computing cluster",
    "Data visualization and analytics lab"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-500/10 via-background to-violet-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-500/10 text-purple-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Calculator className="h-4 w-4" />
                  Department of Mathematics
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Discover the <span className="text-purple-600">Language</span> of the Universe
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Explore pure mathematics, applied statistics, and data analytics with our comprehensive programs designed for analytical minds.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-purple-600 hover:bg-purple-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-purple-500 to-violet-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">18</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Calculator className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">1,800+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">96%</div>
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
                Specialized mathematics programs for theoretical and applied learning
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-purple-500 to-violet-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Mathematics?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in mathematical education with strong research and industry connections
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-purple-600" />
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
                <h2 className="text-3xl font-bold mb-6">Advanced Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our mathematics department provides state-of-the-art computational resources and collaborative spaces.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-purple-500/20 to-violet-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-purple-600" />
                      <div>
                        <div className="text-2xl font-bold">4</div>
                        <div className="text-sm text-muted-foreground">Research Centers</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-purple-600" />
                      <div>
                        <div className="text-2xl font-bold">300+</div>
                        <div className="text-sm text-muted-foreground">Research Papers/Year</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-purple-600" />
                      <div>
                        <div className="text-2xl font-bold">40+</div>
                        <div className="text-sm text-muted-foreground">Partner Institutions</div>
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
                Mathematics graduates are in high demand across diverse industries
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Finance & Banking</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Quantitative Analyst</li>
                  <li>• Risk Manager</li>
                  <li>• Financial Modeler</li>
                  <li>• Investment Analyst</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Data & Analytics</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Data Scientist</li>
                  <li>• Statistical Analyst</li>
                  <li>• Business Intelligence Analyst</li>
                  <li>• Operations Research Analyst</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Research & Academia</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Research Mathematician</li>
                  <li>• University Professor</li>
                  <li>• Applied Mathematician</li>
                  <li>• Cryptographer</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-purple-600 to-violet-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Begin Your Mathematical Journey</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of problem-solvers and analytical thinkers shaping the future through mathematics.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-purple-600"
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
