type ExpandableCourse = {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  students: number;
  level?: string;
  sessionStartDate?: string;
  sessionEndDate?: string;
  seatAvailability?: number;
  trainingMode?: "In-Person" | "Virtual" | "Hybrid";
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function ensureMinCoursesPerCategory<T extends ExpandableCourse>(
  courses: T[],
  minPerCategory = 50,
): T[] {
  const byCategory = new Map<string, T[]>();
  for (const course of courses) {
    if (!byCategory.has(course.category)) {
      byCategory.set(course.category, []);
    }
    byCategory.get(course.category)?.push(course);
  }

  const expanded: T[] = [...courses];

  for (const [category, categoryCourses] of byCategory.entries()) {
    if (categoryCourses.length >= minPerCategory) continue;

    const needed = minPerCategory - categoryCourses.length;
    for (let i = 0; i < needed; i += 1) {
      const seed = categoryCourses[i % categoryCourses.length];
      const cohort = i + 1;
      const modeCycle: Array<"In-Person" | "Virtual" | "Hybrid"> = ["In-Person", "Virtual", "Hybrid"];
      const start = new Date(2026, (cohort - 1) % 12, 8 + (cohort % 7));
      const end = new Date(start);
      end.setDate(start.getDate() + 4);
      const iso = (d: Date) => d.toISOString().slice(0, 10);

      const generated = {
        ...seed,
        id: `${seed.id}-gen-${cohort}`,
        // Keep title as the permanent course name; session variation lives in session fields.
        title: seed.title,
        price: seed.price + (cohort % 6) * 750,
        rating: clamp(seed.rating - (cohort % 3) * 0.05, 4.0, 5.0),
        students: seed.students + cohort * 11,
        sessionStartDate: seed.sessionStartDate ?? iso(start),
        sessionEndDate: seed.sessionEndDate ?? iso(end),
        seatAvailability: seed.seatAvailability ?? clamp(30 - (cohort % 18), 8, 30),
        trainingMode: seed.trainingMode ?? modeCycle[cohort % modeCycle.length],
      } as T;

      expanded.push(generated);
    }

    // Keep related courses together and deterministic.
    expanded.sort((a, b) => {
      if (a.category === b.category) return a.title.localeCompare(b.title);
      return a.category.localeCompare(b.category);
    });
  }

  return expanded;
}
