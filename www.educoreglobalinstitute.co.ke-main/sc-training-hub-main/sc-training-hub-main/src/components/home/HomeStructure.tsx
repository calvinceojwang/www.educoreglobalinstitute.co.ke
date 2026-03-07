const sections = [
  "Hero + Core CTAs",
  "Course Categories",
  "Featured Programs",
  "Why Choose EduCore",
  "Upcoming Training Calendar",
  "Final Conversion CTA",
];

export function HomeStructure() {
  return (
    <section className="py-8 border-y border-border bg-card/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">Homepage Structure</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {sections.map((item, index) => (
            <div key={item} className="rounded-lg border border-border p-3 bg-background">
              <p className="text-[11px] font-semibold text-primary mb-1">0{index + 1}</p>
              <p className="text-xs text-foreground leading-snug">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
