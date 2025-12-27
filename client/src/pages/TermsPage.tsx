import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FileText, Scale, AlertCircle } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FileText className="h-4 w-4" />
              Legal
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Terms of Service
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
                Welcome to Excellence University. These Terms of Service ("Terms") govern your access to 
                and use of our website, services, and applications. By accessing or using our services, 
                you agree to be bound by these Terms.
              </p>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 my-8">
                <div className="flex gap-3">
                  <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Important Notice</h3>
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      Please read these Terms carefully before using our services. If you do not agree 
                      with these Terms, you must not access or use our services.
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-12 mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-6">
                By creating an account, accessing our website, or using any of our services, you acknowledge 
                that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. 
                If you are using our services on behalf of an organization, you represent that you have the 
                authority to bind that organization to these Terms.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">2. Eligibility</h2>
              <p className="text-muted-foreground mb-4">
                To use our services, you must:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Be at least 18 years old or have parental/guardian consent</li>
                <li>Have the legal capacity to enter into binding contracts</li>
                <li>Not be prohibited from using our services under applicable laws</li>
                <li>Provide accurate and complete registration information</li>
                <li>Maintain the security of your account credentials</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">3. User Accounts</h2>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">3.1 Account Creation</h3>
              <p className="text-muted-foreground mb-6">
                You may need to create an account to access certain features. You are responsible for 
                maintaining the confidentiality of your account credentials and for all activities that 
                occur under your account.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">3.2 Account Security</h3>
              <p className="text-muted-foreground mb-4">
                You agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Use a strong, unique password</li>
                <li>Not share your account credentials with others</li>
                <li>Notify us immediately of any unauthorized access</li>
                <li>Log out from your account at the end of each session</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">4. Acceptable Use</h2>
              <p className="text-muted-foreground mb-4">
                You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Transmit harmful code, viruses, or malware</li>
                <li>Engage in harassment, bullying, or hate speech</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt our services</li>
                <li>Use our services for commercial purposes without authorization</li>
                <li>Impersonate others or provide false information</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">5. Academic Integrity</h2>
              <p className="text-muted-foreground mb-4">
                Students using our services agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Maintain academic honesty and integrity</li>
                <li>Not engage in plagiarism or cheating</li>
                <li>Submit original work unless collaboration is permitted</li>
                <li>Follow the university's academic code of conduct</li>
                <li>Respect intellectual property in academic work</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">6. Intellectual Property</h2>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">6.1 Our Content</h3>
              <p className="text-muted-foreground mb-6">
                All content on our website, including text, graphics, logos, images, and software, is the 
                property of Excellence University or its licensors and is protected by copyright, trademark, 
                and other intellectual property laws.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">6.2 User Content</h3>
              <p className="text-muted-foreground mb-6">
                You retain ownership of content you submit to our services. By submitting content, you grant 
                us a non-exclusive, worldwide, royalty-free license to use, reproduce, and display your content 
                for the purpose of providing our services.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">7. Payment and Fees</h2>
              <p className="text-muted-foreground mb-4">
                If you purchase services or products from us:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>You agree to pay all applicable fees and charges</li>
                <li>Prices are subject to change with notice</li>
                <li>Refunds are subject to our refund policy</li>
                <li>You are responsible for all taxes</li>
                <li>Payment information must be accurate and current</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">8. Privacy and Data Protection</h2>
              <p className="text-muted-foreground mb-6">
                Your use of our services is also governed by our Privacy Policy. We collect, use, and protect 
                your personal information as described in our Privacy Policy. By using our services, you consent 
                to our data practices.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">9. Disclaimers</h2>
              <p className="text-muted-foreground mb-4">
                Our services are provided "as is" and "as available" without warranties of any kind, either 
                express or implied, including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Warranties of merchantability or fitness for a particular purpose</li>
                <li>Warranties regarding accuracy, reliability, or availability</li>
                <li>Warranties that our services will be uninterrupted or error-free</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">10. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-6">
                To the maximum extent permitted by law, Excellence University shall not be liable for any 
                indirect, incidental, special, consequential, or punitive damages, including but not limited 
                to loss of profits, data, or other intangible losses resulting from your use of our services.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">11. Indemnification</h2>
              <p className="text-muted-foreground mb-6">
                You agree to indemnify, defend, and hold harmless Excellence University and its officers, 
                directors, employees, and agents from any claims, liabilities, damages, losses, and expenses 
                arising from your use of our services or violation of these Terms.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">12. Termination</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li>Suspend or terminate your account for violations of these Terms</li>
                <li>Modify or discontinue our services at any time</li>
                <li>Remove content that violates these Terms</li>
                <li>Take legal action for serious violations</li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">13. Governing Law</h2>
              <p className="text-muted-foreground mb-6">
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
                in which Excellence University is located, without regard to its conflict of law provisions.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">14. Dispute Resolution</h2>
              <p className="text-muted-foreground mb-6">
                Any disputes arising from these Terms or your use of our services shall be resolved through 
                binding arbitration in accordance with the rules of the American Arbitration Association, 
                except where prohibited by law.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">15. Changes to Terms</h2>
              <p className="text-muted-foreground mb-6">
                We reserve the right to modify these Terms at any time. We will notify you of material changes 
                by posting the updated Terms on our website and updating the "Last updated" date. Your continued 
                use of our services after changes constitutes acceptance of the modified Terms.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">16. Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="bg-card border rounded-xl p-6 my-6 card-effect">
                <p className="text-muted-foreground mb-2">
                  <strong>Legal Department</strong><br />
                  Excellence University<br />
                  123 University Avenue<br />
                  City, State 12345<br />
                  Email: legal@excellenceuniversity.edu<br />
                  Phone: (555) 123-4567
                </p>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 my-8">
                <div className="flex gap-3">
                  <Scale className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Agreement</h3>
                    <p className="text-sm text-muted-foreground">
                      By using Excellence University's services, you acknowledge that you have read and 
                      understood these Terms of Service and agree to be bound by them.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
