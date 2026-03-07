import { Layout } from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <Layout>
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl lg:text-4xl font-bold mb-6">Privacy Policy</h1>
            <div className="space-y-4 text-muted-foreground">
              <p>
                EduCore Global Institute collects and processes personal information required to provide
                training, webinar, and support services.
              </p>
              <p>
                We use collected data for account management, service delivery, payment processing, and
                communication related to your enrollments and transactions.
              </p>
              <p>
                Access to personal data is limited to authorized systems and personnel. We do not sell your
                personal information.
              </p>
              <p>
                You can contact us to request corrections or further information about how your data is used.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
