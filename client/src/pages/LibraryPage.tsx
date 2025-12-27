import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Book, Clock, Wifi, Coffee, Users, BookOpen, Search, Download } from "lucide-react";
import { Link } from "wouter";

export default function LibraryPage() {
  const facilities = [
    {
      icon: Book,
      title: "Vast Collection",
      description: "Over 100,000 books, journals, and digital resources",
    },
    {
      icon: Wifi,
      title: "Digital Access",
      description: "24/7 online access to e-books and research databases",
    },
    {
      icon: Users,
      title: "Study Spaces",
      description: "Individual and group study rooms with modern amenities",
    },
    {
      icon: Coffee,
      title: "Reading Lounge",
      description: "Comfortable seating areas with refreshment facilities",
    },
  ];

  const services = [
    "Book Lending & Reservation",
    "Research Assistance",
    "Inter-Library Loan",
    "Digital Resource Access",
    "Reference Services",
    "Thesis & Dissertation Support",
    "Workshops & Training",
    "Printing & Scanning",
  ];

  const timings = [
    { day: "Monday - Friday", time: "8:00 AM - 10:00 PM" },
    { day: "Saturday", time: "9:00 AM - 8:00 PM" },
    { day: "Sunday", time: "10:00 AM - 6:00 PM" },
    { day: "Holidays", time: "Closed" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <BookOpen className="h-16 w-16 text-primary mx-auto mb-6" />
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                University <span className="text-primary">Library</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                Your gateway to knowledge - A modern learning hub with extensive resources and state-of-the-art facilities.
              </p>
              <div className="mt-8 flex gap-4 justify-center">
                <Button size="lg" className="rounded-lg">
                  <Search className="mr-2 h-5 w-5" />
                  Search Catalog
                </Button>
                <Link href="/library/digital-resources">
                  <Button size="lg" variant="outline" className="rounded-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Digital Resources
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">100K+</div>
                <div className="text-sm text-muted-foreground mt-2">Books & Journals</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground mt-2">E-Resources</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground mt-2">Seating Capacity</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground mt-2">Digital Access</div>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Library Facilities</h2>
              <p className="mt-4 text-muted-foreground">
                Modern amenities designed for your learning success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {facilities.map((facility) => (
                <div
                  key={facility.title}
                  className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 card-effect"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <facility.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{facility.title}</h3>
                  <p className="text-muted-foreground text-sm">{facility.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Library Services</h2>
                <p className="text-muted-foreground mb-8">
                  We offer a comprehensive range of services to support your academic journey and research needs.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {services.map((service) => (
                    <div key={service} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border rounded-xl p-8 card-effect">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Clock className="h-6 w-6 text-primary" />
                  Opening Hours
                </h3>
                <div className="space-y-4">
                  {timings.map((timing) => (
                    <div key={timing.day} className="flex justify-between items-center py-3 border-b last:border-0">
                      <span className="font-medium">{timing.day}</span>
                      <span className="text-muted-foreground">{timing.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> Extended hours during examination periods. Check our website for updates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collections Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Our Collections</h2>
              <p className="mt-4 text-muted-foreground">
                Diverse resources across all disciplines
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 card-effect">
                <h3 className="text-xl font-semibold mb-4">Print Collection</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Textbooks & Reference Books</li>
                  <li>• Academic Journals</li>
                  <li>• Magazines & Newspapers</li>
                  <li>• Theses & Dissertations</li>
                  <li>• Rare Books Collection</li>
                </ul>
              </div>

              <Link href="/library/digital-resources">
                <div className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 cursor-pointer hover:border-primary card-effect">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">Digital Resources</h3>
                    <Download className="h-5 w-5 text-primary" />
                  </div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• E-Books & E-Journals</li>
                    <li>• Research Databases</li>
                    <li>• Online Courses</li>
                    <li>• Video Lectures</li>
                    <li>• Digital Archives</li>
                  </ul>
                  <div className="mt-4 pt-4 border-t">
                    <span className="text-sm text-primary font-medium">Browse 32+ Resources →</span>
                  </div>
                </div>
              </Link>

              <div className="bg-card border rounded-xl p-6 hover-elevate transition-all duration-300 card-effect">
                <h3 className="text-xl font-semibold mb-4">Special Collections</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Historical Documents</li>
                  <li>• University Archives</li>
                  <li>• Faculty Publications</li>
                  <li>• Alumni Works</li>
                  <li>• Regional Literature</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Need Help?</h2>
              <p className="text-lg opacity-90 mb-8">
                Our librarians are here to assist you with research, finding resources, and more.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" variant="secondary" className="rounded-lg">
                  Contact Librarian
                </Button>
                <Button size="lg" variant="outline" className="rounded-lg bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Schedule Tour
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
