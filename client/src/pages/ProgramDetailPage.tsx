import { useParams, Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Clock, 
  GraduationCap, 
  BookOpen, 
  Users, 
  Award,
  CheckCircle2,
  Calendar,
  DollarSign,
  Globe,
  Briefcase
} from "lucide-react";

// Program data structure
const programsData: Record<string, any> = {
  "ai-machine-learning": {
    title: "Artificial Intelligence & Machine Learning",
    department: "Computer Science",
    description: "Master the cutting-edge technologies of AI and ML with our comprehensive program designed for the future of technology.",
    fullDescription: "Our AI & Machine Learning program provides in-depth knowledge of neural networks, deep learning, natural language processing, computer vision, and reinforcement learning. Students will work on real-world projects and research alongside industry experts.",
    duration: "4 Years",
    degree: "Bachelor of Technology (B.Tech)",
    credits: 120,
    tuitionPerYear: "$15,000",
    color: "blue",
    icon: "🤖",
    curriculum: [
      {
        year: "Year 1",
        courses: [
          "Introduction to Programming",
          "Mathematics for AI",
          "Data Structures & Algorithms",
          "Introduction to Machine Learning",
          "Linear Algebra",
          "Probability & Statistics"
        ]
      },
      {
        year: "Year 2",
        courses: [
          "Deep Learning Fundamentals",
          "Neural Networks",
          "Computer Vision",
          "Natural Language Processing",
          "Advanced Algorithms",
          "Database Systems"
        ]
      },
      {
        year: "Year 3",
        courses: [
          "Reinforcement Learning",
          "Advanced Deep Learning",
          "AI Ethics & Safety",
          "Big Data Analytics",
          "Cloud Computing",
          "Research Methods"
        ]
      },
      {
        year: "Year 4",
        courses: [
          "Capstone Project",
          "Advanced NLP",
          "AI in Industry",
          "Thesis/Research",
          "Elective Courses",
          "Internship"
        ]
      }
    ],
    careerPaths: [
      "Machine Learning Engineer",
      "AI Research Scientist",
      "Data Scientist",
      "Deep Learning Engineer",
      "Computer Vision Engineer",
      "NLP Engineer"
    ],
    admissionRequirements: [
      "High school diploma or equivalent",
      "Strong mathematics background",
      "Programming experience (preferred)",
      "Minimum GPA of 3.0",
      "SAT/ACT scores",
      "Letter of recommendation"
    ],
    facilities: [
      "AI Research Lab with GPU clusters",
      "Machine Learning workstations",
      "Cloud computing resources",
      "Industry partnerships",
      "Research collaboration opportunities"
    ]
  },
  "software-engineering": {
    title: "Software Engineering",
    department: "Computer Science",
    description: "Learn full-stack development, DevOps, and software architecture to build scalable applications.",
    fullDescription: "Our Software Engineering program covers the complete software development lifecycle, from requirements gathering to deployment and maintenance. Students learn modern frameworks, cloud technologies, and best practices in software design.",
    duration: "4 Years",
    degree: "Bachelor of Technology (B.Tech)",
    credits: 120,
    tuitionPerYear: "$14,000",
    color: "cyan",
    icon: "💻",
    curriculum: [
      {
        year: "Year 1",
        courses: [
          "Programming Fundamentals",
          "Web Development Basics",
          "Database Design",
          "Software Engineering Principles",
          "Data Structures",
          "Computer Networks"
        ]
      },
      {
        year: "Year 2",
        courses: [
          "Object-Oriented Programming",
          "Full-Stack Development",
          "Software Architecture",
          "DevOps Fundamentals",
          "Mobile App Development",
          "Version Control & Git"
        ]
      },
      {
        year: "Year 3",
        courses: [
          "Cloud Computing",
          "Microservices Architecture",
          "Software Testing",
          "Agile Methodologies",
          "Security Engineering",
          "UI/UX Design"
        ]
      },
      {
        year: "Year 4",
        courses: [
          "Capstone Project",
          "Advanced DevOps",
          "System Design",
          "Software Project Management",
          "Elective Courses",
          "Industry Internship"
        ]
      }
    ],
    careerPaths: [
      "Full-Stack Developer",
      "Software Architect",
      "DevOps Engineer",
      "Backend Developer",
      "Frontend Developer",
      "Cloud Engineer"
    ],
    admissionRequirements: [
      "High school diploma",
      "Basic programming knowledge",
      "Mathematics proficiency",
      "Minimum GPA of 2.8",
      "Entrance exam",
      "Personal statement"
    ],
    facilities: [
      "Software development labs",
      "Cloud infrastructure access",
      "Collaboration spaces",
      "Industry-standard tools",
      "Startup incubator"
    ]
  },
  "data-science": {
    title: "Data Science & Analytics",
    department: "Computer Science",
    description: "Master big data, statistical analysis, and predictive modeling to drive data-driven decisions.",
    fullDescription: "The Data Science program combines statistics, programming, and domain expertise to extract insights from data. Students learn to work with large datasets, build predictive models, and communicate findings effectively.",
    duration: "4 Years",
    degree: "Bachelor of Science (BSc)",
    credits: 120,
    tuitionPerYear: "$13,500",
    color: "purple",
    icon: "📊",
    curriculum: [
      {
        year: "Year 1",
        courses: [
          "Introduction to Data Science",
          "Statistics Fundamentals",
          "Python Programming",
          "Data Visualization",
          "Linear Algebra",
          "Calculus"
        ]
      },
      {
        year: "Year 2",
        courses: [
          "Machine Learning",
          "Big Data Technologies",
          "SQL & Databases",
          "Statistical Modeling",
          "Data Mining",
          "R Programming"
        ]
      },
      {
        year: "Year 3",
        courses: [
          "Advanced Analytics",
          "Deep Learning",
          "Time Series Analysis",
          "Business Intelligence",
          "Data Engineering",
          "A/B Testing"
        ]
      },
      {
        year: "Year 4",
        courses: [
          "Capstone Project",
          "Advanced ML",
          "Data Ethics",
          "Industry Project",
          "Elective Courses",
          "Internship"
        ]
      }
    ],
    careerPaths: [
      "Data Scientist",
      "Data Analyst",
      "Business Intelligence Analyst",
      "Data Engineer",
      "Analytics Consultant",
      "Research Analyst"
    ],
    admissionRequirements: [
      "High school diploma",
      "Strong mathematics background",
      "Basic programming skills",
      "Minimum GPA of 2.8",
      "Standardized test scores",
      "Interview"
    ],
    facilities: [
      "Data analytics lab",
      "Big data infrastructure",
      "Statistical software",
      "Visualization tools",
      "Industry datasets"
    ]
  },
  "cybersecurity": {
    title: "Cybersecurity",
    department: "Computer Science",
    description: "Protect digital assets with expertise in network security, ethical hacking, and cryptography.",
    fullDescription: "Our Cybersecurity program prepares students to defend against cyber threats, conduct security audits, and implement robust security measures. Learn from industry experts and gain hands-on experience with the latest security tools.",
    duration: "4 Years",
    degree: "Bachelor of Technology (B.Tech)",
    credits: 120,
    tuitionPerYear: "$14,500",
    color: "red",
    icon: "🔒",
    curriculum: [
      {
        year: "Year 1",
        courses: [
          "Introduction to Cybersecurity",
          "Network Fundamentals",
          "Programming Basics",
          "Operating Systems",
          "Computer Architecture",
          "Mathematics"
        ]
      },
      {
        year: "Year 2",
        courses: [
          "Network Security",
          "Cryptography",
          "Ethical Hacking",
          "Web Security",
          "Database Security",
          "Security Protocols"
        ]
      },
      {
        year: "Year 3",
        courses: [
          "Penetration Testing",
          "Malware Analysis",
          "Cloud Security",
          "Incident Response",
          "Digital Forensics",
          "Security Architecture"
        ]
      },
      {
        year: "Year 4",
        courses: [
          "Capstone Project",
          "Advanced Threats",
          "Security Management",
          "Compliance & Regulations",
          "Elective Courses",
          "Industry Certification Prep"
        ]
      }
    ],
    careerPaths: [
      "Security Analyst",
      "Penetration Tester",
      "Security Architect",
      "Incident Responder",
      "Security Consultant",
      "Forensics Analyst"
    ],
    admissionRequirements: [
      "High school diploma",
      "Interest in security",
      "Basic computer knowledge",
      "Minimum GPA of 2.8",
      "Background check",
      "Interview"
    ],
    facilities: [
      "Cybersecurity lab",
      "Penetration testing environment",
      "Security tools & software",
      "Capture the Flag arena",
      "Industry partnerships"
    ]
  }
};

export default function ProgramDetailPage() {
  const params = useParams();
  const programId = params.id || "";
  const program = programsData[programId];

  if (!program) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Program Not Found</h1>
            <p className="text-muted-foreground mb-8">The program you're looking for doesn't exist.</p>
            <Link href="/academics/departments">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Departments
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className={`relative bg-gradient-to-br from-${program.color}-500/10 via-background to-${program.color}-500/5 py-16`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/academics/departments">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Departments
              </Button>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-6xl mb-4">{program.icon}</div>
                <h1 className="text-4xl font-bold mb-4">{program.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">
                  {program.fullDescription}
                </p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-card border rounded-xl px-4 py-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-medium">{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-card border rounded-xl px-4 py-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <span className="font-medium">{program.degree}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-card border rounded-xl px-4 py-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <span className="font-medium">{program.credits} Credits</span>
                  </div>
                  <div className="flex items-center gap-2 bg-card border rounded-xl px-4 py-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <span className="font-medium">{program.tuitionPerYear}/year</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link href="/admissions/apply">
                    <Button size="lg" className="rounded-xl">
                      Apply Now
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="rounded-xl">
                      Contact Advisor
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="bg-card border rounded-3xl p-8 card-effect">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-semibold">Start Date</div>
                      <div className="text-sm text-muted-foreground">Fall 2024 (September)</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-semibold">Class Size</div>
                      <div className="text-sm text-muted-foreground">Average 30 students per class</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-semibold">Study Options</div>
                      <div className="text-sm text-muted-foreground">On-campus, Hybrid available</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-semibold">Accreditation</div>
                      <div className="text-sm text-muted-foreground">ABET Accredited</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">Curriculum</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {program.curriculum.map((year: any, index: number) => (
                <div key={year.year} className="bg-card border rounded-2xl p-6 card-effect stagger-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <h3 className="text-xl font-bold mb-4">{year.year}</h3>
                  <ul className="space-y-2">
                    {year.courses.map((course: string) => (
                      <li key={course} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Career Paths Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">Career Opportunities</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {program.careerPaths.map((career: string, index: number) => (
                <div key={career} className="bg-card border rounded-xl p-6 text-center card-effect stagger-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Briefcase className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold">{career}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admission Requirements */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Admission Requirements</h2>
                <div className="space-y-3">
                  {program.admissionRequirements.map((req: string) => (
                    <div key={req} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-6">Facilities & Resources</h2>
                <div className="space-y-3">
                  {program.facilities.map((facility: string) => (
                    <div key={facility} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`py-16 bg-gradient-to-br from-${program.color}-600 to-${program.color}-700 text-white`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join our {program.title} program and become part of the next generation of innovators.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/admissions/apply">
                <Button size="lg" variant="secondary" className="rounded-xl">
                  Apply Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-primary"
                >
                  Schedule a Visit
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
