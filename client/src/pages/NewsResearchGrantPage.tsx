import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Award, TrendingUp, Globe } from "lucide-react";
import { Link } from "wouter";

export default function NewsResearchGrantPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-500/10 via-background to-emerald-500/10 py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link href="/news">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to News
              </Button>
            </Link>
            
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              Research Excellence
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Excellence University Receives $10 Million Grant for Climate Research
            </h1>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>November 10, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Research Department</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-8 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="aspect-video bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center">
              <Award className="h-24 w-24 text-green-600" />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <article className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Excellence University has been awarded a prestigious $10 million research grant from the 
                National Science Foundation to lead groundbreaking climate change research over the next five years.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Transformative Research Initiative</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                This substantial grant will fund the establishment of the Climate Solutions Research Center, 
                a state-of-the-art facility dedicated to developing innovative solutions to combat climate change. 
                The center will bring together leading scientists, engineers, and policy experts from around the world.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Research Focus Areas</h2>
              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-card border rounded-xl p-6 card-effect">
                  <Globe className="h-8 w-8 text-green-600 mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Carbon Capture</h3>
                  <p className="text-sm text-muted-foreground">
                    Developing advanced technologies for capturing and storing atmospheric carbon dioxide.
                  </p>
                </div>
                <div className="bg-card border rounded-xl p-6 card-effect">
                  <TrendingUp className="h-8 w-8 text-green-600 mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Renewable Energy</h3>
                  <p className="text-sm text-muted-foreground">
                    Researching next-generation solar and wind energy systems for sustainable power.
                  </p>
                </div>
                <div className="bg-card border rounded-xl p-6 card-effect">
                  <Award className="h-8 w-8 text-green-600 mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Climate Modeling</h3>
                  <p className="text-sm text-muted-foreground">
                    Creating advanced AI models to predict and mitigate climate change impacts.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Global Collaboration</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The research center will collaborate with over 30 international institutions, creating a 
                global network of climate scientists. This collaborative approach ensures that our research 
                has worldwide impact and addresses climate challenges from multiple perspectives.
              </p>

              <blockquote className="border-l-4 border-green-600 pl-6 italic text-lg my-8">
                "This grant represents a tremendous opportunity to make a real difference in the fight against 
                climate change. Our team is committed to developing practical, scalable solutions that can be 
                implemented globally."
                <footer className="text-sm text-muted-foreground mt-2">
                  — Dr. Michael Chen, Principal Investigator
                </footer>
              </blockquote>

              <h2 className="text-2xl font-bold mt-8 mb-4">Student Opportunities</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The grant will fund 50 graduate research positions and 100 undergraduate research assistantships 
                over the next five years. Students will have the opportunity to work alongside world-renowned 
                scientists on cutting-edge climate research projects.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Expected Impact</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The research conducted at the Climate Solutions Research Center is expected to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Develop three new carbon capture technologies ready for commercial deployment</li>
                <li>Publish over 200 peer-reviewed research papers</li>
                <li>Train the next generation of climate scientists and engineers</li>
                <li>Influence national and international climate policy</li>
                <li>Create partnerships with industry leaders for technology transfer</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Community Engagement</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Beyond research, the center will host public lectures, workshops, and educational programs 
                to raise awareness about climate change and empower communities to take action. We believe 
                that solving the climate crisis requires engagement at all levels of society.
              </p>
            </article>

            {/* CTA Section */}
            <div className="mt-12 p-8 bg-green-500/5 rounded-2xl border border-green-500/20">
              <h3 className="text-2xl font-bold mb-4">Join Our Research Team</h3>
              <p className="text-muted-foreground mb-6">
                Interested in contributing to groundbreaking climate research? Explore opportunities to join our team.
              </p>
              <div className="flex gap-4">
                <Link href="/research">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 rounded-xl">
                    Research Programs
                  </Button>
                </Link>
                <Link href="/admissions/apply">
                  <Button size="lg" variant="outline" className="rounded-xl">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related News */}
        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-6">Related News</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/news/library">
                <div className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer card-effect">
                  <div className="text-sm text-primary mb-2">Campus News</div>
                  <h3 className="text-lg font-semibold mb-2">New Digital Library Opens</h3>
                  <p className="text-sm text-muted-foreground">
                    State-of-the-art facility provides access to millions of digital resources.
                  </p>
                </div>
              </Link>
              <Link href="/news/championship">
                <div className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer card-effect">
                  <div className="text-sm text-primary mb-2">Sports</div>
                  <h3 className="text-lg font-semibold mb-2">Basketball Team Wins Championship</h3>
                  <p className="text-sm text-muted-foreground">
                    Our team brings home the national title in thrilling final match.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
