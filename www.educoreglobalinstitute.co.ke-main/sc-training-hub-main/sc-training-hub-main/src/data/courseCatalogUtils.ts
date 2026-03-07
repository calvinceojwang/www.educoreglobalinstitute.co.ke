import { competitivePriceFromSeed, resolveMarketPriceBand } from "@/data/marketPricing";

export interface CourseCatalogItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  students: number;
  level?: string;
  certification?: string;
  description?: string;
  trainer?: string;
}

const TOPIC_LIBRARY = [
  "Foundations and Core Principles",
  "Intermediate Applied Practice",
  "Advanced Professional Techniques",
  "Tools and Platform Mastery",
  "Real-World Case Study Lab",
  "Compliance and Standards Essentials",
  "Risk Management and Controls",
  "Data-Driven Decision Making",
  "Operational Excellence Workshop",
  "Leadership for Practitioners",
  "Planning and Implementation",
  "Monitoring and Performance Metrics",
  "Troubleshooting and Optimization",
  "Audit Readiness and Quality",
  "Innovation and Emerging Trends",
  "Strategic Roadmap Development",
  "Automation and Productivity",
  "Stakeholder Communication Skills",
  "Project Delivery Accelerator",
  "Capstone Practical Bootcamp",
  "Systems Integration Essentials",
  "Security and Resilience Practices",
  "Governance and Policy Alignment",
  "Scenario Planning Studio",
];

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

function hashText(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function buildGeneratedTitle(category: string, index: number): string {
  const topic = TOPIC_LIBRARY[(hashText(category) + index) % TOPIC_LIBRARY.length];
  return `${category}: ${topic}`;
}

export function ensureMinimumCoursesPerCategory(
  courses: CourseCatalogItem[],
  minimumPerCategory = 20,
): CourseCatalogItem[] {
  if (minimumPerCategory <= 0) return courses;

  const courseByCategory = new Map<string, CourseCatalogItem[]>();
  const existingIds = new Set(courses.map((course) => course.id));
  const existingTitleKeys = new Set(
    courses.map((course) => `${course.category.toLowerCase()}|${course.title.toLowerCase()}`),
  );
  const generated: CourseCatalogItem[] = [];

  for (const course of courses) {
    if (!courseByCategory.has(course.category)) {
      courseByCategory.set(course.category, []);
    }
    courseByCategory.get(course.category)!.push(course);
  }

  for (const [category, categoryCourses] of courseByCategory.entries()) {
    if (categoryCourses.length >= minimumPerCategory) continue;

    const baseImage = categoryCourses[0]?.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop";
    const baseDuration = categoryCourses[0]?.duration || "5 Days";
    const band = resolveMarketPriceBand(category);
    const maxStudents = categoryCourses.reduce((max, course) => Math.max(max, course.students || 0), 800);

    let generatedIndex = 0;
    while (categoryCourses.length + generatedIndex < minimumPerCategory) {
      let title = buildGeneratedTitle(category, generatedIndex);
      let titleKey = `${category.toLowerCase()}|${title.toLowerCase()}`;
      let duplicateSuffix = 2;

      while (existingTitleKeys.has(titleKey)) {
        title = `${buildGeneratedTitle(category, generatedIndex)} ${duplicateSuffix}`;
        titleKey = `${category.toLowerCase()}|${title.toLowerCase()}`;
        duplicateSuffix += 1;
      }

      const level = LEVELS[(hashText(`${category}-${generatedIndex}`) + generatedIndex) % LEVELS.length];
      const rating = Math.min(4.9, Math.max(4.4, 4.4 + ((generatedIndex % 6) * 0.1)));
      const students = maxStudents + (generatedIndex + 1) * 17;
      const seed = `${category}-${title}-${generatedIndex}`;
      const price = Math.min(
        band.max,
        Math.max(
          band.min,
          competitivePriceFromSeed(seed, category, title),
        ),
      );

      let id = `gen-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${generatedIndex + 1}`;
      while (existingIds.has(id)) {
        id = `${id}-x`;
      }

      const generatedCourse: CourseCatalogItem = {
        id,
        title,
        category,
        duration: baseDuration,
        price,
        image: baseImage,
        rating,
        students,
        level,
      };

      existingIds.add(id);
      existingTitleKeys.add(titleKey);
      generated.push(generatedCourse);
      generatedIndex += 1;
    }
  }

  return [...courses, ...generated];
}
