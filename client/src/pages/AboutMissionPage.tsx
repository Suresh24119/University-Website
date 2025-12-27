import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Lightbulb, Users, Globe } from "lucide-react";

export default function AboutMissionPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Fostering creativity and encouraging new ideas that push boundaries.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Upholding the highest standards of honesty and ethical conduct.",
    },
    {
      icon: Users,
      title: "Inclusivity",
      description: "Creating a welcoming environment for students from all backgrounds.",
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "Preparing students to thrive in an interconnected world.",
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
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Mission & <span className="text-primary">Vision</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                Guiding principles that drive our commitment to excellence in education.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20">
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To provide transformative education that empowers students with knowledge, skills, 
                    and values to become responsible global citizens and leaders who contribute 
                    meaningfully to society.
                  </p>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">01</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Academic Excellence</h3>
                      <p className="text-muted-foreground">
                        Delivering world-class education through innovative teaching methods and cutting-edge research.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">02</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Holistic Development</h3>
                      <p className="text-muted-foreground">
                        Nurturing well-rounded individuals through academics, sports, arts, and community service.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">03</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Social Responsibility</h3>
                      <p className="text-muted-foreground">
                        Instilling values of ethics, sustainability, and service to create positive societal impact.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">01</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Global Recognition</h3>
                      <p className="text-muted-foreground">
                        To be recognized as a leading institution of higher learning worldwide.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">02</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Innovation Hub</h3>
                      <p className="text-muted-foreground">
                        To be a center of innovation, research, and entrepreneurship that drives progress.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">03</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Future Leaders</h3>
                      <p className="text-muted-foreground">
                        To produce graduates who are equipped to lead and innovate in a rapidly changing world.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-accent/20 rounded-2xl p-8 border border-accent/30">
                  <Eye className="h-12 w-12 text-primary mb-4" />
                  <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To be a globally recognized institution of excellence that shapes future leaders, 
                    drives innovation, and creates lasting positive impact on society through education, 
                    research, and community engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Our Core Values</h2>
              <p className="mt-4 text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 text-center card-effect"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
              <p className="text-lg opacity-90">
                We are committed to maintaining the highest standards of academic excellence while 
                fostering an inclusive, supportive environment where every student can thrive and 
                reach their full potential. Together, we build a brighter future.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
