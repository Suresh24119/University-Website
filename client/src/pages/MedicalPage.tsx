import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Stethoscope, 
  Pill, 
  Activity, 
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Globe,
  Target,
  CheckCircle2,
  ArrowRight,
  Microscope,
  Syringe
} from "lucide-react";
import { Link } from "wouter";

export default function MedicalPage() {
  const programs = [
    {
      title: "Medicine (MBBS)",
      description: "Comprehensive medical education with clinical training",
      duration: "5.5 Years",
      degree: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
      icon: Stethoscope
    },
    {
      title: "Nursing",
      description: "Patient care, clinical practice, and healthcare management",
      duration: "4 Years",
      degree: "Bachelor of Science in Nursing (BSc Nursing)",
      icon: Heart
    },
    {
      title: "Pharmacy",
      description: "Pharmaceutical sciences, drug development, and clinical pharmacy",
      duration: "4 Years",
      degree: "Bachelor of Pharmacy (B.Pharm)",
      icon: Pill
    },
    {
      title: "Allied Health Sciences",
      description: "Medical laboratory, radiology, and physiotherapy programs",
      duration: "3-4 Years",
      degree: "Bachelor of Science (BSc)",
      icon: Activity
    }
  ];

  const features = [
    {
      icon: Award,
      title: "Accredited Programs",
      description: "Recognized by medical councils and healthcare authorities"
    },
    {
      icon: Microscope,
      title: "Research Excellence",
      description: "State-of-the-art research facilities and laboratories"
    },
    {
      icon: Globe,
      title: "Clinical Training",
      description: "Hands-on experience at affiliated teaching hospitals"
    },
    {
      icon: Target,
      title: "100% Placement",
      description: "Outstanding placement in hospitals and healthcare institutions"
    }
  ];

  const facilities = [
    "500-bed teaching hospital",
    "Advanced anatomy and pathology labs",
    "Simulation center with medical mannequins",
    "Pharmaceutical research laboratory",
    "Digital medical library",
    "Telemedicine and e-health center"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-red-500/10 via-background to-pink-500/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Heart className="h-4 w-4" />
                  Department of Medical Sciences
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
                  Heal, Care, <span className="text-red-600">Transform</span> Lives
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Pursue excellence in medicine, nursing, pharmacy, and allied health sciences with our comprehensive healthcare education programs.
                </p>
                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="bg-red-600 hover:bg-red-700 rounded-xl">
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
                <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">22</div>
                        <div className="text-sm opacity-90">Courses Available</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Heart className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-white">
                        <div className="text-3xl font-bold">3,500+</div>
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
                Comprehensive healthcare education programs for aspiring medical professionals
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 card-hover-lift hover-glow-border stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-red-500 to-pink-600 p-3 rounded-xl shadow-lg gradient-bg-animate">
                      <program.icon className="h-6 w-6 text-white card-icon icon-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-red-600 transition-colors">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Medical Sciences?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Excellence in medical education with world-class facilities and clinical training
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 card-effect parallax-hover stagger-item" style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-red-600" />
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
                  Our medical college features advanced facilities and teaching hospitals for comprehensive clinical training.
                </p>
                <div className="space-y-4">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-3xl p-8">
                  <div className="bg-card border rounded-2xl p-6 space-y-6 card-effect">
                    <div className="flex items-center gap-4">
                      <Building2 className="h-12 w-12 text-red-600" />
                      <div>
                        <div className="text-2xl font-bold">500</div>
                        <div className="text-sm text-muted-foreground">Hospital Beds</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Syringe className="h-12 w-12 text-red-600" />
                      <div>
                        <div className="text-2xl font-bold">15</div>
                        <div className="text-sm text-muted-foreground">Specialized Labs</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Globe className="h-12 w-12 text-red-600" />
                      <div>
                        <div className="text-2xl font-bold">25+</div>
                        <div className="text-sm text-muted-foreground">Partner Hospitals</div>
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
                Our graduates serve in leading hospitals and healthcare institutions worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Clinical Practice</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Medical Doctor</li>
                  <li>• Surgeon</li>
                  <li>• Specialist Physician</li>
                  <li>• General Practitioner</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Healthcare Services</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Registered Nurse</li>
                  <li>• Clinical Pharmacist</li>
                  <li>• Medical Laboratory Technologist</li>
                  <li>• Radiographer</li>
                </ul>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <h3 className="text-lg font-semibold mb-3">Research & Academia</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Medical Researcher</li>
                  <li>• Clinical Trial Coordinator</li>
                  <li>• Medical Professor</li>
                  <li>• Public Health Specialist</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-red-600 to-pink-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Begin Your Medical Career</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of healthcare professionals dedicated to saving lives and improving health.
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
                    className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-red-600"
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
