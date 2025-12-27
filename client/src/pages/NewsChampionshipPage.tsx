import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Trophy, Target, Users } from "lucide-react";
import { Link } from "wouter";

export default function NewsChampionshipPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-yellow-500/10 via-background to-amber-500/10 py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link href="/news">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to News
              </Button>
            </Link>
            
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              Sports Victory
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Excellence University Basketball Team Wins National Championship
            </h1>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>November 5, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Sports Department</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-8 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="aspect-video bg-gradient-to-br from-yellow-500/20 to-amber-500/20 rounded-2xl flex items-center justify-center">
              <Trophy className="h-24 w-24 text-yellow-600" />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <article className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                In a thrilling championship final, the Excellence University Eagles defeated the State 
                University Titans 89-85 to claim the National Collegiate Basketball Championship title.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Historic Victory</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                This marks the first national championship in the university's basketball program history. 
                The Eagles completed an impressive 32-4 season, showcasing exceptional teamwork, skill, 
                and determination throughout the tournament.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Game Highlights</h2>
              <div className="bg-card border rounded-xl p-6 my-8 card-effect">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Final Score</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-primary">Excellence University</span>
                        <span className="text-2xl font-bold">89</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>State University</span>
                        <span className="text-2xl">85</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Top Performers</h3>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Marcus Johnson:</strong> 28 points, 8 rebounds</li>
                      <li><strong>Sarah Williams:</strong> 22 points, 6 assists</li>
                      <li><strong>David Chen:</strong> 18 points, 12 rebounds</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-8 mb-4">Championship Journey</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The Eagles' path to the championship was nothing short of remarkable. After securing the 
                conference title, they dominated the regional tournament before advancing to the Final Four. 
                Each game showcased the team's resilience and ability to perform under pressure.
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">32-4</div>
                  <div className="text-sm text-muted-foreground">Season Record</div>
                </div>
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <Target className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">6-0</div>
                  <div className="text-sm text-muted-foreground">Tournament Wins</div>
                </div>
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <Users className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">15</div>
                  <div className="text-sm text-muted-foreground">Team Members</div>
                </div>
              </div>

              <blockquote className="border-l-4 border-yellow-600 pl-6 italic text-lg my-8">
                "This championship is the result of years of hard work, dedication, and belief in each other. 
                I'm incredibly proud of every player on this team. They've made history today."
                <footer className="text-sm text-muted-foreground mt-2">
                  — Coach Robert Martinez, Head Basketball Coach
                </footer>
              </blockquote>

              <h2 className="text-2xl font-bold mt-8 mb-4">The Final Moments</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With just 30 seconds remaining and the score tied at 85-85, point guard Sarah Williams 
                drove to the basket, drawing a foul and sinking both free throws. The Eagles' defense then 
                held strong, forcing a turnover that sealed the victory. The arena erupted as the final 
                buzzer sounded, marking a historic moment for Excellence University.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Community Celebration</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The university community has rallied behind the team throughout the season. A victory parade 
                is scheduled for next Saturday, starting at the main campus and ending at the basketball arena. 
                Students, faculty, alumni, and community members are invited to celebrate this historic achievement.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Looking Ahead</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With most of the championship roster returning next season, the Eagles are poised to defend 
                their title. The athletics department has already seen a surge in recruitment interest, with 
                top high school prospects expressing desire to join the program.
              </p>
            </article>

            {/* CTA Section */}
            <div className="mt-12 p-8 bg-yellow-500/5 rounded-2xl border border-yellow-500/20">
              <h3 className="text-2xl font-bold mb-4">Support Our Athletes</h3>
              <p className="text-muted-foreground mb-6">
                Join us in celebrating our championship team and supporting Excellence University athletics.
              </p>
              <div className="flex gap-4">
                <Link href="/student-life/sports">
                  <Button size="lg" className="bg-yellow-600 hover:bg-yellow-700 rounded-xl">
                    Athletics Programs
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-xl">
                    Get Tickets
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
              <Link href="/news/research-grant">
                <div className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer card-effect">
                  <div className="text-sm text-primary mb-2">Research</div>
                  <h3 className="text-lg font-semibold mb-2">$10M Research Grant Awarded</h3>
                  <p className="text-sm text-muted-foreground">
                    Excellence University receives major funding for climate research initiative.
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
