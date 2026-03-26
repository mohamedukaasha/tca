import Layout from "@/react-app/components/Layout";

export default function PrivacyPage() {
  return (
    <Layout>
      <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display mb-8">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">1. Introduction</h2>
          <p className="text-muted-foreground leading-relaxed">
            Welcome to Track Carr Automotive. Your privacy is important to us. This Privacy Policy 
            explains how we collect, use, and safeguard your personal information when you use our website 
            and our automotive services.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">2. Information We Collect</h2>
          <div className="space-y-4">
            <h3 className="text-xl font-display text-foreground">Personal Information</h3>
            <p className="text-muted-foreground leading-relaxed">
              We may collect personal information that you provide to us directly, such as your name, 
              email address, phone number, vehicle identification number (VIN), and service history.
            </p>
            <h3 className="text-xl font-display text-foreground">Usage Data</h3>
            <p className="text-muted-foreground leading-relaxed">
              We automatically collect information about how you interact with our website, including 
              IP addresses, browser types, and pages visited, to improve our services and user experience.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>To provide and maintain our automotive services.</li>
            <li>To schedule and manage service appointments.</li>
            <li>To communicate with you regarding your vehicle's service status.</li>
            <li>To send you administrative information and marketing communications (with your consent).</li>
            <li>To detect and prevent fraudulent or illegal activities.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">4. Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We implement industry-standard security measures to protect your personal data. However, 
            no method of transmission over the internet or electronic storage is 100% secure, and 
            we cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">5. Sharing Your Information</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell your personal information. We may share your data with trusted third-party 
            service providers who assist us in operating our business, under strict confidentiality 
            agreements.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">6. Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            You have the right to access, update, or delete your personal information. If you wish to 
            exercise any of these rights, please contact us at the details provided below.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-display text-foreground mb-4">7. Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions about this Privacy Policy, please contact us at:<br />
            <strong>Email:</strong> privacy@trackcarrautomotive.com<br />
            <strong>Phone:</strong> (555) 123-4567<br />
            <strong>Address:</strong> 1234 Auto Drive, Springfield, IL 62701
          </p>
        </section>
      </div>
    </Layout>
  );
}
