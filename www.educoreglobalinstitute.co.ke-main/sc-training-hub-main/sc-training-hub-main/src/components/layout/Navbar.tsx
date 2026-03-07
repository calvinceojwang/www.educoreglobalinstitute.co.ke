import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, User, ChevronDown, MapPin, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import educoreLogo from "@/assets/educore-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Training", path: "/training" },
  { name: "Categories", path: "/categories" },
  { name: "Webinars", path: "/webinars" },
  { name: "About Us", path: "/about" },
  { name: "Careers", path: "/careers" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
  { name: "Support", path: "/support" },
];

const trainingDestinations = [
  { name: "Africa", continent: "Africa" },
  { name: "Asia & Middle East", continent: "Asia" },
  { name: "Virtual (Zoom)", continent: "Virtual" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-md border-b border-accent/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <img src={educoreLogo} alt="EduCore Global Institute" className="w-10 h-10 rounded-xl object-contain transition-transform group-hover:scale-105" />
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-white">EduCore Global</span>
              <span className="block text-xs text-primary-foreground/70 -mt-1">Institute</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  location.pathname === link.path
                    ? "text-white bg-white/20"
                    : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10"
                )}
              >
                {link.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Destinations
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-background">
                {trainingDestinations.map((dest) => (
                  <DropdownMenuItem
                    key={dest.continent}
                    asChild
                    className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Link to={`/destinations?continent=${dest.continent}`} className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {dest.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem asChild className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors border-t">
                  <Link to="/destinations" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    View All Destinations
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" className="gap-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10" onClick={signOut}>
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="gap-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10">
                    <User className="w-4 h-4" />
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 border-0 transition-colors">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-accent/20 animate-slide-in max-h-[80vh] overflow-y-auto bg-foreground/95">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    location.pathname === link.path
                      ? "text-white bg-white/20"
                      : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10"
                  )}
                >
                  {link.name}
                </Link>
              ))}

              <button
                onClick={() => setMobileDestinationsOpen(!mobileDestinationsOpen)}
                className="px-4 py-3 rounded-lg text-sm font-medium transition-colors text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Training Destinations
                </span>
                <ChevronDown className={cn("w-4 h-4 transition-transform", mobileDestinationsOpen && "rotate-180")} />
              </button>

              {mobileDestinationsOpen && (
                <div className="pl-4 space-y-1">
                  {trainingDestinations.map((dest) => (
                    <Link
                      key={dest.continent}
                      to={`/destinations?continent=${dest.continent}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 rounded-lg text-sm text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10 transition-colors"
                    >
                      {dest.name}
                    </Link>
                  ))}
                  <Link
                    to="/destinations"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 rounded-lg text-sm text-accent font-medium hover:bg-white/10 transition-colors"
                  >
                    View All Destinations
                  </Link>
                </div>
              )}

              <div className="flex flex-col gap-2 mt-4 px-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="w-full" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full gap-2 border-accent/50 text-primary-foreground/80 hover:bg-white/10">
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Button>
                    </Link>
                    <Button className="w-full gap-2 border-accent/50 text-primary-foreground/80 hover:bg-white/10" variant="outline" onClick={() => { signOut(); setIsOpen(false); }}>
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <div className="flex gap-2">
                    <Link to="/login" className="flex-1" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full border-accent/50 text-primary-foreground/80 hover:bg-white/10">Sign In</Button>
                    </Link>
                    <Link to="/register" className="flex-1" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 border-0">Get Started</Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
