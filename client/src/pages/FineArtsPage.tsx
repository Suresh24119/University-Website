import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  Paintbrush, 
  Image, 
  Layers, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Camera
} from "lucide-react";
import { Link } from "wouter";

export default function FineArtsPage() {
  const programs = [
    {
      title: "Visual Arts",
      description: "Drawing, painting, printmaking, and mixed media",
      duration: "4 Years",
      degree: "Bachelor of Fine Arts (BFA)",
      icon: Paintbrush
    },
    {
      title: "Sculpture",
      description: "3D art, installation, and contemporary sculpture",
      duration: "4 Years",
      degree: "Bachelor of Fine Arts (BFA)",
      icon: Layers
    },
    {
      title: "Digital Arts",
      description: "Digital illustration, graphic design, and multimedia art",
      duration: "4 Years",
      degree: "Bachelor of Fine Arts (BFA)",
      icon: Image
    },
    {
      title: "Photography",
      description: "Fine art photography, commercial photography, and photojournalism",
      duration: "4 Years",
      degree: "Bachelor of Fine Arts (BFA)",
      icon: Camera
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Award-Winning Faculty",
      description: "Learn from renowned artists and art educators"
    },
    {
      icon: Sparkles,
      title: "Art Studios",
      description: "Dedicated studio spaces for each discipline"
    },
    {
      icon: Globe,
      title: "Gallery Exhibitions",
      description: "Regular exhibitions and art shows"
    },
    {
      icon: Target,
      title: "90% Success Rate",
      description: "Graduates working as professional artists"
    }
  ];

  const facilities = [
    "Individual artist studios",
    "Painting and drawing studios",
    "Sculpture workshop with tools",
    "Digital art lab with Wacom tablets",
    "Photography darkroom and studio",
    "Art gallery and exhibition space"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-pink-500/10 via-background to-fuchsia-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-pink-500/10 text-pink-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Palette className="h-4 w-4" />
                  Department of Fine Arts
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Create <span className="text-pink-600">Art</span> That Inspires
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Express your creativity through our comprehensive fine arts programs in visual arts, sculpture, digital arts, and photography.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-pink-600 hover:bg-pink-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-pink-500 to-fuchsia-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">12</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Palette className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">800+</div>
                        <div className="text-sm opacity-90">Active Students</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">90%</div>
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
                Comprehensive fine arts programs for aspiring artists and creatives
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-pink-500 to-fuchsia-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-pink-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Fine Arts?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in art education with professional studio facilities
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-pink-600" />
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
                <h2 className="text-3xl font-bold mb-6">Professional Art Facilities</h2>
                <p className="text-muted-foreground mb-8">
                  Our fine arts department features professional-grade studios and equipment for all disciplines.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-pink-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-pink-500/20 to-fuchsia-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-pink-600" />
                      <div>
                        <div className="text-2xl font-bold">15</div>
                        <div className="text-sm text-muted-foreground">Art Studios</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Sparkles className="h-12 w-12 text-pink-600" />
                      <div>
                        <div className="text-2xl font-bold">50+</div>
                        <div className="text-sm text-muted-foreground">Exhibitions/Year</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-pink-600" />
                      <div>
                        <div className="text-2xl font-bold">20+</div>
                        <div className="text-sm text-muted-foreground">Gallery Partners</div>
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
                Our graduates pursue diverse careers in the creative arts industry
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Fine Arts Practice</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Professional Artist</li>
                  <li>• Gallery Curator</li>
                  <li>• Art Director</li>
                  <li>• Freelance Illustrator</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Design & Media</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Graphic Designer</li>
                  <li>• Digital Artist</li>
                  <li>• Photographer</li>
                  <li>• Creative Director</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Education & Consulting</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Art Teacher</li>
                  <li>• Art Therapist</li>
                  <li>• Museum Educator</li>
                  <li>• Art Consultant</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-pink-600 to-fuchsia-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Unleash Your Creativity</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of artists and creators shaping the visual culture of tomorrow.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-pink-600"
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
