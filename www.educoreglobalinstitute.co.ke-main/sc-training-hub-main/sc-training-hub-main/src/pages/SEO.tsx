import { Link } from "react-router-dom";
import { CheckCircle2, Gauge, Search, ShieldCheck, Network } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const implementedItems = [
  "Dynamic title and description for key routes",
  "Canonical URL per route",
  "Open Graph and Twitter meta tags",
  "Structured data (JSON-LD) for organization",
  "Noindex on private/authenticated pages",
  "Sitemap and robots directives for crawlers",
];

const nextImprovements = [
  "Deploy with VITE_SITE_URL set to your production domain",
  "Submit sitemap.xml in Google Search Console",
  "Set unique metadata for every blog/course detail page",
  "Add server-side rendering or static pre-rendering for faster indexing",
  "Optimize Core Web Vitals images and JS chunk sizes",
];

export default function SEO() {
  return (
    <Layout>
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm">
                <Search className="w-4 h-4 text-primary" />
                SEO Insights
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold">Search Engine Optimization Overview</h1>
              <p className="text-muted-foreground">
                This page tracks SEO features integrated into the platform and the next actions to improve ranking.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="card-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Implemented SEO Signals
                  </CardTitle>
                  <CardDescription>Already integrated in this system</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {implementedItems.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-primary" />
                    Next SEO Actions
                  </CardTitle>
                  <CardDescription>High-impact improvements to apply next</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {nextImprovements.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm">
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Network className="w-5 h-5 text-primary" />
                  Crawl Assets
                </CardTitle>
                <CardDescription>Robots and sitemap are available for search engines</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <a href="/robots.txt" target="_blank" rel="noreferrer">
                  <Button variant="outline">View robots.txt</Button>
                </a>
                <a href="/sitemap.xml" target="_blank" rel="noreferrer">
                  <Button variant="outline">View sitemap.xml</Button>
                </a>
                <Link to="/admin">
                  <Button>Go to Admin Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
