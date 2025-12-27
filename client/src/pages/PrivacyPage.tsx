import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Shield, Lock, Eye, FileText } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Legal
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: November 23, 2024
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Excellence University ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website and use our services.
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-12">
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <Lock className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Secure</h3>
                  <p className="text-sm text-muted-foreground">Your data is encrypted and protected</p>
                </div>
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <Eye className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Transparent</h3>
                  <p className="text-sm text-muted-foreground">Clear about data collection and use</p>
                </div>
                <div className="bg-card border rounded-xl p-6 text-center card-effect">
                  <FileText className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Compliant</h3>
                  <p className="text-sm text-muted-foreground">Adheres to privacy regulations</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-12 mb-4">1. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">1.1 Personal Information</h3>
              <p className="text-muted-foreground mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Name, email address, phone number, and mailing address</li>
                <li>Student ID number and academic records</li>
                <li>Login credentials and account information</li>
                <li>Payment and billing information</li>
                <li>Educational background and transcripts</li>
                <li>Emergency contact information</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">1.2 Automatically Collected Information</h3>
              <p className="text-muted-foreground mb-4">
                When you access our website, we automatically collect:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>IP address and device information</li>
                <li>Browser type and operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website addresses</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Process admissions applications and enrollment</li>
                <li>Provide educational services and support</li>
                <li>Communicate about courses, programs, and university events</li>
                <li>Process payments and maintain financial records</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Protect against fraud and unauthorized access</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">3. Information Sharing and Disclosure</h2>
              <p className="text-muted-foreground mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li><strong>Service Providers:</strong> Third-party vendors who perform services on our behalf</li>
                <li><strong>Educational Partners:</strong> Other institutions for academic collaborations</li>
                <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
                <li><strong>Accreditation Bodies:</strong> For compliance and accreditation purposes</li>
              </ul>
              <p className="text-muted-foreground mb-6">
                We do not sell your personal information to third parties.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">4. Data Security</h2>
              <p className="text-muted-foreground mb-6">
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. These 
                measures include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and audits</li>
                <li>Access controls and authentication procedures</li>
                <li>Employee training on data protection</li>
                <li>Incident response and breach notification procedures</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">5. Your Rights and Choices</h2>
              <p className="text-muted-foreground mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Access and review your personal information</li>
                <li>Request corrections to inaccurate information</li>
                <li>Request deletion of your information (subject to legal requirements)</li>
                <li>Opt-out of marketing communications</li>
                <li>Disable cookies through your browser settings</li>
                <li>File a complaint with relevant data protection authorities</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">6. Cookies and Tracking Technologies</h2>
              <p className="text-muted-foreground mb-6">
                We use cookies and similar technologies to enhance your experience, analyze usage patterns, 
                and deliver personalized content. You can control cookie preferences through your browser 
                settings, though some features may not function properly if cookies are disabled.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">7. Children's Privacy</h2>
              <p className="text-muted-foreground mb-6">
                Our services are not directed to children under 13. We do not knowingly collect personal 
                information from children under 13. If you believe we have collected information from a 
                child under 13, please contact us immediately.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">8. International Data Transfers</h2>
              <p className="text-muted-foreground mb-6">
                Your information may be transferred to and processed in countries other than your country 
                of residence. We ensure appropriate safeguards are in place to protect your information 
                in accordance with this Privacy Policy.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">9. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground mb-6">
                We may update this Privacy Policy from time to time. We will notify you of any material 
                changes by posting the new Privacy Policy on this page and updating the "Last updated" 
                date. Your continued use of our services after changes constitutes acceptance of the 
                updated policy.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">10. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="bg-card border rounded-xl p-6 my-6 card-effect">
                <p className="text-muted-foreground mb-2">
                  <strong>Privacy Office</strong><br />
                  Excellence University<br />
                  123 University Avenue<br />
                  City, State 12345<br />
                  Email: privacy@excellenceuniversity.edu<br />
                  Phone: (555) 123-4567
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
