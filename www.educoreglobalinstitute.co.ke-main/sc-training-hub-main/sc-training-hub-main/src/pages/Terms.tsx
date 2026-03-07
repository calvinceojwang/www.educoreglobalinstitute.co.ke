import { Layout } from "@/components/layout/Layout";

const Terms = () => {
  return (
    <Layout>
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl lg:text-4xl font-bold mb-6">Terms of Service</h1>
            <div className="space-y-4 text-muted-foreground">
              <p>
                These Terms of Service govern your use of EduCore Global Institute platforms and services.
                By using this website, you agree to these terms.
              </p>
              <p>
                Users are responsible for maintaining account security, providing accurate information, and
                complying with applicable laws when using our training and webinar services.
              </p>
              <p>
                Payments are processed through approved channels. Access to paid services is subject to
                successful payment confirmation.
              </p>
              <p>
                For questions about these terms, contact us through the support channels listed on this site.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
