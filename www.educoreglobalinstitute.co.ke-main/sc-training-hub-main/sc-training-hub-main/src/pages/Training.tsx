import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CourseCard } from "@/components/training/CourseCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Filter, ArrowLeft, Grid3X3, Layers } from "lucide-react";
import { buildEnhancedCourseCatalog } from "@/data/specializedCourses";
import { ensureMinimumCoursesPerCategory } from "@/data/courseCatalogUtils";
import { BreadcrumbTrail } from "@/components/navigation/BreadcrumbTrail";

const allCourses = [
  // Quality Assurance
  { id: "1", title: "Software Testing Fundamentals", category: "Quality Assurance", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop", rating: 4.8, students: 1560, level: "Intermediate" },
  { id: "2", title: "Automated Testing with Selenium", category: "Quality Assurance", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.7, students: 1340, level: "Advanced" },
  { id: "3", title: "Performance Testing Mastery", category: "Quality Assurance", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.9, students: 980, level: "Advanced" },

  // Governance and Ethics
  { id: "4", title: "Corporate Governance Essentials", category: "Governance and Ethics", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.8, students: 1450, level: "Intermediate" },
  { id: "5", title: "Business Ethics & Compliance", category: "Governance and Ethics", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=400&fit=crop", rating: 4.6, students: 1230, level: "Intermediate" },
  { id: "6", title: "Anti-Corruption & Fraud Prevention", category: "Governance and Ethics", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop", rating: 4.9, students: 890, level: "Advanced" },

  // Strategic Planning
  { id: "7", title: "Strategic Management Masterclass", category: "Strategic Planning", duration: "5 Days", price: 68000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.8, students: 1670, level: "Advanced" },
  { id: "8", title: "Business Strategy Development", category: "Strategic Planning", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.7, students: 1450, level: "Intermediate" },
  { id: "9", title: "Scenario Planning & Forecasting", category: "Strategic Planning", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.6, students: 1120, level: "Advanced" },

  // Data Science
  { id: "10", title: "Data Science with Python", category: "Data Science", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.9, students: 2340, level: "Intermediate" },
  { id: "11", title: "Machine Learning Fundamentals", category: "Data Science", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1980, level: "Intermediate" },
  { id: "12", title: "Deep Learning with TensorFlow", category: "Data Science", duration: "5 Days", price: 65000, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop", rating: 4.9, students: 1560, level: "Advanced" },

  // M&E (Monitoring & Evaluation)
  { id: "13", title: "M&E Framework Development", category: "M&E", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.7, students: 1340, level: "Intermediate" },
  { id: "14", title: "Results-Based Monitoring", category: "M&E", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.6, students: 1120, level: "Intermediate" },
  { id: "15", title: "Impact Evaluation Methods", category: "M&E", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop", rating: 4.8, students: 980, level: "Advanced" },

  // Water and Sanitation
  { id: "16", title: "Water Resource Management", category: "Water and Sanitation", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop", rating: 4.7, students: 890, level: "Intermediate" },
  { id: "17", title: "WASH Project Planning", category: "Water and Sanitation", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1504197832061-98356e3dcdcf?w=600&h=400&fit=crop", rating: 4.6, students: 750, level: "Intermediate" },

  // Project Management
  { id: "18", title: "Project Management Professional (PMP)", category: "Project Management", duration: "5 Days", price: 70000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.9, students: 2890, level: "Advanced" },
  { id: "19", title: "Agile & Scrum Mastery", category: "Project Management", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Intermediate" },
  { id: "20", title: "PRINCE2 Certification Prep", category: "Project Management", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.7, students: 1670, level: "Advanced" },

  // Agribusiness
  { id: "21", title: "Agricultural Value Chains", category: "Agribusiness", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop", rating: 4.6, students: 1120, level: "Intermediate" },
  { id: "22", title: "Agribusiness Finance", category: "Agribusiness", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&h=400&fit=crop", rating: 4.7, students: 980, level: "Advanced" },
  { id: "23", title: "Farm Business Management", category: "Agribusiness", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop", rating: 4.5, students: 850, level: "Intermediate" },

  // Agriculture
  { id: "24", title: "Modern Farming Techniques", category: "Agriculture", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&h=400&fit=crop", rating: 4.6, students: 1340, level: "Intermediate" },
  { id: "25", title: "Sustainable Agriculture Practices", category: "Agriculture", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop", rating: 4.7, students: 1120, level: "Intermediate" },
  { id: "26", title: "Crop Science & Production", category: "Agriculture", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop", rating: 4.5, students: 980, level: "Advanced" },

  // Soft Skills
  { id: "27", title: "Communication & Presentation Skills", category: "Soft Skills", duration: "5 Days", price: 38000, image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=600&h=400&fit=crop", rating: 4.8, students: 2890, level: "Intermediate" },
  { id: "28", title: "Emotional Intelligence at Work", category: "Soft Skills", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.7, students: 1670, level: "Intermediate" },
  { id: "29", title: "Time Management & Productivity", category: "Soft Skills", duration: "5 Days", price: 35000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.9, students: 2340, level: "Intermediate" },

  // Human Resource
  { id: "30", title: "HR Management Fundamentals", category: "Human Resource", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop", rating: 4.7, students: 1890, level: "Intermediate" },
  { id: "31", title: "Talent Acquisition & Recruitment", category: "Human Resource", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=600&h=400&fit=crop", rating: 4.6, students: 1450, level: "Intermediate" },
  { id: "32", title: "Performance Management Systems", category: "Human Resource", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.8, students: 1230, level: "Advanced" },

  // Health and Health Systems
  { id: "33", title: "Healthcare Management", category: "Healthcare", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop", rating: 4.8, students: 1120, level: "Advanced" },
  { id: "34", title: "Health Systems Strengthening", category: "Healthcare", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.7, students: 890, level: "Intermediate" },

  // Information Technology
  { id: "35", title: "Full Stack Web Development", category: "Information Technology", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop", rating: 4.9, students: 2890, level: "Intermediate" },
  { id: "36", title: "Cloud Computing with AWS", category: "Information Technology", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Advanced" },
  { id: "37", title: "Mobile App Development", category: "Information Technology", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop", rating: 4.7, students: 1980, level: "Intermediate" },

  // Real Estate
  { id: "38", title: "Real Estate Investment Analysis", category: "Real Estate", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop", rating: 4.7, students: 1340, level: "Advanced" },
  { id: "39", title: "Property Valuation Techniques", category: "Real Estate", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop", rating: 4.6, students: 1120, level: "Intermediate" },
  { id: "40", title: "Real Estate Development", category: "Real Estate", duration: "5 Days", price: 68000, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop", rating: 4.8, students: 980, level: "Advanced" },

  // Data Analytics
  { id: "41", title: "Data Analytics with Power BI", category: "Data Analytics", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.8, students: 2670, level: "Intermediate" },
  { id: "42", title: "Advanced Excel for Analytics", category: "Data Analytics", duration: "5 Days", price: 38000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.9, students: 3120, level: "Advanced" },
  { id: "43", title: "Statistical Analysis with R", category: "Data Analytics", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop", rating: 4.7, students: 1890, level: "Advanced" },

  // Business Intelligence
  { id: "44", title: "BI Tools & Dashboards", category: "Business Intelligence", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", rating: 4.8, students: 1780, level: "Intermediate" },
  { id: "45", title: "Data Visualization Mastery", category: "Business Intelligence", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop", rating: 4.7, students: 1560, level: "Advanced" },
  { id: "46", title: "Tableau for Business", category: "Business Intelligence", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.9, students: 1340, level: "Intermediate" },

  // Supply Chain
  { id: "47", title: "Supply Chain Management", category: "Supply Chain", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop", rating: 4.7, students: 1670, level: "Intermediate" },
  { id: "48", title: "Procurement & Sourcing", category: "Supply Chain", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop", rating: 4.6, students: 1340, level: "Intermediate" },
  { id: "49", title: "Inventory Management", category: "Supply Chain", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop", rating: 4.8, students: 1120, level: "Advanced" },

  // Databases
  { id: "50", title: "SQL & Database Administration", category: "Databases", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", rating: 4.8, students: 1890, level: "Intermediate" },
  { id: "51", title: "MongoDB & NoSQL Databases", category: "Databases", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.7, students: 1450, level: "Advanced" },
  { id: "52", title: "Database Design & Optimization", category: "Databases", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop", rating: 4.6, students: 1120, level: "Advanced" },

  // Humanitarian
  { id: "53", title: "Humanitarian Response", category: "Humanitarian", duration: "5 Days", price: 48000, image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop", rating: 4.8, students: 1340, level: "Intermediate" },
  { id: "54", title: "Emergency Management", category: "Humanitarian", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop", rating: 4.7, students: 1120, level: "Advanced" },
  { id: "55", title: "Disaster Risk Reduction", category: "Humanitarian", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop", rating: 4.9, students: 980, level: "Advanced" },

  // Business Management
  { id: "56", title: "Business Administration", category: "Business Management", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.7, students: 2120, level: "Intermediate" },
  { id: "57", title: "Operations Management", category: "Business Management", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.6, students: 1780, level: "Intermediate" },
  { id: "58", title: "Change Management", category: "Business Management", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.8, students: 1450, level: "Advanced" },

  // Leadership
  { id: "59", title: "Executive Leadership Program", category: "Leadership", duration: "5 Days", price: 75000, image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop", rating: 4.9, students: 1890, level: "Advanced" },
  { id: "60", title: "Team Leadership & Management", category: "Leadership", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.8, students: 2340, level: "Intermediate" },
  { id: "61", title: "Strategic Leadership", category: "Leadership", duration: "5 Days", price: 68000, image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop", rating: 4.7, students: 1560, level: "Advanced" },

  // Cyber Security
  { id: "66", title: "Cybersecurity Fundamentals", category: "Cyber Security", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", rating: 4.9, students: 2120, level: "Intermediate" },
  { id: "67", title: "Ethical Hacking & Penetration Testing", category: "Cyber Security", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1780, level: "Advanced" },
  { id: "68", title: "Network Security", category: "Cyber Security", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", rating: 4.7, students: 1450, level: "Advanced" },

  // Marketing
  { id: "74", title: "Digital Marketing Mastery", category: "Marketing", duration: "5 Days", price: 42000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.8, students: 2890, level: "Intermediate" },
  { id: "75", title: "Social Media Marketing", category: "Marketing", duration: "5 Days", price: 38000, image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop", rating: 4.7, students: 2340, level: "Intermediate" },
  { id: "76", title: "Content Marketing Strategy", category: "Marketing", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", rating: 4.6, students: 1780, level: "Advanced" },

  // Finance
  { id: "86", title: "Financial Management", category: "Finance", duration: "5 Days", price: 55000, image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop", rating: 4.8, students: 2120, level: "Intermediate" },
  { id: "87", title: "Investment Analysis", category: "Finance", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop", rating: 4.9, students: 1780, level: "Advanced" },
  { id: "88", title: "Financial Modeling in Excel", category: "Finance", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", rating: 4.7, students: 2340, level: "Advanced" },

  // Auditing
  { id: "89", title: "Internal Audit Fundamentals", category: "Auditing", duration: "5 Days", price: 52000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.7, students: 1340, level: "Intermediate" },
  { id: "90", title: "IT Audit & Assurance", category: "Auditing", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop", rating: 4.8, students: 1120, level: "Advanced" },
  { id: "91", title: "Forensic Auditing", category: "Auditing", duration: "5 Days", price: 62000, image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop", rating: 4.9, students: 890, level: "Advanced" },

  // PECB Certification
  { id: "109", title: "PECB ISO 27001 Lead Implementer", category: "PECB Certification", duration: "5 Days", price: 120000, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop", rating: 4.9, students: 890, level: "Advanced" },
  { id: "110", title: "PECB ISO 27001 Lead Auditor", category: "PECB Certification", duration: "5 Days", price: 120000, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", rating: 4.9, students: 780, level: "Advanced" },
  { id: "111", title: "PECB ISO 9001 Lead Implementer", category: "PECB Certification", duration: "5 Days", price: 110000, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop", rating: 4.8, students: 920, level: "Advanced" },

  // Cisco Certification
  { id: "117", title: "Cisco CCNA (200-301)", category: "Cisco Certification", duration: "5 Days", price: 95000, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", rating: 4.9, students: 2340, level: "Intermediate" },
  { id: "118", title: "Cisco CCNP Enterprise Core", category: "Cisco Certification", duration: "5 Days", price: 145000, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop", rating: 4.9, students: 1120, level: "Advanced" },
  { id: "119", title: "Cisco CCNP Security", category: "Cisco Certification", duration: "5 Days", price: 150000, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", rating: 4.8, students: 890, level: "Advanced" },

  // Forex Trading
  { id: "125", title: "Forex Trading Fundamentals", category: "Forex Trading", duration: "5 Days", price: 45000, image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop", rating: 4.8, students: 1890, level: "Intermediate" },
  { id: "126", title: "Advanced Forex Technical Analysis", category: "Forex Trading", duration: "5 Days", price: 65000, image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=600&h=400&fit=crop", rating: 4.9, students: 1450, level: "Advanced" },
  { id: "127", title: "Forex Risk Management Strategies", category: "Forex Trading", duration: "5 Days", price: 58000, image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&h=400&fit=crop", rating: 4.8, students: 1120, level: "Advanced" },
];

// Category definitions with icons and descriptions
const categoryData: Record<string, { name: string; description: string; icon: string; image: string }> = {
  "Quality Assurance": { name: "Quality Assurance", description: "Master software testing and quality control", icon: "🔍", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop" },
  "Governance and Ethics": { name: "Governance & Ethics", description: "Corporate governance and compliance training", icon: "⚖️", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop" },
  "Strategic Planning": { name: "Strategic Planning", description: "Business strategy and forecasting skills", icon: "📊", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop" },
  "Data Science": { name: "Data Science", description: "Python, ML, and deep learning expertise", icon: "🤖", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop" },
  "M&E": { name: "M&E", description: "Monitoring, evaluation, and impact assessment", icon: "📈", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop" },
  "Water and Sanitation": { name: "Water & Sanitation", description: "WASH project planning and management", icon: "💧", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop" },
  "Project Management": { name: "Project Management", description: "PMP, PRINCE2, and Agile certifications", icon: "📋", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop" },
  "Agribusiness": { name: "Agribusiness", description: "Agricultural value chains and finance", icon: "🌾", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop" },
  "Agriculture": { name: "Agriculture", description: "Modern farming and sustainable practices", icon: "🚜", image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=250&fit=crop" },
  "Soft Skills": { name: "Soft Skills", description: "Communication, leadership, and productivity", icon: "💬", image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=400&h=250&fit=crop" },
  "Human Resource": { name: "Human Resource", description: "HR management and talent acquisition", icon: "👥", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=250&fit=crop" },
  "Healthcare": { name: "Healthcare", description: "Healthcare management and systems", icon: "🏥", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop" },
  "Information Technology": { name: "Information Technology", description: "Web development, cloud, and mobile apps", icon: "💻", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop" },
  "Real Estate": { name: "Real Estate", description: "Investment analysis and property valuation", icon: "🏠", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop" },
  "Data Analytics": { name: "Data Analytics", description: "Power BI, Excel, and statistical analysis", icon: "📉", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop" },
  "Business Intelligence": { name: "Business Intelligence", description: "BI tools, dashboards, and visualization", icon: "📊", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop" },
  "Supply Chain": { name: "Supply Chain", description: "Procurement, logistics, and inventory", icon: "🚚", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=250&fit=crop" },
  "Databases": { name: "Databases", description: "SQL, NoSQL, and database administration", icon: "🗄️", image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop" },
  "Humanitarian": { name: "Humanitarian", description: "Emergency response and disaster management", icon: "🆘", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop" },
  "Business Management": { name: "Business Management", description: "Operations and change management", icon: "🏢", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop" },
  "Leadership": { name: "Leadership", description: "Executive and strategic leadership programs", icon: "👔", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop" },
  "Cyber Security": { name: "Cyber Security", description: "Ethical hacking and network security", icon: "🔐", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop" },
  "Marketing": { name: "Marketing", description: "Digital and social media marketing", icon: "📣", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop" },
  "Finance": { name: "Finance", description: "Financial management and modeling", icon: "💰", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop" },
  "Auditing": { name: "Auditing", description: "Internal, IT, and forensic auditing", icon: "📝", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop" },
  "PECB Certification": { name: "PECB Certification", description: "ISO lead implementer and auditor certifications", icon: "🏆", image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop" },
  "Cisco Certification": { name: "Cisco Certification", description: "CCNA, CCNP, and networking certifications", icon: "🌐", image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop" },
  "Forex Trading": { name: "Forex Trading", description: "Currency trading and technical analysis", icon: "💹", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop" },
  "Access Control": { name: "Access Control", description: "Access control, biometrics, and secure entry systems", icon: "AC", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop" },
  "Fibre Optic": { name: "Fibre Optic", description: "Fiber installation, splicing, and optical network deployment", icon: "FO", image: "https://images.unsplash.com/photo-1581092919535-7146ff1a5908?w=400&h=250&fit=crop" },
  "Advanced Telecommunication": { name: "Advanced Telecommunication", description: "4G/5G, RF, VoIP, and telecom infrastructure planning", icon: "AT", image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=400&h=250&fit=crop" },
};

const Training = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");
  
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const expandedCourses = useMemo(() => {
    const enhanced = buildEnhancedCourseCatalog(allCourses);
    return ensureMinimumCoursesPerCategory(enhanced, 20);
  }, []);
  const selectedCategoryInfo = selectedCategory ? categoryData[selectedCategory] : undefined;

  // Get unique categories from courses
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(expandedCourses.map(c => c.category))];
    return uniqueCategories.map(cat => ({
      name: cat,
      ...categoryData[cat],
      courseCount: expandedCourses.filter(c => c.category === cat).length,
    }));
  }, [expandedCourses]);

  // Filter courses by selected category and search
  const filteredCourses = useMemo(() => {
    let courses = selectedCategory 
      ? expandedCourses.filter(c => c.category === selectedCategory)
      : expandedCourses;
    
    if (search) {
      courses = courses.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    switch (sortBy) {
      case "price-low":
        courses.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        courses.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        courses.sort((a, b) => b.rating - a.rating);
        break;
      default:
        courses.sort((a, b) => b.students - a.students);
    }
    
    return courses;
  }, [expandedCourses, selectedCategory, search, sortBy]);

  const handleCategoryClick = (categoryName: string) => {
    setSearchParams({ category: categoryName });
    setSearch("");
  };

  const handleBackToCategories = () => {
    setSearchParams({});
    setSearch("");
  };

  return (
    <Layout>
      {/* Header */}
      <section className="relative hero-gradient py-16 lg:py-24 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover opacity-25 hidden md:block"
        >
          <source
            src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/60" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
            {selectedCategory ? selectedCategory : "Our Training Programs"}
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            {selectedCategory 
              ? `Explore our ${selectedCategory} courses and certifications`
              : "Select a category to explore our comprehensive catalog of professional courses"
            }
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pt-5">
        <BreadcrumbTrail
          items={
            selectedCategory
              ? [{ label: "Courses", path: "/training" }, { label: selectedCategory }]
              : [{ label: "Courses" }]
          }
        />
      </div>

      {selectedCategory && (
        <div className="container mx-auto px-4 mt-2 mb-6">
          <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-bold text-[#0B1F3A] uppercase tracking-wide mb-3">
              {selectedCategory}
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#333333] max-w-4xl">
              {selectedCategoryInfo?.description ||
                `Explore practical ${selectedCategory} programs designed for hands-on application, certification readiness, and career progression.`}
            </p>
          </div>
        </div>
      )}

      {/* Filters - Only show when viewing courses */}
      {selectedCategory && (
        <section className="py-4 sm:py-6 bg-card border-b border-border sticky top-16 lg:top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBackToCategories}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All Categories
                </Button>
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {!selectedCategory ? (
            // Categories Grid View
            <>
              <div className="flex items-center gap-3 mb-8">
                <Layers className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Course Categories</h2>
                <span className="text-muted-foreground">({categories.length} categories)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group text-left bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300"
                  >
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                      <div className="absolute bottom-2 left-2 text-xl sm:text-2xl">{cat.icon}</div>
                    </div>
                    <div className="p-2 sm:p-2.5">
                      <h3 className="font-semibold text-xs sm:text-sm group-hover:text-primary transition-colors line-clamp-1">
                        {categoryData[cat.name]?.name || cat.name}
                      </h3>
                      <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
                        {cat.description}
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-medium text-primary mt-0.5">
                        {cat.courseCount} course{cat.courseCount !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            // Courses Grid View (when category selected)
            <>
              <p className="text-muted-foreground mb-6">
                Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} in {selectedCategory}
              </p>
              
              {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                  {filteredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-xl text-muted-foreground">No courses found</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Try adjusting your search
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Training;
