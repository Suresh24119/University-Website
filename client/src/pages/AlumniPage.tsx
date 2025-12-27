import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Award, Heart, TrendingUp, Globe } from "lucide-react";

export default function AlumniPage() {
  const achievements = [
    {
      icon: Briefcase,
      title: "CEOs & Founders",
      count: "500+",
      description: "Leading companies worldwide",
    },
    {
      icon: Award,
      title: "Award Winners",
      count: "200+",
      description: "National & international recognition",
    },
    {
      icon: Globe,
      title: "Countries",
      count: "75+",
      description: "Global alumni presence",
    },
    {
      icon: TrendingUp,
      title: "Success Rate",
      count: "95%",
      description: "Employed within 6 months",
    },
  ];

  const notableAlumni = [
    {
      name: "Dr. Sarah Johnson",
      batch: "Class of 1995",
      achievement: "CEO of TechCorp International",
      description: "Leading innovation in AI and machine learning",
    },
    {
      name: "Prof. Michael Chen",
      batch: "Class of 2000",
      achievement: "Nobel Prize Nominee",
      description: "Groundbreaking research in renewable energy",
    },
    {
      name: "Priya Sharma",
      batch: "Class of 2010",
      achievement: "Founder of EduTech Solutions",
      description: "Revolutionizing online education",
    },
    {
      name: "David Williams",
      batch: "Class of 2005",
      achievement: "Olympic Gold Medalist",
      description: "Excellence in athletics and sports",
    },
  ];

  const benefits = [
    "Lifetime access to university facilities",
    "Career networking opportunities",
    "Exclusive alumni events and reunions",
    "Mentorship programs",
    "Job placement assistance",
    "Continuing education discounts",
    "Alumni directory access",
    "University publications",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Users className="h-16 w-16 text-primary mx-auto mb-6" />
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Alumni <span className="text-primary">Network</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                Join a global community of 50,000+ successful professionals making their mark across industries.
              </p>
              <div className="mt-8 flex gap-4 justify-center">
                <Button size="lg" className="rounded-lg">
                  Join Alumni Network
                </Button>
                <Button size="lg" variant="outline" className="rounded-lg">
                  Update Your Profile
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="bg-card border rounded-xl p-6 text-center hover-elevate transition-all duration-300 card-effect"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <achievement.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{achievement.count}</div>
                  <h3 className="font-semibold mb-1">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Notable Alumni Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Notable Alumni</h2>
              <p className="mt-4 text-muted-foreground">
                Celebrating the achievements of our distinguished graduates
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {notableAlumni.map((alumni) => (
                <div
                  key={alumni.name}
                  className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 card-effect"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">
                        {alumni.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{alumni.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{alumni.batch}</p>
                      <p className="font-medium text-primary mb-2">{alumni.achievement}</p>
                      <p className="text-sm text-muted-foreground">{alumni.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Alumni Benefits</h2>
                <p className="text-muted-foreground mb-8">
                  As a valued member of our alumni community, you enjoy exclusive benefits and lifelong connections.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border rounded-xl p-8 card-effect">
                <Heart className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Stay Connected</h3>
                <p className="text-muted-foreground mb-6">
                  Keep in touch with your alma mater and fellow alumni. Share your success stories, 
                  mentor current students, and participate in exclusive events.
                </p>
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-semibold mb-2">Annual Reunion</h4>
                    <p className="text-sm text-muted-foreground">
                      Join us every year for homecoming celebrations and networking
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-semibold mb-2">Mentorship Program</h4>
                    <p className="text-sm text-muted-foreground">
                      Guide and inspire the next generation of students
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-semibold mb-2">Career Network</h4>
                    <p className="text-sm text-muted-foreground">
                      Connect with alumni in your industry for opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">What Alumni Say</h2>
              <p className="mt-4 text-muted-foreground">
                Hear from our graduates about their experiences
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 card-effect">
                <div className="mb-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "Excellence University gave me the foundation to build my career. The education, 
                    mentorship, and network have been invaluable."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary">RK</span>
                  </div>
                  <div>
                    <p className="font-semibold">Raj Kumar</p>
                    <p className="text-sm text-muted-foreground">Class of 2015</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <div className="mb-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "The skills and values I learned here continue to guide me. Proud to be part of 
                    this amazing alumni community."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary">AP</span>
                  </div>
                  <div>
                    <p className="font-semibold">Anita Patel</p>
                    <p className="text-sm text-muted-foreground">Class of 2012</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-xl p-6 card-effect">
                <div className="mb-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "Best decision of my life. The friendships, knowledge, and opportunities I gained 
                    here shaped who I am today."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary">JD</span>
                  </div>
                  <div>
                    <p className="font-semibold">John Doe</p>
                    <p className="text-sm text-muted-foreground">Class of 2018</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Reconnect?</h2>
              <p className="text-lg opacity-90 mb-8">
                Register with our alumni network and unlock exclusive benefits today.
              </p>
              <Button size="lg" variant="secondary" className="rounded-lg">
                Register Now
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
