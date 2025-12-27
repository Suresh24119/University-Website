import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  BookOpen, 
  FileText, 
  Database, 
  GraduationCap, 
  Video, 
  Archive,
  Search,
  Download,
  Eye,
  Filter,
  Star
} from "lucide-react";
import { Link } from "wouter";

export default function DigitalResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Handle download - tracks download count and initiates download
  const handleDownload = async (resourceId: number, title: string) => {
    try {
      // Track download count
      const response = await fetch(`/api/digital-resources/${resourceId}/download`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`Download count updated: ${data.downloads}`);
        
        // Simulate download (in production, would download actual file)
        alert(`✅ Downloading: ${title}\n\nDownload started! Check your downloads folder.\n\nNote: In production, this would download the actual file from the server.`);
        
        // In production with actual file URLs:
        // const resource = await fetch(`/api/digital-resources/${resourceId}`).then(r => r.json());
        // if (resource.fileUrl) {
        //   window.open(resource.fileUrl, '_blank');
        // }
      } else {
        throw new Error('Failed to track download');
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('⚠️ Download tracking failed. The resource may still be available.\n\nPlease contact the library if this issue persists.');
    }
  };

  // Handle view - tracks view count and opens preview
  const handleView = async (resourceId: number) => {
    try {
      // Track view count
      const response = await fetch(`/api/digital-resources/${resourceId}/view`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`View count updated: ${data.views}`);
        
        // Open preview (in production, would open actual preview/reader)
        alert('👁️ Opening resource preview...\n\nNote: In production, this would open a document viewer or video player.');
        
        // In production:
        // window.open(`/library/digital-resources/${resourceId}/preview`, '_blank');
      } else {
        throw new Error('Failed to track view');
      }
    } catch (error) {
      console.error('View error:', error);
      alert('⚠️ Failed to open resource preview.\n\nPlease try again or contact the library.');
    }
  };

  const categories = [
    { id: "all", name: "All Resources", icon: BookOpen, count: 32 },
    { id: "ebook", name: "E-Books", icon: BookOpen, count: 14 },
    { id: "ejournal", name: "E-Journals", icon: FileText, count: 4 },
    { id: "database", name: "Research Databases", icon: Database, count: 3 },
    { id: "course", name: "Online Courses", icon: GraduationCap, count: 4 },
    { id: "video", name: "Video Lectures", icon: Video, count: 8 },
    { id: "archive", name: "Digital Archives", icon: Archive, count: 3 },
  ];

  // Sample resources - in production, this would come from API
  const resources = [
    // E-BOOKS
    {
      id: 1,
      title: "Introduction to Computer Science",
      description: "Comprehensive guide to programming fundamentals and algorithms",
      category: "ebook",
      author: "Dr. Sarah Johnson",
      publisher: "Tech Press",
      publicationYear: 2023,
      fileSize: "15.2 MB",
      format: "PDF",
      downloads: 1250,
      views: 3420,
      featured: true,
      tags: ["Computer Science", "Programming", "Algorithms"]
    },
    {
      id: 7,
      title: "Data Structures and Algorithms",
      description: "Complete guide to efficient data structures and algorithm design",
      category: "ebook",
      author: "Prof. Robert Martinez",
      publisher: "Academic Press",
      publicationYear: 2023,
      fileSize: "18.5 MB",
      format: "PDF",
      downloads: 2340,
      views: 5670,
      featured: true,
      tags: ["Algorithms", "Data Structures", "Programming"]
    },
    {
      id: 8,
      title: "Artificial Intelligence: A Modern Approach",
      description: "Comprehensive textbook on AI theory and applications",
      category: "ebook",
      author: "Dr. James Wilson",
      publisher: "MIT Press",
      publicationYear: 2024,
      fileSize: "22.8 MB",
      format: "PDF",
      downloads: 3120,
      views: 7890,
      featured: false,
      tags: ["AI", "Machine Learning", "Neural Networks"]
    },
    {
      id: 9,
      title: "Organic Chemistry Fundamentals",
      description: "Essential concepts in organic chemistry with practical examples",
      category: "ebook",
      author: "Dr. Lisa Anderson",
      publisher: "Science Publishers",
      publicationYear: 2023,
      fileSize: "25.3 MB",
      format: "PDF",
      downloads: 1890,
      views: 4230,
      featured: false,
      tags: ["Chemistry", "Organic Chemistry", "Science"]
    },
    {
      id: 10,
      title: "Modern Physics",
      description: "Exploring quantum mechanics, relativity, and particle physics",
      category: "ebook",
      author: "Prof. David Chen",
      publisher: "Physics Today",
      publicationYear: 2024,
      fileSize: "19.7 MB",
      format: "PDF",
      downloads: 1560,
      views: 3890,
      featured: false,
      tags: ["Physics", "Quantum Mechanics", "Relativity"]
    },
    {
      id: 11,
      title: "Calculus: Early Transcendentals",
      description: "Comprehensive calculus textbook with applications",
      category: "ebook",
      author: "Dr. Maria Garcia",
      publisher: "Math World",
      publicationYear: 2023,
      fileSize: "28.4 MB",
      format: "PDF",
      downloads: 2780,
      views: 6120,
      featured: false,
      tags: ["Mathematics", "Calculus", "Analysis"]
    },
    {
      id: 12,
      title: "Business Management Essentials",
      description: "Core principles of business management and leadership",
      category: "ebook",
      author: "Prof. John Smith",
      publisher: "Business Press",
      publicationYear: 2024,
      fileSize: "14.2 MB",
      format: "PDF",
      downloads: 1920,
      views: 4560,
      featured: false,
      tags: ["Business", "Management", "Leadership"]
    },
    {
      id: 13,
      title: "Digital Marketing Strategies",
      description: "Modern approaches to digital marketing and social media",
      category: "ebook",
      author: "Sarah Williams",
      publisher: "Marketing Today",
      publicationYear: 2024,
      fileSize: "12.8 MB",
      format: "PDF",
      downloads: 2450,
      views: 5890,
      featured: false,
      tags: ["Marketing", "Digital", "Social Media"]
    },
    {
      id: 14,
      title: "Constitutional Law",
      description: "Comprehensive guide to constitutional principles and cases",
      category: "ebook",
      author: "Judge Michael Brown",
      publisher: "Legal Press",
      publicationYear: 2023,
      fileSize: "21.5 MB",
      format: "PDF",
      downloads: 1340,
      views: 3210,
      featured: false,
      tags: ["Law", "Constitution", "Legal Studies"]
    },
    {
      id: 15,
      title: "Human Anatomy and Physiology",
      description: "Detailed study of human body systems and functions",
      category: "ebook",
      author: "Dr. Emily Roberts",
      publisher: "Medical Publishers",
      publicationYear: 2024,
      fileSize: "35.6 MB",
      format: "PDF",
      downloads: 2890,
      views: 6780,
      featured: false,
      tags: ["Medicine", "Anatomy", "Biology"]
    },

    // E-JOURNALS
    {
      id: 2,
      title: "Advanced Mathematics Journal",
      description: "Peer-reviewed journal covering latest research in mathematics",
      category: "ejournal",
      author: "Mathematics Society",
      publisher: "Academic Publishers",
      publicationYear: 2024,
      fileSize: "8.5 MB",
      format: "PDF",
      downloads: 890,
      views: 2100,
      featured: true,
      tags: ["Mathematics", "Research", "Academic"]
    },
    {
      id: 16,
      title: "Journal of Computer Science",
      description: "Latest research in computer science and software engineering",
      category: "ejournal",
      publisher: "CS Publishers",
      publicationYear: 2024,
      fileSize: "12.3 MB",
      format: "PDF",
      downloads: 1450,
      views: 3890,
      featured: false,
      tags: ["Computer Science", "Research", "Software"]
    },
    {
      id: 17,
      title: "International Journal of Engineering",
      description: "Cutting-edge engineering research and innovations",
      category: "ejournal",
      publisher: "Engineering Society",
      publicationYear: 2024,
      fileSize: "15.7 MB",
      format: "PDF",
      downloads: 1230,
      views: 3120,
      featured: false,
      tags: ["Engineering", "Innovation", "Research"]
    },
    {
      id: 18,
      title: "Medical Research Quarterly",
      description: "Peer-reviewed medical research and clinical studies",
      category: "ejournal",
      publisher: "Medical Association",
      publicationYear: 2024,
      fileSize: "18.9 MB",
      format: "PDF",
      downloads: 1670,
      views: 4230,
      featured: false,
      tags: ["Medicine", "Research", "Clinical"]
    },

    // RESEARCH DATABASES
    {
      id: 3,
      title: "IEEE Xplore Digital Library",
      description: "Access to millions of technical documents in engineering and technology",
      category: "database",
      publisher: "IEEE",
      downloads: 5200,
      views: 12000,
      featured: true,
      tags: ["Engineering", "Technology", "Research"]
    },
    {
      id: 19,
      title: "JSTOR Academic Database",
      description: "Comprehensive database of academic journals and books",
      category: "database",
      publisher: "JSTOR",
      downloads: 4890,
      views: 11200,
      featured: false,
      tags: ["Academic", "Research", "Journals"]
    },
    {
      id: 20,
      title: "PubMed Medical Database",
      description: "Biomedical literature and research database",
      category: "database",
      publisher: "NIH",
      downloads: 3450,
      views: 8900,
      featured: false,
      tags: ["Medicine", "Biomedical", "Research"]
    },

    // ONLINE COURSES
    {
      id: 4,
      title: "Machine Learning Fundamentals",
      description: "Complete course on ML algorithms and practical applications",
      category: "course",
      author: "Prof. Michael Chen",
      fileSize: "Video Series",
      format: "MP4",
      downloads: 2100,
      views: 8500,
      featured: false,
      tags: ["AI", "Machine Learning", "Data Science"]
    },
    {
      id: 21,
      title: "Web Development Bootcamp",
      description: "Full-stack web development from basics to advanced",
      category: "course",
      author: "Sarah Developer",
      fileSize: "45 GB",
      format: "MP4",
      downloads: 3450,
      views: 12300,
      featured: true,
      tags: ["Web Development", "Programming", "Full Stack"]
    },
    {
      id: 22,
      title: "Data Science with Python",
      description: "Complete data science course using Python and libraries",
      category: "course",
      author: "Dr. Alex Kumar",
      fileSize: "38 GB",
      format: "MP4",
      downloads: 2890,
      views: 9870,
      featured: false,
      tags: ["Data Science", "Python", "Analytics"]
    },
    {
      id: 23,
      title: "Digital Marketing Masterclass",
      description: "Comprehensive digital marketing strategies and tools",
      category: "course",
      author: "Marketing Expert",
      fileSize: "22 GB",
      format: "MP4",
      downloads: 1980,
      views: 6540,
      featured: false,
      tags: ["Marketing", "Digital", "Business"]
    },

    // VIDEO LECTURES
    {
      id: 5,
      title: "Quantum Physics Lectures",
      description: "Comprehensive video series on quantum mechanics and applications",
      category: "video",
      author: "Dr. Emily Watson",
      fileSize: "25 GB",
      format: "MP4",
      downloads: 1650,
      views: 5200,
      featured: false,
      tags: ["Physics", "Quantum Mechanics", "Science"]
    },
    {
      id: 24,
      title: "Organic Chemistry Video Series",
      description: "Complete organic chemistry lectures with experiments",
      category: "video",
      author: "Prof. James Wilson",
      fileSize: "32 GB",
      format: "MP4",
      downloads: 1890,
      views: 6120,
      featured: true,
      tags: ["Chemistry", "Organic", "Laboratory"]
    },
    {
      id: 25,
      title: "Calculus Video Tutorials",
      description: "Step-by-step calculus problem solving and theory",
      category: "video",
      author: "Dr. Maria Garcia",
      fileSize: "18 GB",
      format: "MP4",
      downloads: 2340,
      views: 7890,
      featured: false,
      tags: ["Mathematics", "Calculus", "Tutorial"]
    },
    {
      id: 26,
      title: "Business Management Lectures",
      description: "MBA-level business management and strategy lectures",
      category: "video",
      author: "Prof. John Smith",
      fileSize: "28 GB",
      format: "MP4",
      downloads: 1560,
      views: 4890,
      featured: false,
      tags: ["Business", "Management", "MBA"]
    },
    {
      id: 27,
      title: "Constitutional Law Video Course",
      description: "Complete video course on constitutional law principles",
      category: "video",
      author: "Judge Michael Brown",
      fileSize: "22 GB",
      format: "MP4",
      downloads: 1120,
      views: 3450,
      featured: false,
      tags: ["Law", "Constitution", "Legal"]
    },
    {
      id: 28,
      title: "Medical Anatomy Lectures",
      description: "Detailed video lectures on human anatomy systems",
      category: "video",
      author: "Dr. Emily Roberts",
      fileSize: "42 GB",
      format: "MP4",
      downloads: 2670,
      views: 8120,
      featured: false,
      tags: ["Medicine", "Anatomy", "Medical"]
    },
    {
      id: 29,
      title: "Programming in Java",
      description: "Complete Java programming video tutorial series",
      category: "video",
      author: "Tech Instructor",
      fileSize: "35 GB",
      format: "MP4",
      downloads: 3120,
      views: 10200,
      featured: false,
      tags: ["Programming", "Java", "Software"]
    },
    {
      id: 30,
      title: "Artificial Intelligence Lectures",
      description: "Advanced AI concepts and neural network implementations",
      category: "video",
      author: "Dr. Sarah Johnson",
      fileSize: "38 GB",
      format: "MP4",
      downloads: 2890,
      views: 9340,
      featured: false,
      tags: ["AI", "Neural Networks", "Deep Learning"]
    },

    // DIGITAL ARCHIVES
    {
      id: 6,
      title: "Historical Manuscripts Collection",
      description: "Digitized collection of rare historical documents and manuscripts",
      category: "archive",
      publisher: "University Archives",
      publicationYear: 2024,
      downloads: 450,
      views: 1200,
      featured: false,
      tags: ["History", "Archives", "Research"]
    },
    {
      id: 31,
      title: "Ancient Literature Archive",
      description: "Collection of ancient texts and literary works",
      category: "archive",
      publisher: "Literary Society",
      publicationYear: 2024,
      downloads: 380,
      views: 980,
      featured: false,
      tags: ["Literature", "Ancient", "History"]
    },
    {
      id: 32,
      title: "Scientific Discovery Archives",
      description: "Historical scientific papers and breakthrough discoveries",
      category: "archive",
      publisher: "Science Museum",
      publicationYear: 2024,
      downloads: 520,
      views: 1450,
      featured: false,
      tags: ["Science", "History", "Discovery"]
    },
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      ebook: BookOpen,
      ejournal: FileText,
      database: Database,
      course: GraduationCap,
      video: Video,
      archive: Archive,
    };
    return icons[category] || BookOpen;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-4">
                Digital <span className="text-primary">Resources</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Access our comprehensive collection of e-books, journals, databases, courses, and more
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search resources by title, author, or tags..."
                    className="pl-12 pr-4 py-6 text-lg rounded-xl"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 bg-background border-b">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto pb-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all whitespace-nowrap ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card hover:bg-accent"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{category.name}</span>
                    <span className="text-sm opacity-75">({category.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Resources */}
        {selectedCategory === "all" && (
          <section className="py-12 bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                <h2 className="text-2xl font-bold">Featured Resources</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {resources.filter(r => r.featured).map((resource) => {
                  const Icon = getCategoryIcon(resource.category);
                  return (
                    <div
                      key={resource.id}
                      className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all card-3d glow-effect card-effect"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{resource.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {resource.description}
                          </p>
                        </div>
                      </div>
                      {resource.author && (
                        <p className="text-sm text-muted-foreground mb-2">
                          By {resource.author}
                        </p>
                      )}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          {resource.downloads}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {resource.views}
                        </span>
                      </div>
                      <Button 
                        className="w-full rounded-xl"
                        onClick={() => handleDownload(resource.id, resource.title)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* All Resources */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {selectedCategory === "all" ? "All Resources" : categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <div className="text-sm text-muted-foreground">
                {filteredResources.length} resources found
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => {
                const Icon = getCategoryIcon(resource.category);
                return (
                  <div
                    key={resource.id}
                    className="bg-card border rounded-xl p-6 hover:shadow-lg transition-all card-3d glow-effect card-effect"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-primary font-medium mb-1 uppercase">
                          {categories.find(c => c.id === resource.category)?.name}
                        </div>
                        <h3 className="font-semibold mb-1">{resource.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {resource.description}
                    </p>

                    {resource.author && (
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>Author:</strong> {resource.author}
                      </p>
                    )}
                    
                    {resource.publisher && (
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>Publisher:</strong> {resource.publisher}
                      </p>
                    )}

                    {resource.fileSize && (
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>Size:</strong> {resource.fileSize} {resource.format && `• ${resource.format}`}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {resource.downloads}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {resource.views}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 rounded-xl button-3d glow-subtle"
                        onClick={() => handleDownload(resource.id, resource.title)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button 
                        variant="outline" 
                        className="rounded-xl"
                        onClick={() => handleView(resource.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Need Help Finding Resources?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Our librarians are here to assist you with research and finding the right materials.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-xl">
                    Contact Library
                  </Button>
                </Link>
                <Link href="/library">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-xl bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    Visit Library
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
