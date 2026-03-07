import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import educoreLogo from "@/assets/educore-logo.png";

const footerLinks = {
  training: [
    { name: "Computer Science", path: "/training?category=cs" },
    { name: "Finance & Accounting", path: "/training?category=finance" },
    { name: "Professional Certifications", path: "/training?category=certifications" },
    { name: "All Courses", path: "/training" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ],
  support: [
    { name: "Help Center", path: "/support" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Cookies Policy", path: "/cookies-policy" },
    { name: "FAQ", path: "/support#faq" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1 space-y-4 lg:space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <img src={educoreLogo} alt="EduCore Global Institute" className="w-10 h-10 rounded-xl object-contain" />
              <div>
                <span className="font-bold text-lg">EduCore Global</span>
                <span className="block text-xs opacity-70 -mt-1">Institute</span>
              </div>
            </Link>
            <p className="text-sm opacity-70 leading-relaxed max-w-xs">
              Empowering professionals with world-class training and certifications in technology, finance, and more.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 lg:mb-6 text-sm sm:text-base">Training</h4>
            <ul className="space-y-2 lg:space-y-3">
              {footerLinks.training.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-xs sm:text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 lg:mb-6 text-sm sm:text-base">Company</h4>
            <ul className="space-y-2 lg:space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-xs sm:text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold mb-4 lg:mb-6 text-sm sm:text-base">Support</h4>
            <ul className="space-y-2 lg:space-y-3 mb-6">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-xs sm:text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-2 lg:space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 opacity-70 flex-shrink-0" />
                <a href="tel:+254703916894" className="text-xs sm:text-sm opacity-70 hover:opacity-100">
                  +254 703 916 894
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 opacity-70 flex-shrink-0" />
                <a href="mailto:info@educoreglobalinstitute.co.ke" className="text-xs sm:text-sm opacity-70 hover:opacity-100">
                  info@educoreglobalinstitute.co.ke
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 opacity-70 flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm opacity-70">
                  Nairobi, Kenya
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="rounded-lg overflow-hidden border border-primary-foreground/10 min-h-[140px]">
            <iframe
              title="EduCore Global Institute Location"
              className="w-full h-full min-h-[140px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Nairobi%2C%20Kenya&t=&z=12&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center">
          <p className="text-xs sm:text-sm opacity-70">
            © {new Date().getFullYear()} EduCore Global Institute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
