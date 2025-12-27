import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Computer, 
  Brain, 
  Code, 
  Database, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Shield
} from "lucide-react";
import { Link } from "wouter";

export default function ComputerSciencePage() {
  const programs = [
    {
      title: "Artificial Intelligence & Machine Learning",
      description: "Deep learning, neural networks, and intelligent systems",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Brain,
      link: "/program/ai-machine-learning"
    },
    {
      title: "Software Engineering",
      description: "Full-stack development, DevOps, and software architecture",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Code,
      link: "/program/software-engineering"
    },
    {
      title: "Data Science & Analytics",
      description: "Big data, statistical analysis, and predictive modeling",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Database,
      link: "/program/data-science"
    },
    {
      title: "Cybersecurity",
      description: "Network security, ethical hacking, and cryptography",
      duration: "4 Years",
      degree: "Bachelor of Technology (B.Tech)",
      icon: Shield,
      link: "/program/cybersecurity"
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Industry Experts",
      description: "Learn from professors with real-world tech industry experience"
    },
    {
      icon: Cpu,
      title: "Cutting-Edge Labs",
      description: "Access to latest hardware and software development tools"
    },
    {
      icon: Globe,
      title: "Global Partnerships",
      description: "Collaborations with tech giants like Google, Microsoft, and Amazon"
    },
    {
      icon: Target,
      title: "100% Placement",
      description: "Outstanding placement record with top tech companies"
    }
  ];

  const facilities = [
    "High-performance computing clusters",
    "AI/ML research laboratory with GPU servers",
    "Software development labs with latest IDEs",
    "Cybersecurity and network security lab",
    "Innovation and startup incubation center",
    "24/7 access to cloud computing resources"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-500/10 via-background to-cyan-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Computer className="h-4 w-4" />
                  Department of Computer Science
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Innovate the <span className="text-blue-600">Future</span> of <span className="text-blue-600">Technology</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master cutting-edge technologies in AI, software development, data science, and cybersecurity with our world-class computer science programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">28</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Computer className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">3,200+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">100%</div>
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
                Specialized programs designed to prepare you for the rapidly evolving tech industry
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <Link key={program.title} href={program.link}>
                  <div
                    className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                        <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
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
                        <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:gap-2 transition-all">
                          Learn More
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Computer Science?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in education with industry connections and state-of-the-art infrastructure
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-blue-600" />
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
                <h2 className="text-3xl font-bold mb-6">State-of-the-Art Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our department features cutting-edge technology and infrastructure to support your learning journey.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold">8</div>
                        <div className="text-sm text-muted-foreground">Specialized Labs</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold">500+</div>
                        <div className="text-sm text-muted-foreground">Research Projects</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold">50+</div>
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
                Our graduates are hired by leading tech companies worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3">Software Development</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Full Stack Developer</li>
                  <li>• Mobile App Developer</li>
                  <li>• DevOps Engineer</li>
                  <li>• Cloud Architect</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3">Data & AI</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Data Scientist</li>
                  <li>• ML Engineer</li>
                  <li>• AI Researcher</li>
                  <li>• Business Analyst</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3">Security & Systems</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Security Analyst</li>
                  <li>• Network Engineer</li>
                  <li>• Systems Administrator</li>
                  <li>• Ethical Hacker</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Start Your Tech Journey Today</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join thousands of successful graduates who are shaping the future of technology.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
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
