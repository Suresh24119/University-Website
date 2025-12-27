import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Music, 
  Theater, 
  Radio, 
  Film, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Mic,
  Video
} from "lucide-react";
import { Link } from "wouter";

export default function PerformingArtsPage() {
  const programs = [
    {
      title: "Music",
      description: "Classical, contemporary, vocal, and instrumental music",
      duration: "4 Years",
      degree: "Bachelor of Performing Arts (BPA)",
      icon: Music
    },
    {
      title: "Theatre & Drama",
      description: "Acting, directing, stagecraft, and theatrical production",
      duration: "4 Years",
      degree: "Bachelor of Performing Arts (BPA)",
      icon: Theater
    },
    {
      title: "Dance",
      description: "Classical, contemporary, choreography, and dance therapy",
      duration: "4 Years",
      degree: "Bachelor of Performing Arts (BPA)",
      icon: Radio
    },
    {
      title: "Cinematography & Film",
      description: "Film production, direction, editing, and screenwriting",
      duration: "4 Years",
      degree: "Bachelor of Fine Arts (BFA)",
      icon: Film
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Expert Faculty",
      description: "Learn from acclaimed performers and directors"
    },
    {
      icon: Theater,
      title: "Performance Venues",
      description: "Professional theaters and recording studios"
    },
    {
      icon: Globe,
      title: "Live Performances",
      description: "Regular shows and public performances"
    },
    {
      icon: Target,
      title: "88% Success Rate",
      description: "Graduates working in performing arts industry"
    }
  ];

  const facilities = [
    "500-seat auditorium and theater",
    "Professional recording studios",
    "Dance studios with sprung floors",
    "Film production equipment and editing suites",
    "Music practice rooms",
    "Costume and prop workshop"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-violet-500/10 via-background to-purple-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-violet-500/10 text-violet-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Music className="h-4 w-4" />
                  Department of Performing Arts
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Perform on the <span className="text-violet-600">World Stage</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master the performing arts through our comprehensive programs in music, theatre, dance, and cinematography.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-violet-600 hover:bg-violet-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">16</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Music className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">1,000+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">88%</div>
                        <div className="text-sm opacity-90">Success Rate</div>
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
                Comprehensive performing arts programs for aspiring performers and artists
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-violet-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Performing Arts?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in performing arts education with professional facilities
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-violet-600" />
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
                <h2 className="text-3xl font-bold mb-6">Professional Performance Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our performing arts department features professional-grade venues and equipment.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-violet-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-violet-600" />
                      <div>
                        <div className="text-2xl font-bold">3</div>
                        <div className="text-sm text-muted-foreground">Performance Venues</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Mic className="h-12 w-12 text-violet-600" />
                      <div>
                        <div className="text-2xl font-bold">100+</div>
                        <div className="text-sm text-muted-foreground">Shows/Year</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Video className="h-12 w-12 text-violet-600" />
                      <div>
                        <div className="text-2xl font-bold">50+</div>
                        <div className="text-sm text-muted-foreground">Film Productions</div>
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
                Our graduates excel in diverse performing arts careers
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Performance</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Professional Musician</li>
                  <li>• Actor/Actress</li>
                  <li>• Dancer/Choreographer</li>
                  <li>• Voice Artist</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Production & Direction</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Film Director</li>
                  <li>• Theatre Director</li>
                  <li>• Music Producer</li>
                  <li>• Cinematographer</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Education & Media</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Performing Arts Teacher</li>
                  <li>• Music Therapist</li>
                  <li>• Entertainment Journalist</li>
                  <li>• Arts Administrator</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-violet-600 to-purple-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Take Center Stage</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of performers and artists creating memorable experiences.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-violet-600"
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
