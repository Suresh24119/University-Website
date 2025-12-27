import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Scale, 
  Gavel, 
  FileText, 
  Users, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  BookMarked
} from "lucide-react";
import { Link } from "wouter";

export default function LawPage() {
  const programs = [
    {
      title: "Constitutional Law",
      description: "Fundamental rights, constitutional principles, and governance",
      duration: "5 Years",
      degree: "Bachelor of Laws (LLB)",
      icon: Scale
    },
    {
      title: "Criminal Law",
      description: "Criminal justice, forensics, and criminal procedure",
      duration: "5 Years",
      degree: "Bachelor of Laws (LLB)",
      icon: Gavel
    },
    {
      title: "Corporate Law",
      description: "Business law, mergers & acquisitions, and corporate governance",
      duration: "5 Years",
      degree: "Bachelor of Laws (LLB)",
      icon: Briefcase
    },
    {
      title: "International Law",
      description: "Human rights, international trade, and diplomatic relations",
      duration: "5 Years",
      degree: "Bachelor of Laws (LLB)",
      icon: Globe
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Bar Council Approved",
      description: "Recognized by Bar Council and legal authorities"
    },
    {
      icon: BookMarked,
      title: "Moot Courts",
      description: "Practical training through moot court competitions"
    },
    {
      icon: Globe,
      title: "Legal Internships",
      description: "Internships with top law firms and courts"
    },
    {
      icon: Target,
      title: "92% Placement",
      description: "Excellent placement in legal profession"
    }
  ];

  const facilities = [
    "Fully equipped moot courtroom",
    "Extensive legal research library",
    "Digital legal databases (Manupatra, SCC Online)",
    "Legal aid clinic",
    "Seminar halls and discussion rooms",
    "International law resource center"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-amber-500/10 via-background to-yellow-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Scale className="h-4 w-4" />
                  Department of Law & Legal Studies
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Champion <span className="text-amber-600">Justice</span> & <span className="text-amber-600">Rights</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Pursue excellence in legal education through our comprehensive law programs covering constitutional, criminal, corporate, and international law.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-amber-600 hover:bg-amber-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-amber-500 to-yellow-600 rounded-3xl p-8 shadow-2xl">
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
                        <Scale className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">1,500+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">92%</div>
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
                Comprehensive legal education programs for aspiring lawyers and legal professionals
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-amber-500 to-yellow-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-amber-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Law & Legal Studies?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in legal education with practical training and industry exposure
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-amber-600" />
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
                <h2 className="text-3xl font-bold mb-6">World-Class Legal Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our law school features comprehensive facilities for practical legal training and research.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-amber-600" />
                      <div>
                        <div className="text-2xl font-bold">3</div>
                        <div className="text-sm text-muted-foreground">Moot Courtrooms</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <BookOpen className="h-12 w-12 text-amber-600" />
                      <div>
                        <div className="text-2xl font-bold">75,000+</div>
                        <div className="text-sm text-muted-foreground">Legal Books & Journals</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Users className="h-12 w-12 text-amber-600" />
                      <div>
                        <div className="text-2xl font-bold">100+</div>
                        <div className="text-sm text-muted-foreground">Moot Court Wins</div>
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
                Our graduates excel in diverse legal careers across the justice system
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Legal Practice</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Advocate/Lawyer</li>
                  <li>• Public Prosecutor</li>
                  <li>• Legal Consultant</li>
                  <li>• Litigation Attorney</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Corporate & Government</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Corporate Lawyer</li>
                  <li>• Legal Advisor</li>
                  <li>• Judicial Services</li>
                  <li>• Legal Officer</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Academia & Research</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Law Professor</li>
                  <li>• Legal Researcher</li>
                  <li>• Policy Analyst</li>
                  <li>• Legal Journalist</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-amber-600 to-yellow-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Begin Your Legal Career</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of legal professionals dedicated to upholding justice and the rule of law.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-amber-600"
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
