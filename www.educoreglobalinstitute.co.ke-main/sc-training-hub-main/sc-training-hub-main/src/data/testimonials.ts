export interface Testimonial {
  id: string;
  studentName: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  courseCategory: string;
}

export const testimonials: Testimonial[] = [
  // Data Science Testimonials
  {
    id: "1",
    studentName: "Sarah Kimani",
    role: "Data Analyst",
    company: "Safaricom PLC",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    quote: "The Data Science with Python course transformed my career. Within 3 months of completing the training, I got promoted to Lead Data Analyst. The hands-on projects were incredibly valuable.",
    rating: 5,
    courseCategory: "Data Science",
  },
  {
    id: "2",
    studentName: "James Ochieng",
    role: "Machine Learning Engineer",
    company: "Andela",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    quote: "The Machine Learning Fundamentals course gave me the foundation I needed to transition from traditional software development to ML engineering. Highly recommended!",
    rating: 5,
    courseCategory: "Data Science",
  },
  
  // Cyber Security Testimonials
  {
    id: "3",
    studentName: "Patricia Wanjiku",
    role: "Security Analyst",
    company: "KCB Bank",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    quote: "After completing the Ethical Hacking course, I was able to identify critical vulnerabilities in our banking systems. This training literally saved our organization millions in potential breaches.",
    rating: 5,
    courseCategory: "Cyber Security",
  },
  {
    id: "4",
    studentName: "David Mutua",
    role: "IT Security Manager",
    company: "Equity Bank",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    quote: "The Cybersecurity Fundamentals course was comprehensive and practical. The trainers had real-world experience that made the content incredibly relevant.",
    rating: 5,
    courseCategory: "Cyber Security",
  },
  
  // Leadership Testimonials
  {
    id: "5",
    studentName: "Grace Akinyi",
    role: "Regional Director",
    company: "World Vision",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop",
    quote: "The Executive Leadership Program was a game-changer. The strategic frameworks and leadership tools I learned helped me lead our regional expansion successfully.",
    rating: 5,
    courseCategory: "Leadership",
  },
  {
    id: "6",
    studentName: "Michael Njoroge",
    role: "CEO",
    company: "TechStart Kenya",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    quote: "The Team Leadership course taught me how to build and motivate high-performing teams. Our productivity increased by 40% after implementing what I learned.",
    rating: 5,
    courseCategory: "Leadership",
  },
  
  // Project Management Testimonials
  {
    id: "7",
    studentName: "Amina Hassan",
    role: "Senior Project Manager",
    company: "USAID Kenya",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    quote: "I passed my PMP exam on the first attempt thanks to this course. The preparation was thorough and the exam strategies were exactly what I needed.",
    rating: 5,
    courseCategory: "Project Management",
  },
  {
    id: "8",
    studentName: "Peter Kamau",
    role: "Agile Coach",
    company: "IBM East Africa",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    quote: "The Agile & Scrum Mastery course was exactly what our team needed. We've successfully implemented Scrum and our delivery speed has doubled.",
    rating: 5,
    courseCategory: "Project Management",
  },
  
  // Data Analytics Testimonials
  {
    id: "9",
    studentName: "Lucy Mwangi",
    role: "Business Intelligence Analyst",
    company: "Britam Insurance",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    quote: "The Power BI course unlocked my ability to create stunning dashboards. I'm now the go-to person for data visualization in my organization.",
    rating: 5,
    courseCategory: "Data Analytics",
  },
  
  // Business Management Testimonials
  {
    id: "10",
    studentName: "John Otieno",
    role: "Operations Manager",
    company: "DHL Kenya",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    quote: "The Change Management course gave me tools to lead our digital transformation. We successfully migrated 500+ employees to new systems with minimal disruption.",
    rating: 5,
    courseCategory: "Business Management",
  },
  
  // Information Technology Testimonials
  {
    id: "11",
    studentName: "Faith Wairimu",
    role: "Full Stack Developer",
    company: "Twiga Foods",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop",
    quote: "The Full Stack Web Development course was intense but incredibly rewarding. I built my portfolio project during the training and got hired immediately after.",
    rating: 5,
    courseCategory: "Information Technology",
  },
  
  // Human Resource Testimonials
  {
    id: "12",
    studentName: "Anne Nyambura",
    role: "HR Director",
    company: "Unilever Kenya",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
    quote: "The HR Management course modernized our entire recruitment process. We've reduced time-to-hire by 50% and improved candidate quality significantly.",
    rating: 5,
    courseCategory: "Human Resource",
  },
  
  // Health Systems Testimonials
  {
    id: "13",
    studentName: "Dr. Robert Omondi",
    role: "Hospital Administrator",
    company: "Aga Khan Hospital",
    avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop",
    quote: "The Healthcare Management course gave me perspectives from global health systems. I've implemented several improvements that enhanced patient care quality.",
    rating: 5,
    courseCategory: "Health and Health Systems",
  },
  
  // Agriculture Testimonials
  {
    id: "14",
    studentName: "Joseph Kiprop",
    role: "Farm Manager",
    company: "Kakuzi PLC",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    quote: "The Modern Farming Techniques course introduced me to precision agriculture. Our crop yields increased by 35% in the first season after implementing what I learned.",
    rating: 5,
    courseCategory: "Agriculture",
  },
  
  // Humanitarian Testimonials
  {
    id: "15",
    studentName: "Mary Akoth",
    role: "Emergency Response Coordinator",
    company: "UNHCR",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    quote: "The Humanitarian Response course prepared me for real crisis situations. The simulation exercises were incredibly realistic and valuable for field work.",
    rating: 5,
    courseCategory: "Humanitarian",
  },
  
  // Generic/Default Testimonials
  {
    id: "16",
    studentName: "Samuel Kiprotich",
    role: "Manager",
    company: "Standard Chartered Bank",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    quote: "EduCore Global Institute delivers world-class training. The instructors are knowledgeable, the content is relevant, and the learning environment is excellent.",
    rating: 5,
    courseCategory: "General",
  },
  {
    id: "17",
    studentName: "Caroline Chebet",
    role: "Consultant",
    company: "KPMG East Africa",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    quote: "I've attended multiple courses at EduCore Global Institute and each one exceeded my expectations. The practical approach to learning sets them apart from other training providers.",
    rating: 5,
    courseCategory: "General",
  },
];

export function getTestimonialsForCategory(category: string): Testimonial[] {
  const categoryTestimonials = testimonials.filter(t => t.courseCategory === category);
  const generalTestimonials = testimonials.filter(t => t.courseCategory === "General");
  
  // Return category-specific testimonials, or general ones if none found
  return categoryTestimonials.length > 0 
    ? categoryTestimonials 
    : generalTestimonials;
}

export function getRandomTestimonials(count: number = 2): Testimonial[] {
  const shuffled = [...testimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}