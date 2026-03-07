import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight, Briefcase, TrendingUp, Heart, Coffee, Phone, Mail } from "lucide-react";
import { JobApplicationModal } from "@/components/careers/JobApplicationModal";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const openings = [
  {
    id: 1,
    title: "Senior Software Instructor",
    department: "Training",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description: "Lead programming and software development courses for our students.",
  },
  {
    id: 2,
    title: "Finance & Accounting Trainer",
    department: "Training",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description: "Deliver CPA and financial management training programs.",
  },
  {
    id: 3,
    title: "Student Success Manager",
    department: "Operations",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description: "Ensure students have an excellent learning experience from enrollment to certification.",
  },
  {
    id: 4,
    title: "Marketing Specialist",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    description: "Drive awareness and enrollment through digital marketing initiatives.",
  },
];

const benefits = [
  { 
    icon: TrendingUp, 
    title: "Career Growth", 
    description: "Clear paths for advancement",
    tooltip: "We provide structured career development plans, regular promotions, and leadership opportunities to help you grow professionally."
  },
  { 
    icon: Heart, 
    title: "Health Insurance", 
    description: "Comprehensive medical cover",
    tooltip: "Full medical, dental, and vision coverage for you and your dependents with access to top healthcare providers."
  },
  { 
    icon: Coffee, 
    title: "Work-Life Balance", 
    description: "Flexible working hours",
    tooltip: "Enjoy flexible schedules, remote work options, and generous paid time off to maintain a healthy work-life balance."
  },
  { 
    icon: Briefcase, 
    title: "Learning Budget", 
    description: "Annual training allowance",
    tooltip: "Receive an annual budget for courses, certifications, conferences, and professional development resources."
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<typeof openings[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApplyClick = (job: typeof openings[0]) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Join Our Team
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            Help us shape the future of professional education in Africa
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90">
            View Open Positions
          </Button>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4">Why Work With Us?</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            At EduCore Global Institute, we believe in investing in our team as much as our students
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <Tooltip key={benefit.title}>
                <TooltipTrigger asChild>
                  <div className="p-6 bg-card rounded-2xl card-shadow text-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:scale-105 group">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 transition-colors group-hover:bg-yellow-500/20">
                      <benefit.icon className="w-7 h-7 text-primary transition-colors group-hover:text-yellow-700" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 transition-colors group-hover:text-yellow-900">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground transition-colors group-hover:text-yellow-800">{benefit.description}</p>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs p-4 bg-foreground text-primary-foreground">
                  <p className="text-sm">{benefit.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Open Positions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {openings.map((job) => (
              <div
                key={job.id}
                className="p-6 bg-card rounded-2xl card-shadow hover:card-shadow-hover transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-muted-foreground mt-1">{job.description}</p>
                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Button 
                    className="hero-gradient border-0 gap-2 group/btn flex-shrink-0"
                    onClick={() => handleApplyClick(job)}
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Locations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Our Locations</h2>
          <div className="max-w-2xl mx-auto text-center">
            <div className="p-8 bg-card rounded-2xl card-shadow">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nairobi, Kenya</h3>
              <p className="text-muted-foreground mb-4">
                Our headquarters is located in the heart of Nairobi, with easy access to public transportation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                <a href="tel:+254703916894" className="flex items-center gap-2 text-primary hover:underline">
                  <Phone className="w-4 h-4" />
                  +254 703 916 894
                </a>
                <a href="mailto:info@educoreglobalinstitute.co.ke" className="flex items-center gap-2 text-primary hover:underline">
                  <Mail className="w-4 h-4" />
                  info@educoreglobalinstitute.co.ke
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don't See the Right Role?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Send Your Resume
            </Button>
          </Link>
        </div>
      </section>

      {/* Application Modal */}
      {selectedJob && (
        <JobApplicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          jobTitle={selectedJob.title}
          department={selectedJob.department}
          location={selectedJob.location}
        />
      )}
    </Layout>
  );
};

export default Careers;
