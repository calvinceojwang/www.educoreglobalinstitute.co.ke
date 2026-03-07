import { useLocation } from "react-router-dom";
import { SeoHead } from "./SeoHead";

type SeoConfig = {
  title: string;
  description: string;
  keywords?: string[];
  noindex?: boolean;
  canonicalPath?: string;
  jsonLd?: Record<string, unknown>;
};

const defaultSeo: SeoConfig = {
  title: "EduCore Global Institute | Professional Training & Certifications",
  description:
    "Unlock your potential with expert-led training in Computer Science, Finance & Accounting, and professional certifications.",
  keywords: [
    "EduCore Global Institute",
    "professional training",
    "certifications",
    "computer science training",
    "finance training",
    "Nairobi",
    "Kenya",
  ],
};

function buildOrganizationJsonLd(siteUrl: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "EduCore Global Institute",
    url: siteUrl,
    logo: `${siteUrl}/educore-logo.png`,
    sameAs: [],
    address: {
      "@type": "PostalAddress",
      addressCountry: "KE",
      addressLocality: "Nairobi",
    },
  };
}

export function SeoRouteManager() {
  const { pathname } = useLocation();
  const siteUrl =
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, "") ||
    window.location.origin;

  const routeSeo: Record<string, SeoConfig> = {
    "/": {
      title: "EduCore Global Institute | Professional Training & Certifications",
      description:
        "Advance your career with globally aligned courses, certifications, and expert trainers at EduCore Global Institute.",
      canonicalPath: "/",
      jsonLd: buildOrganizationJsonLd(siteUrl),
    },
    "/training": {
      title: "Training Courses | EduCore Global Institute",
      description:
        "Browse technical, business, and certification training programs designed for professionals and teams.",
      canonicalPath: "/training",
      keywords: ["training courses", "professional development", "certifications Kenya"],
    },
    "/categories": {
      title: "Course Categories | EduCore Global Institute",
      description: "Explore course categories across technology, finance, compliance, management, and soft skills.",
      canonicalPath: "/categories",
    },
    "/webinars": {
      title: "Live Webinars | EduCore Global Institute",
      description: "Join free and premium webinars led by industry experts on high-demand professional skills.",
      canonicalPath: "/webinars",
    },
    "/about": {
      title: "About EduCore Global Institute",
      description: "Learn about EduCore's mission, trainers, and commitment to practical career-focused education.",
      canonicalPath: "/about",
    },
    "/contact": {
      title: "Contact EduCore Global Institute",
      description: "Reach EduCore for course inquiries, enterprise training, and certification guidance.",
      canonicalPath: "/contact",
    },
    "/blog": {
      title: "Insights Blog | EduCore Global Institute",
      description: "Read practical articles on certifications, career growth, and technology trends.",
      canonicalPath: "/blog",
    },
    "/support": {
      title: "Support Center | EduCore Global Institute",
      description: "Find answers to common questions and support resources for learners and organizations.",
      canonicalPath: "/support",
    },
    "/login": {
      title: "Sign In | EduCore Global Institute",
      description: "Securely sign in to your EduCore account to access training and dashboard features.",
      canonicalPath: "/login",
      noindex: true,
    },
    "/register": {
      title: "Create Account | EduCore Global Institute",
      description: "Create your EduCore account to enroll in courses, webinars, and certifications.",
      canonicalPath: "/register",
      noindex: true,
    },
    "/forgot-password": {
      title: "Reset Password | EduCore Global Institute",
      description: "Recover your EduCore account by requesting a secure password reset link.",
      canonicalPath: "/forgot-password",
      noindex: true,
    },
    "/reset-password": {
      title: "Set New Password | EduCore Global Institute",
      description: "Set a new password for your EduCore account.",
      canonicalPath: "/reset-password",
      noindex: true,
    },
    "/admin": {
      title: "Admin Dashboard | EduCore Global Institute",
      description: "Admin dashboard for user, booking, webinar, and payment operations.",
      canonicalPath: "/admin",
      noindex: true,
    },
    "/dashboard": {
      title: "My Dashboard | EduCore Global Institute",
      description: "View your enrollments, webinars, and account activity.",
      canonicalPath: "/dashboard",
      noindex: true,
    },
  };

  const config = routeSeo[pathname] ?? {
    ...defaultSeo,
    title: "Page Not Found | EduCore Global Institute",
    description: "The page you requested could not be found.",
    canonicalPath: pathname,
    noindex: pathname === "/404" || pathname === "/not-found",
  };

  return (
    <SeoHead
      title={config.title}
      description={config.description}
      canonicalPath={config.canonicalPath ?? pathname}
      keywords={config.keywords ?? defaultSeo.keywords}
      noindex={config.noindex}
      jsonLd={config.jsonLd}
    />
  );
}
