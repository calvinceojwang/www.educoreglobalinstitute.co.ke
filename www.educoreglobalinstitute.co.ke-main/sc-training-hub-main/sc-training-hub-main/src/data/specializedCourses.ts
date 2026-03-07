import { adjustTowardBand, competitivePriceFromSeed } from "@/data/marketPricing";

interface CourseCatalogItem {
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
}

const ACCESS_CONTROL_TITLES = [
  "Fundamentals of Access Control Systems",
  "Biometric Access Control Systems",
  "RFID & Smart Card Technologies",
  "Door Access Control Installation & Configuration",
  "IP-Based Access Control Systems",
  "Time & Attendance System Integration",
  "Access Control System Troubleshooting",
  "Electric Locks & Magnetic Locks Installation",
  "Turnstile & Barrier Gate Systems",
  "Access Control Networking Basics",
  "Cloud-Based Access Control Systems",
  "CCTV & Access Control Integration",
  "Security Risk Assessment & Access Planning",
  "Visitor Management Systems",
  "Access Control System Maintenance",
  "Data Privacy & Security in Access Systems",
  "Multi-Door Controller Programming",
  "Emergency Exit & Fail-Safe System Design",
  "Access Control Power Backup Systems",
  "Advanced Enterprise Access Control Solutions",
];

const FIBRE_OPTIC_TITLES = [
  "Introduction to Fibre Optic Technology",
  "Fibre Optic Cable Types & Standards",
  "Fibre Optic Installation Techniques",
  "Fibre Splicing (Fusion & Mechanical)",
  "OTDR Testing & Fault Detection",
  "Fibre Optic Termination Techniques",
  "Fibre Optic Network Design",
  "FTTH (Fiber to the Home) Installation",
  "Fibre Optic Safety Procedures",
  "Structured Cabling Systems",
  "Fibre Optic Troubleshooting",
  "Underground Fibre Deployment",
  "Aerial Fibre Installation",
  "Optical Power Meter Testing",
  "Passive Optical Network (PON) Systems",
  "GPON Technology & Configuration",
  "Fibre Optic Maintenance & Repair",
  "High-Speed Data Transmission Systems",
  "Telecommunication Infrastructure Basics",
  "Enterprise Fibre Network Deployment",
];

const ADVANCED_TELECOM_TITLES = [
  "Fundamentals of Telecommunications",
  "Digital Communication Systems",
  "Wireless Communication Technologies",
  "4G LTE Network Architecture",
  "5G Network Fundamentals",
  "Fiber Optic Communication Systems",
  "Microwave Communication Systems",
  "Satellite Communication Systems",
  "IP Telephony (VoIP)",
  "Telecom Network Design & Planning",
  "GSM Network Architecture & Optimization",
  "Radio Frequency (RF) Engineering",
  "Telecom Transmission Systems",
  "Mobile Network Troubleshooting",
  "Network Security in Telecommunications",
  "Structured Cabling Systems",
  "Cloud & Virtualization in Telecom",
  "Internet Service Provider (ISP) Operations",
  "Telecom Power Systems",
  "Telecom Project Management",
];

function isCertificationCourse(course: CourseCatalogItem): boolean {
  return course.category.toLowerCase().includes("certification");
}

function normalizeNonCertificationPricing(courses: CourseCatalogItem[]): CourseCatalogItem[] {
  return courses.map((course, index) => {
    if (isCertificationCourse(course)) {
      return {
        ...course,
        price: adjustTowardBand(course.price, course.category, course.title, `${index}`),
      };
    }

    return {
      ...course,
      price: adjustTowardBand(course.price, course.category, course.title, `${index}`),
    };
  });
}

function buildCategoryCourses(
  category: string,
  titles: string[],
  image: string,
  startIndex: number,
): CourseCatalogItem[] {
  return titles.map((title, idx) => {
    const seed = `${category}-${title}-${idx}`;
    const level = idx % 3 === 0 ? "Beginner" : idx % 3 === 1 ? "Intermediate" : "Advanced";

    return {
      id: `sp-${startIndex + idx + 1}`,
      title,
      category,
      duration: "3 Weeks",
      price: competitivePriceFromSeed(seed, category, title),
      image,
      rating: 4.5 + (idx % 5) * 0.1,
      students: 300 + idx * 27,
      level,
      certification: "Certificate of Completion",
    };
  });
}

function buildSpecializedCourses(): CourseCatalogItem[] {
  const accessControlImage = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop";
  const fibreImage = "https://images.unsplash.com/photo-1581092919535-7146ff1a5908?w=600&h=400&fit=crop";
  const telecomImage = "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=600&h=400&fit=crop";

  const accessControl = buildCategoryCourses("Access Control", ACCESS_CONTROL_TITLES, accessControlImage, 10000);
  const fibreOptic = buildCategoryCourses("Fibre Optic", FIBRE_OPTIC_TITLES, fibreImage, 10200);
  const advancedTelecom = buildCategoryCourses(
    "Advanced Telecommunication",
    ADVANCED_TELECOM_TITLES,
    telecomImage,
    10400,
  );

  return [...accessControl, ...fibreOptic, ...advancedTelecom];
}

function deduplicateCourses(courses: CourseCatalogItem[]): CourseCatalogItem[] {
  const seen = new Set<string>();
  const unique: CourseCatalogItem[] = [];

  for (const course of courses) {
    const key = `${course.title.trim().toLowerCase()}|${course.category.trim().toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(course);
  }

  return unique;
}

export function buildEnhancedCourseCatalog(baseCourses: CourseCatalogItem[]): CourseCatalogItem[] {
  const normalizedBase = normalizeNonCertificationPricing(baseCourses);
  const specialized = buildSpecializedCourses();
  return deduplicateCourses([...normalizedBase, ...specialized]);
}
