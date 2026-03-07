import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CourseCard } from "@/components/training/CourseCard";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Database, Shield, Users, BarChart3, Code2, Briefcase, Heart, Building2, Leaf, Globe } from "lucide-react";
import { buildEnhancedCourseCatalog } from "@/data/specializedCourses";
import { ensureMinimumCoursesPerCategory } from "@/data/courseCatalogUtils";
import { BreadcrumbTrail } from "@/components/navigation/BreadcrumbTrail";

// Course data (same as Training.tsx)
const allCourses = [
  // Data Science
  { id: "10", title: "Data Science with Python", category: "Data Science", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.9, students: 2340, level: "Intermediate" },
  { id: "11", title: "Machine Learning Fundamentals", category: "Data Science", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1980, level: "Intermediate" },
  { id: "12", title: "Deep Learning with TensorFlow", category: "Data Science", duration: "5 Days", price: 65000, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop", rating: 4.9, students: 1560, level: "Advanced" },
  
  // Cyber Security
  { id: "66", title: "Cybersecurity Fundamentals", category: "Cyber Security", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", rating: 4.9, students: 2120, level: "Intermediate" },
  { id: "67", title: "Ethical Hacking & Penetration Testing", category: "Cyber Security", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1780, level: "Advanced" },
  { id: "68", title: "Network Security", category: "Cyber Security", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", rating: 4.7, students: 1450, level: "Advanced" },
  
  // Leadership
  { id: "59", title: "Executive Leadership Program", category: "Leadership", duration: "5 Days", price: 75000, image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop", rating: 4.9, students: 1890, level: "Advanced" },
  { id: "60", title: "Team Leadership & Management", category: "Leadership", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Intermediate" },
  { id: "61", title: "Strategic Leadership", category: "Leadership", duration: "5 Days", price: 68000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.7, students: 1560, level: "Advanced" },
  
  // Project Management
  { id: "18", title: "Project Management Professional (PMP)", category: "Project Management", duration: "5 Days", price: 70000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.9, students: 2890, level: "Advanced" },
  { id: "19", title: "Agile & Scrum Mastery", category: "Project Management", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Intermediate" },
  { id: "20", title: "PRINCE2 Certification Prep", category: "Project Management", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.7, students: 1670, level: "Advanced" },
  
  // Data Analytics
  { id: "41", title: "Data Analytics with Power BI", category: "Data Analytics", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.8, students: 2670, level: "Intermediate" },
  { id: "42", title: "Advanced Excel for Analytics", category: "Data Analytics", duration: "5 Days", price: 38000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.9, students: 3120, level: "Advanced" },
  { id: "43", title: "Statistical Analysis with R", category: "Data Analytics", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop", rating: 4.7, students: 1890, level: "Advanced" },
  
  // Business Management
  { id: "56", title: "Business Administration", category: "Business Management", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.7, students: 2120, level: "Intermediate" },
  { id: "57", title: "Operations Management", category: "Business Management", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.6, students: 1780, level: "Intermediate" },
  { id: "58", title: "Change Management", category: "Business Management", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.8, students: 1450, level: "Advanced" },
  
  // Information Technology
  { id: "35", title: "Full Stack Web Development", category: "Information Technology", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop", rating: 4.9, students: 2890, level: "Intermediate" },
  { id: "36", title: "Cloud Computing with AWS", category: "Information Technology", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Advanced" },
  { id: "37", title: "Mobile App Development", category: "Information Technology", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop", rating: 4.7, students: 1980, level: "Intermediate" },
  
  // Human Resource
  { id: "30", title: "HR Management Fundamentals", category: "Human Resource", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop", rating: 4.7, students: 1890, level: "Intermediate" },
  { id: "31", title: "Talent Acquisition & Recruitment", category: "Human Resource", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=600&h=400&fit=crop", rating: 4.6, students: 1450, level: "Intermediate" },
  { id: "32", title: "Performance Management Systems", category: "Human Resource", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.8, students: 1230, level: "Advanced" },
  
  // Health and Health Systems
  { id: "33", title: "Healthcare Management", category: "Health and Health Systems", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop", rating: 4.8, students: 1120, level: "Advanced" },
  { id: "34", title: "Health Systems Strengthening", category: "Health and Health Systems", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.7, students: 890, level: "Intermediate" },
  
  // Agriculture
  { id: "24", title: "Modern Farming Techniques", category: "Agriculture", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&h=400&fit=crop", rating: 4.6, students: 1340, level: "Intermediate" },
  { id: "25", title: "Sustainable Agriculture Practices", category: "Agriculture", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop", rating: 4.7, students: 1120, level: "Intermediate" },
  { id: "26", title: "Crop Science & Production", category: "Agriculture", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop", rating: 4.5, students: 980, level: "Advanced" },
  
  // Humanitarian
  { id: "53", title: "Humanitarian Response", category: "Humanitarian", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop", rating: 4.8, students: 1340, level: "Intermediate" },
  { id: "54", title: "Emergency Management", category: "Humanitarian", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop", rating: 4.7, students: 1120, level: "Advanced" },
  { id: "55", title: "Disaster Risk Reduction", category: "Humanitarian", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop", rating: 4.9, students: 980, level: "Advanced" },
];

const categoryInfo = [
  {
    id: "data-science",
    name: "Data Science",
    description: "Master the art of extracting insights from data. Learn Python, machine learning, and deep learning to drive data-driven decisions.",
    icon: Database,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-600",
  },
  {
    id: "cybersecurity",
    name: "Cyber Security",
    description: "Protect digital assets and infrastructure. Learn ethical hacking, network security, and cyber defense strategies.",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-500/10",
    textColor: "text-red-600",
  },
  {
    id: "leadership",
    name: "Leadership",
    description: "Develop executive leadership skills. Learn to inspire teams, drive change, and lead organizations to success.",
    icon: Users,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    textColor: "text-purple-600",
  },
  {
    id: "project-management",
    name: "Project Management",
    description: "Master project delivery methodologies. Get certified in PMP, PRINCE2, and Agile frameworks.",
    icon: Briefcase,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    textColor: "text-green-600",
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    description: "Transform raw data into actionable insights. Master Power BI, Excel, and statistical analysis.",
    icon: BarChart3,
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-500/10",
    textColor: "text-amber-600",
  },
  {
    id: "business-management",
    name: "Business Management",
    description: "Build essential business acumen. Learn operations, change management, and business administration.",
    icon: Building2,
    color: "from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-500/10",
    textColor: "text-indigo-600",
  },
  {
    id: "information-technology",
    name: "Information Technology",
    description: "Build modern tech skills. Learn web development, cloud computing, and mobile app development.",
    icon: Code2,
    color: "from-teal-500 to-cyan-500",
    bgColor: "bg-teal-500/10",
    textColor: "text-teal-600",
  },
  {
    id: "human-resource",
    name: "Human Resource",
    description: "Excel in people management. Master HR fundamentals, talent acquisition, and performance management.",
    icon: Users,
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-500/10",
    textColor: "text-rose-600",
  },
  {
    id: "health-systems",
    name: "Health and Health Systems",
    description: "Transform healthcare delivery. Learn healthcare management and health systems strengthening.",
    icon: Heart,
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-500/10",
    textColor: "text-red-600",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    description: "Modernize agricultural practices. Learn sustainable farming, crop science, and agricultural technology.",
    icon: Leaf,
    color: "from-green-500 to-lime-500",
    bgColor: "bg-green-500/10",
    textColor: "text-green-600",
  },
  {
    id: "humanitarian",
    name: "Humanitarian",
    description: "Make a difference in crisis response. Learn humanitarian response, emergency management, and disaster risk reduction.",
    icon: Globe,
    color: "from-sky-500 to-blue-500",
    bgColor: "bg-sky-500/10",
    textColor: "text-sky-600",
  },
  {
    id: "access-control",
    name: "Access Control",
    description: "Build practical skills in access control systems, biometrics, and integrated entry security.",
    icon: Shield,
    color: "from-cyan-600 to-blue-600",
    bgColor: "bg-cyan-500/10",
    textColor: "text-cyan-600",
  },
  {
    id: "fibre-optic",
    name: "Fibre Optic",
    description: "Train in splicing, OTDR testing, and enterprise fibre network deployment standards.",
    icon: Code2,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    textColor: "text-emerald-600",
  },
  {
    id: "advanced-telecommunication",
    name: "Advanced Telecommunication",
    description: "Master telecom architecture, RF engineering, VoIP, 4G/5G, and field deployment planning.",
    icon: BarChart3,
    color: "from-violet-500 to-indigo-600",
    bgColor: "bg-violet-500/10",
    textColor: "text-violet-600",
  },
];

const categoryNameMap: Record<string, string> = {
  "data-science": "Data Science",
  "cybersecurity": "Cyber Security",
  "leadership": "Leadership",
  "project-management": "Project Management",
  "data-analytics": "Data Analytics",
  "business-management": "Business Management",
  "information-technology": "Information Technology",
  "human-resource": "Human Resource",
  "health-systems": "Health and Health Systems",
  "agriculture": "Agriculture",
  "humanitarian": "Humanitarian",
  "access-control": "Access Control",
  "fibre-optic": "Fibre Optic",
  "advanced-telecommunication": "Advanced Telecommunication",
};

const PREVIEW_COURSE_LIMIT = 8;

export default function CourseCategories() {
  const [searchQuery, setSearchQuery] = useState("");
  const expandedCourses = useMemo(() => {
    const enhanced = buildEnhancedCourseCatalog(allCourses);
    return ensureMinimumCoursesPerCategory(enhanced, 20);
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categoryInfo;
    return categoryInfo.filter(cat => 
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const getCoursesByCategory = (categoryName: string) => {
    return expandedCourses.filter(course => course.category === categoryName);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Explore Our <span className="text-primary">Course Categories</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Browse through our comprehensive catalog of professional training courses organized by industry and specialization.
            </p>
            
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pt-5">
        <BreadcrumbTrail items={[{ label: "Courses", path: "/training" }, { label: "Categories" }]} />
      </div>

      {/* Category Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredCategories.map((category) => {
            const courses = getCoursesByCategory(categoryNameMap[category.id]);
            const CategoryIcon = category.icon;
            
            return (
              <div key={category.id} id={category.id} className="mb-16 scroll-mt-24">
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 p-5 sm:p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl ${category.bgColor} flex items-center justify-center`}>
                      <CategoryIcon className={`w-7 h-7 ${category.textColor}`} />
                    </div>
                    <div>
                      <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-bold uppercase tracking-wide text-[#0B1F3A] mb-3">
                        {category.name}
                      </h2>
                      <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#333333] max-w-xl">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <Link 
                    to={`/training?category=${encodeURIComponent(categoryNameMap[category.id])}`}
                    className="mt-4 md:mt-0 inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    View All Courses
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Courses Grid */}
                {courses.length > 0 ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                      {courses.slice(0, PREVIEW_COURSE_LIMIT).map((course) => (
                        <CourseCard key={course.id} course={course} />
                      ))}
                    </div>
                    {courses.length > PREVIEW_COURSE_LIMIT && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        Showing {PREVIEW_COURSE_LIMIT} of {courses.length} courses in this category.
                      </p>
                    )}
                  </>
                ) : (
                  <div className="text-center py-12 bg-muted/30 rounded-xl">
                    <p className="text-muted-foreground">No courses available in this category yet.</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our complete training catalog with over 100+ courses across 38+ categories.
          </p>
          <Link 
            to="/training"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl hero-gradient text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Browse All Courses
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
