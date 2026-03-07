import { CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const upcomingSessions = [
  {
    id: "cal-1",
    title: "Microwave Transmission Engineering",
    date: "April 08, 2026",
    time: "9:00 AM - 5:00 PM",
    mode: "Nairobi Campus",
    seats: "24 seats left",
  },
  {
    id: "cal-2",
    title: "Advanced Fibre Optic Deployment",
    date: "April 15, 2026",
    time: "10:00 AM - 4:00 PM",
    mode: "Virtual (Live Zoom)",
    seats: "18 seats left",
  },
  {
    id: "cal-3",
    title: "Access Control & Security Systems",
    date: "April 22, 2026",
    time: "9:00 AM - 3:00 PM",
    mode: "Mombasa Hub",
    seats: "11 seats left",
  },
];

export function UpcomingTrainingCalendar() {
  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">Upcoming Calendar</p>
            <h2 className="text-2xl lg:text-3xl font-bold">Next Training Intakes</h2>
            <p className="text-muted-foreground mt-2">Reserve your seat early to join the next professional cohort.</p>
          </div>
          <Link to="/training">
            <Button variant="outline" className="w-full md:w-auto">
              View Full Schedule
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingSessions.map((session) => (
            <article
              key={session.id}
              className="rounded-2xl border border-border bg-card p-5 card-shadow hover:card-shadow-hover transition-all duration-300"
            >
              <h3 className="font-semibold text-lg leading-tight mb-4">{session.title}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  {session.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock3 className="w-4 h-4 text-primary" />
                  {session.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {session.mode}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  {session.seats}
                </p>
              </div>
              <Link to="/training" className="block mt-5">
                <Button className="w-full hero-gradient border-0">Reserve My Seat</Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
