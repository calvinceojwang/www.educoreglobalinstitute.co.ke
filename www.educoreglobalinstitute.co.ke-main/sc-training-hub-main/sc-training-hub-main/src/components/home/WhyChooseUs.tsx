import { BookOpenCheck, Handshake, ShieldCheck, UserCheck, Laptop2, BadgeCheck } from "lucide-react";

const features = [
  {
    icon: BookOpenCheck,
    title: "Industry-Relevant Curriculum",
    description: "Programs designed with current market demands and employer skill requirements in mind.",
  },
  {
    icon: Handshake,
    title: "Hands-On Practical Training",
    description: "Real scenarios, guided labs, and project-based exercises that build confidence fast.",
  },
  {
    icon: BadgeCheck,
    title: "Certification of Completion",
    description: "Receive recognized completion certification to strengthen your professional profile.",
  },
  {
    icon: UserCheck,
    title: "Experienced Instructors",
    description: "Facilitators with proven field experience across corporate and technical environments.",
  },
  {
    icon: Laptop2,
    title: "Flexible Learning Modes",
    description: "Attend in-person, virtual, or blended sessions based on your schedule and team needs.",
  },
  {
    icon: ShieldCheck,
    title: "Recognized Certifications",
    description: "Training quality aligned to professional standards for credibility and progression.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-foreground text-primary-foreground relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 lg:w-96 h-64 lg:h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-10 lg:mb-16 space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">Why Choose EduCore Global Institute?</h2>
          <p className="opacity-70 max-w-2xl mx-auto text-sm sm:text-base">
            We're committed to providing the best learning experience for our students
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary flex items-center justify-center mb-3 sm:mb-4">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="opacity-70 leading-relaxed text-sm sm:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
