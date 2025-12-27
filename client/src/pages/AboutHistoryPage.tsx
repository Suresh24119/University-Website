import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, Award, Users, Building2 } from "lucide-react";

export default function AboutHistoryPage() {
  const milestones = [
    {
      year: "1950",
      title: "Foundation",
      description: "Excellence University was established with a vision to provide world-class education.",
      icon: Building2,
    },
    {
      year: "1965",
      title: "First Graduation",
      description: "The first batch of 150 students graduated with honors.",
      icon: Award,
    },
    {
      year: "1980",
      title: "Research Center",
      description: "Established state-of-the-art research facilities and innovation labs.",
      icon: Users,
    },
    {
      year: "1995",
      title: "International Recognition",
      description: "Received accreditation from international education bodies.",
      icon: Award,
    },
    {
      year: "2010",
      title: "Digital Campus",
      description: "Transformed into a fully digital smart campus with modern infrastructure.",
      icon: Building2,
    },
    {
      year: "2024",
      title: "75 Years of Excellence",
      description: "Celebrating 75 years of academic excellence and innovation.",
      icon: Calendar,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-4">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  Excellence University
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Our <span className="text-primary">History</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                A legacy of excellence spanning over seven decades, shaping minds and building futures.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">The Beginning</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Excellence University was founded in 1950 by a group of visionary educators who believed 
                    in the transformative power of education. What started as a small institution with just 
                    50 students has grown into one of the region's most prestigious universities.
                  </p>
                  <p>
                    Our founders envisioned a place where academic rigor meets practical application, where 
                    students are not just taught but inspired to think critically and innovate boldly.
                  </p>
                  <p>
                    Today, we stand proud with over 10,000 students, 500+ faculty members, and a global 
                    alumni network of 50,000+ professionals making their mark across industries worldwide.
                  </p>
                </div>
              </div>
              <div className="bg-muted rounded-lg p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary">75+</div>
                    <div className="text-sm text-muted-foreground mt-2">Years of Excellence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary">10K+</div>
                    <div className="text-sm text-muted-foreground mt-2">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground mt-2">Faculty Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary">50K+</div>
                    <div className="text-sm text-muted-foreground mt-2">Alumni</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Milestones</h2>
              <p className="mt-4 text-muted-foreground">Key moments that shaped our journey</p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-border hidden md:block"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col`}
                  >
                    {/* Content */}
                    <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                      <div className="bg-card border rounded-lg p-6 hover-elevate transition-all duration-300 card-effect">
                        <div className="flex items-center gap-3 mb-3">
                          <milestone.icon className="h-6 w-6 text-primary" />
                          <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Legacy Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Our Legacy Continues</h2>
              <p className="text-muted-foreground text-lg">
                As we look to the future, we remain committed to our founding principles of academic 
                excellence, innovation, and social responsibility. Every student who walks through our 
                doors becomes part of this rich legacy, carrying forward the torch of knowledge and 
                making their own mark on the world.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
