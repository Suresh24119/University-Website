import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, BookOpen, Building2, Users } from "lucide-react";
import { Link } from "wouter";

export default function NewsLibraryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link href="/news">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to News
              </Button>
            </Link>
            
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              Campus News
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Excellence University Unveils State-of-the-Art Digital Library
            </h1>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>November 15, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>University Communications</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-8 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
              <BookOpen className="h-24 w-24 text-primary" />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <article className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Excellence University proudly announces the grand opening of its revolutionary digital library, 
                a cutting-edge facility that redefines the future of academic research and learning.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">A New Era of Learning</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The new digital library spans 50,000 square feet across three floors, featuring advanced 
                technology and innovative spaces designed to support modern learning methodologies. With an 
                investment of $25 million, this facility represents our commitment to providing world-class 
                resources to our students and faculty.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-card border rounded-xl p-6 card-effect">
                  <Building2 className="h-8 w-8 text-primary mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Digital Resources</h3>
                  <p className="text-sm text-muted-foreground">
                    Access to over 2 million digital books, journals, and research papers from leading publishers worldwide.
                  </p>
                </div>
                <div className="bg-card border rounded-xl p-6 card-effect">
                  <Users className="h-8 w-8 text-primary mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Collaborative Spaces</h3>
                  <p className="text-sm text-muted-foreground">
                    50 group study rooms equipped with smart boards and video conferencing facilities.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Advanced Technology</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The library features AI-powered search systems, virtual reality learning pods, and a 
                24/7 digital access portal. Students can access resources from anywhere in the world, 
                making research more accessible than ever before.
              </p>

              <blockquote className="border-l-4 border-primary pl-6 italic text-lg my-8">
                "This digital library represents our vision for the future of education. We're not just 
                building a repository of knowledge, but creating an ecosystem that fosters innovation, 
                collaboration, and discovery."
                <footer className="text-sm text-muted-foreground mt-2">
                  — Dr. Sarah Johnson, University President
                </footer>
              </blockquote>

              <h2 className="text-2xl font-bold mt-8 mb-4">Community Impact</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The library will serve not only our 15,000 students but also the broader academic community. 
                We've partnered with local schools and community organizations to provide access to educational 
                resources, supporting lifelong learning in our region.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Grand Opening Celebration</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The official opening ceremony will take place on December 1st, featuring keynote speeches 
                from education leaders, technology demonstrations, and guided tours. All students, faculty, 
                and community members are invited to attend.
              </p>
            </article>

            {/* CTA Section */}
            <div className="mt-12 p-8 bg-primary/5 rounded-2xl border">
              <h3 className="text-2xl font-bold mb-4">Visit Our New Library</h3>
              <p className="text-muted-foreground mb-6">
                Experience the future of learning. Schedule a tour or explore our digital resources today.
              </p>
              <div className="flex gap-4">
                <Link href="/library">
                  <Button size="lg" className="rounded-xl">
                    Explore Library
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-xl">
                    Schedule Tour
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
              <Link href="/news/research-grant">
                <div className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer card-effect">
                  <div className="text-sm text-primary mb-2">Research</div>
                  <h3 className="text-lg font-semibold mb-2">$10M Research Grant Awarded</h3>
                  <p className="text-sm text-muted-foreground">
                    Excellence University receives major funding for climate research initiative.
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
