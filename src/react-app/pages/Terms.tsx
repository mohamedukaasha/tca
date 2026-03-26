import Layout from "@/react-app/components/Layout";

export default function TermsPage() {
  return (
    <Layout>
      <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing and using this website, you agree to be bound by these Terms of Service. 
            If you do not agree with any part of these terms, you must not use our services or website.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">2. Services Provided</h2>
          <p className="text-muted-foreground leading-relaxed">
            Track Carr Automotive provides specialized automotive services, including but not limited 
            to diagnostics, repair, maintenance, and performance upgrades. We reserve the right 
            to modify or discontinue any service at any time without notice.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">3. User Responsibilities</h2>
          <p className="text-muted-foreground leading-relaxed">
            Users are responsible for providing accurate and complete information regarding their 
            vehicles and contact details. You agree to use the site and services for lawful 
            purposes only and in accordance with all applicable local, state, and national laws.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">4. Appointments and Cancellations</h2>
          <p className="text-muted-foreground leading-relaxed">
            We require at least 24 hours notice for any appointment cancellations or rescheduling. 
            Failure to provide notice may result in a cancellation fee. We reserve the right to 
            reschedule appointments due to unforeseen circumstances.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">5. Pricing and Payment</h2>
          <p className="text-muted-foreground leading-relaxed">
            All prices are subject to change. Estimates provided are based on initial diagnostics 
            and may vary based on final repairs needed. Payment is due in full upon completion 
            of services unless otherwise agreed upon in writing.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">6. Warranty and Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our services are backed by a limited warranty on parts and labor. We are not liable for 
            damages arising from misuse, neglect, or modifications made to the vehicle by third parties. 
            Liability is limited to the cost of the services provided.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">7. Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            All content on this website, including logos, text, and images, is the property of 
            Track Carr Automotive and protected by copyright laws. You may not reproduce or 
            redistribute any content without express written permission.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-display text-foreground mb-4">8. Governing Law</h2>
          <p className="text-muted-foreground leading-relaxed">
            These terms are governed by and construed in accordance with the laws of the State 
            of Illinois, without regard to its conflict of law principles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-display text-foreground mb-4">9. Contact Information</h2>
          <p className="text-muted-foreground leading-relaxed">
            For questions regarding these Terms, please contact us at:<br />
            <strong>Email:</strong> legal@trackcarrautomotive.com<br />
            <strong>Phone:</strong> (555) 123-4567
          </p>
        </section>
      </div>
    </Layout>
  );
}
