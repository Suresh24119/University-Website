import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Brain, 
  TrendingUp, 
  Scale, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function SocialSciencesPage() {
  const programs = [
    {
      title: "Sociology",
      description: "Study of human society, social relationships, and institutions",
      duration: "4 Years",
      degree: "Bachelor of Arts (BA)",
      icon: Users
    },
    {
      title: "Psychology",
      description: "Understanding human behavior, cognition, and mental processes",
      duration: "4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Brain
    },
    {
      title: "Economics",
      description: "Analysis of production, distribution, and consumption of goods",
      duration: "4 Years",
      degree: "Bachelor of Arts (BA)",
      icon: TrendingUp
    },
    {
      title: "Political Science",
      description: "Study of government systems, political behavior, and public policy",
      duration: "4 Years",
      degree: "Bachelor of Arts (BA)",
      icon: Scale
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Expert Faculty",
      description: "Learn from renowned professors with extensive research experience"
    },
    {
      icon: BookOpen,
      title: "Research Opportunities",
      description: "Engage in cutting-edge research projects and publications"
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "International exchange programs and diverse cultural exposure"
    },
    {
      icon: Target,
      title: "Career Support",
      description: "Dedicated placement cell with 95% placement rate"
    }
  ];

  const facilities = [
    "State-of-the-art research laboratories",
    "Extensive digital and physical library resources",
    "Psychology lab with modern equipment",
    "Economics research center",
    "Seminar halls and discussion rooms",
    "Computer labs with statistical software"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-rose-500/10 via-background to-pink-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-rose-500/10 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Users className="h-4 w-4" />
                  Department of Social Sciences
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Understanding <span className="text-rose-600">Society</span> & <span className="text-rose-600">Human Behavior</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Explore the complexities of human society, behavior, and institutions through our comprehensive social sciences programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-rose-600 hover:bg-rose-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">26</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Users className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">2,500+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">95%</div>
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
                Choose from our diverse range of social science programs designed to prepare you for a successful career
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-rose-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Social Sciences?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our department offers world-class education with comprehensive support for your academic journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-rose-600" />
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
                  Our department is equipped with modern facilities and resources to support your learning and research endeavors.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-rose-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-rose-500/20 to-pink-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-rose-600" />
                      <div>
                        <div className="text-2xl font-bold">5</div>
                        <div className="text-sm text-muted-foreground">Research Centers</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-rose-600" />
                      <div>
                        <div className="text-2xl font-bold">50,000+</div>
                        <div className="text-sm text-muted-foreground">Books & Journals</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-rose-600" />
                      <div>
                        <div className="text-2xl font-bold">30+</div>
                        <div className="text-sm text-muted-foreground">Partner Universities</div>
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
                Our graduates excel in diverse fields and make meaningful contributions to society
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Public Sector</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Government Administration</li>
                  <li>• Policy Analysis</li>
                  <li>• Social Work</li>
                  <li>• Public Health</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Private Sector</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Human Resources</li>
                  <li>• Market Research</li>
                  <li>• Consulting</li>
                  <li>• Corporate Training</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Research & Academia</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Research Analyst</li>
                  <li>• University Professor</li>
                  <li>• Think Tank Researcher</li>
                  <li>• Data Scientist</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-rose-600 to-pink-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our vibrant community of scholars and make a difference in understanding human society.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-rose-600"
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
