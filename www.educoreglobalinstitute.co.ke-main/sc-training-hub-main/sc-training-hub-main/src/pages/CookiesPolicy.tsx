import { Layout } from "@/components/layout/Layout";
import { Cookie, Shield, Settings, Eye, BarChart3, Megaphone, Cog } from "lucide-react";

const CookiesPolicy = () => {
  return (
    <Layout>
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Cookie className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold">Cookies Policy</h1>
                <p className="text-muted-foreground">Last updated: February 2026</p>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This Cookies Policy explains how EduCore Global Institute uses cookies and similar technologies 
              to recognize you when you visit our website. It explains what these technologies are and why 
              we use them, as well as your rights to control our use of them.
            </p>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto space-y-12">
            {/* What are cookies */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">What are cookies?</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Cookies are small data files that are placed on your computer or mobile device when you 
                  visit a website. Cookies are widely used by website owners in order to make their websites 
                  work, or to work more efficiently, as well as to provide reporting information.
                </p>
                <p>
                  Cookies set by the website owner (in this case, EduCore Global Institute) are called 
                  "first-party cookies." Cookies set by parties other than the website owner are called 
                  "third-party cookies." Third-party cookies enable third-party features or functionality 
                  to be provided on or through the website (e.g., advertising, interactive content, and analytics).
                </p>
              </div>
            </section>

            {/* Types of cookies */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Types of cookies we use</h2>
              </div>
              
              <div className="grid gap-6">
                {/* Necessary */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-lg">Necessary Cookies</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    These cookies are essential for the website to function properly. They enable basic 
                    functions like page navigation, secure areas access, and remembering your cookie 
                    preferences. The website cannot function properly without these cookies.
                  </p>
                </div>

                {/* Analytics */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-lg">Analytics Cookies</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    These cookies help us understand how visitors interact with our website by collecting 
                    and reporting information anonymously. This helps us improve our website's performance 
                    and user experience.
                  </p>
                </div>

                {/* Marketing */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <Megaphone className="w-4 h-4 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-lg">Marketing Cookies</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    These cookies are used to track visitors across websites. The intention is to display 
                    ads that are relevant and engaging for the individual user and thereby more valuable 
                    for publishers and third-party advertisers.
                  </p>
                </div>

                {/* Functional */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                      <Cog className="w-4 h-4 text-amber-600" />
                    </div>
                    <h3 className="font-semibold text-lg">Functional Cookies</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    These cookies enable enhanced functionality and personalization, such as remembering 
                    your language preference or the region you are in. They may be set by us or by 
                    third-party providers whose services we have added to our pages.
                  </p>
                </div>
              </div>
            </section>

            {/* How to manage cookies */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Cog className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">How to manage cookies</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  You can manage your cookie preferences at any time by clicking on the "Cookie Settings" 
                  button that appears when you first visit our website, or by adjusting your browser settings.
                </p>
                <p>
                  Most web browsers allow some control of most cookies through the browser settings. 
                  To find out more about cookies, including how to see what cookies have been set, 
                  visit <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.aboutcookies.org</a> or{" "}
                  <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.allaboutcookies.org</a>.
                </p>
              </div>
            </section>

            {/* Contact */}
            <section className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
              <h2 className="text-xl font-bold mb-4">Questions about our Cookie Policy?</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about our use of cookies or other technologies, please email us at:
              </p>
              <a href="mailto:info@educoreglobalinstitute.co.ke" className="text-primary font-medium hover:underline">
                info@educoreglobalinstitute.co.ke
              </a>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CookiesPolicy;
