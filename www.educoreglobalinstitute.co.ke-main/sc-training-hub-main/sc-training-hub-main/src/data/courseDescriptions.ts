export interface CourseDescription {
  history: string;
  benefits: string[];
  description: string;
  features: string[];
  outcomes: string[];
}

export const courseDescriptions: Record<string, CourseDescription> = {
  // Quality Assurance
  "Software Testing Fundamentals": {
    history: "Software testing emerged as a critical discipline in the 1950s when computing pioneers recognized that bugs could cause catastrophic failures. Today, with digital transformation accelerating across industries, quality assurance professionals are in unprecedented demand. This course was developed in partnership with leading QA practitioners to address the growing skills gap in Africa's tech sector.",
    benefits: [
      "Launch a rewarding career in one of tech's most stable and growing fields",
      "Master testing techniques used by top software companies worldwide",
      "Gain hands-on experience with real-world testing scenarios",
      "Increase your earning potential with industry-recognized skills",
      "Join a global community of 500,000+ QA professionals"
    ],
    description: "Transform your career with comprehensive software testing training. This intensive 5-day program equips you with the practical skills and theoretical knowledge needed to ensure software quality in today's fast-paced development environments.",
    features: [
      "Test planning and strategy development",
      "Manual testing techniques and methodologies",
      "Test case design and documentation",
      "Bug tracking and reporting best practices",
      "Agile testing integration",
      "Quality metrics and reporting"
    ],
    outcomes: [
      "Execute comprehensive test plans independently",
      "Identify and document software defects effectively",
      "Apply industry-standard testing methodologies",
      "Certificate of Completion"
    ]
  },
  "Automated Testing with Selenium": {
    history: "Selenium was created in 2004 by Jason Huggins at ThoughtWorks and has since become the world's most popular open-source automation framework. As organizations embrace DevOps and continuous integration, automated testing skills have become essential. This advanced course builds on testing fundamentals to prepare you for the future of quality assurance.",
    benefits: [
      "Command 30-50% higher salaries than manual testers",
      "Master the most widely-used automation framework globally",
      "Reduce testing time by up to 80% for your organization",
      "Position yourself for senior QA and test architect roles",
      "Learn skills applicable across web, mobile, and API testing"
    ],
    description: "Elevate your testing career with advanced automation skills. This hands-on program teaches you to build robust, scalable test automation frameworks using Selenium WebDriver, the industry standard for web application testing.",
    features: [
      "Selenium WebDriver architecture and setup",
      "Test automation framework design patterns",
      "Page Object Model implementation",
      "Cross-browser testing strategies",
      "Continuous integration with Jenkins",
      "Data-driven testing techniques"
    ],
    outcomes: [
      "Build complete automation frameworks from scratch",
      "Integrate automated tests into CI/CD pipelines",
      "Create maintainable and scalable test suites",
      "Certificate of Completion"
    ]
  },
  "Performance Testing Mastery": {
    history: "Performance testing gained prominence after high-profile website crashes cost companies billions in revenue and reputation. From the early days of simple load tests to today's sophisticated APM tools, performance engineering has evolved into a specialized discipline. This course prepares you to prevent the next costly outage.",
    benefits: [
      "Master skills commanding premium salaries in the market",
      "Prevent costly system failures before they impact users",
      "Become the go-to expert for critical production systems",
      "Learn tools used by Fortune 500 companies",
      "Open doors to specialized performance architect roles"
    ],
    description: "Master the art and science of performance testing. This advanced program teaches you to identify bottlenecks, optimize system performance, and ensure applications can handle real-world load conditions with confidence.",
    features: [
      "Performance testing fundamentals and metrics",
      "Load, stress, and endurance testing strategies",
      "JMeter and LoadRunner proficiency",
      "Performance monitoring and APM tools",
      "Bottleneck identification and analysis",
      "Performance optimization techniques"
    ],
    outcomes: [
      "Design and execute comprehensive performance tests",
      "Analyze results and identify performance issues",
      "Recommend and validate performance improvements",
      "Certificate of Completion"
    ]
  },

  // Governance and Ethics
  "Corporate Governance Essentials": {
    history: "Corporate governance frameworks evolved significantly following major scandals like Enron and WorldCom in the early 2000s. The Sarbanes-Oxley Act, King Reports, and global governance codes transformed how organizations operate. Today, strong governance is not just compliance—it's a competitive advantage that attracts investors and builds stakeholder trust.",
    benefits: [
      "Enhance your organization's reputation and stakeholder confidence",
      "Reduce legal and regulatory risks significantly",
      "Attract quality investors seeking well-governed companies",
      "Advance to board-level and executive positions",
      "Make decisions that balance profit with responsibility"
    ],
    description: "Build the foundation for ethical and effective organizational leadership. This comprehensive program covers the principles, frameworks, and practices that define world-class corporate governance in the modern business environment.",
    features: [
      "Corporate governance frameworks and standards",
      "Board composition and effectiveness",
      "Stakeholder management strategies",
      "Risk oversight and internal controls",
      "Executive compensation governance",
      "ESG integration in governance"
    ],
    outcomes: [
      "Implement effective governance frameworks",
      "Strengthen board and management accountability",
      "Navigate regulatory compliance requirements",
      "Certificate of Completion"
    ]
  },
  "Business Ethics & Compliance": {
    history: "Business ethics as a formal discipline emerged in the 1970s amid growing concerns about corporate responsibility. From environmental disasters to financial frauds, each scandal has reinforced the critical importance of ethical business practices. Today's organizations recognize that ethical culture is their most valuable asset.",
    benefits: [
      "Create a culture that attracts and retains top talent",
      "Protect your organization from costly scandals and fines",
      "Build trust with customers, partners, and regulators",
      "Enhance personal integrity and professional reputation",
      "Lead with confidence in complex ethical situations"
    ],
    description: "Navigate the complex landscape of business ethics and compliance with confidence. This program equips you with frameworks for ethical decision-making and tools for building a culture of integrity throughout your organization.",
    features: [
      "Ethical decision-making frameworks",
      "Compliance program design and implementation",
      "Whistleblower protection systems",
      "Conflict of interest management",
      "Global anti-corruption standards",
      "Ethics training and communication"
    ],
    outcomes: [
      "Design effective compliance programs",
      "Navigate complex ethical dilemmas",
      "Foster an ethical organizational culture",
      "Certificate of Completion"
    ]
  },
  "Anti-Corruption & Fraud Prevention": {
    history: "The fight against corruption intensified with the US Foreign Corrupt Practices Act (1977) and later the UK Bribery Act (2010). Organizations worldwide now face stringent anti-corruption requirements, with penalties reaching billions of dollars. This course arms you with tools to protect your organization and career.",
    benefits: [
      "Shield your organization from devastating penalties",
      "Detect fraud before it causes significant damage",
      "Build investor and regulator confidence",
      "Advance to senior compliance and audit roles",
      "Protect your professional reputation and career"
    ],
    description: "Master the strategies and tools to combat corruption and fraud in modern organizations. This intensive program covers detection, prevention, and investigation techniques used by leading compliance professionals worldwide.",
    features: [
      "Global anti-corruption regulations and standards",
      "Fraud risk assessment methodologies",
      "Investigation techniques and forensics",
      "Third-party due diligence processes",
      "Internal control design and testing",
      "Reporting and remediation strategies"
    ],
    outcomes: [
      "Implement robust anti-corruption controls",
      "Conduct effective fraud investigations",
      "Design third-party risk management programs",
      "Certificate of Completion"
    ]
  },

  // Strategic Planning
  "Strategic Management Masterclass": {
    history: "Strategic management evolved from military strategy to business application in the mid-20th century. Pioneers like Peter Drucker, Michael Porter, and Henry Mintzberg shaped the discipline. Today, rapid technological change and global competition demand leaders who can think strategically and execute decisively.",
    benefits: [
      "Lead transformational change in your organization",
      "Make decisions that create sustainable competitive advantage",
      "Accelerate your path to C-suite positions",
      "Navigate disruption and uncertainty with confidence",
      "Create value for all stakeholders"
    ],
    description: "Develop the strategic thinking capabilities that distinguish exceptional leaders. This masterclass equips you with frameworks, tools, and insights to formulate and execute winning strategies in dynamic business environments.",
    features: [
      "Strategic analysis frameworks (PESTEL, Porter's Five Forces)",
      "Competitive positioning and differentiation",
      "Strategy formulation methodologies",
      "Strategic resource allocation",
      "Change management and execution",
      "Digital transformation strategy"
    ],
    outcomes: [
      "Formulate comprehensive strategic plans",
      "Lead strategic initiatives effectively",
      "Create sustainable competitive advantage",
      "Certificate of Completion"
    ]
  },

  // Data Science
  "Data Science with Python": {
    history: "Data science emerged from statistics, computer science, and domain expertise convergence. Python became the leading language due to its versatility and powerful libraries like Pandas, NumPy, and Scikit-learn. Today, data scientists are among the most sought-after professionals, driving decisions in every industry.",
    benefits: [
      "Enter one of the highest-paying career fields globally",
      "Master the most popular programming language for data",
      "Solve real business problems with data-driven insights",
      "Work across industries from healthcare to finance",
      "Future-proof your career in the AI era"
    ],
    description: "Launch your data science journey with Python, the world's most popular programming language for data analysis. This comprehensive program takes you from fundamentals to advanced techniques used by leading data scientists.",
    features: [
      "Python programming for data analysis",
      "Data manipulation with Pandas and NumPy",
      "Statistical analysis and hypothesis testing",
      "Data visualization with Matplotlib and Seaborn",
      "Machine learning fundamentals with Scikit-learn",
      "Real-world data science projects"
    ],
    outcomes: [
      "Analyze complex datasets independently",
      "Build predictive models for business problems",
      "Communicate insights effectively to stakeholders",
      "Certificate of Completion"
    ]
  },
  "Machine Learning Fundamentals": {
    history: "Machine learning, a subset of AI, has roots in the 1950s but exploded in the 2010s with big data and computing power advances. From spam filters to self-driving cars, ML powers modern technology. Understanding ML is no longer optional for technology professionals—it's essential.",
    benefits: [
      "Position yourself at the forefront of technological innovation",
      "Command premium salaries in a high-demand field",
      "Build AI solutions that transform businesses",
      "Understand the technology shaping our future",
      "Transition into specialized AI roles"
    ],
    description: "Master the algorithms and techniques that power artificial intelligence. This program provides a solid foundation in machine learning concepts, enabling you to build intelligent systems that learn from data.",
    features: [
      "Supervised learning algorithms",
      "Unsupervised learning techniques",
      "Model evaluation and validation",
      "Feature engineering and selection",
      "Ensemble methods and boosting",
      "Neural network fundamentals"
    ],
    outcomes: [
      "Build and deploy machine learning models",
      "Select appropriate algorithms for problems",
      "Evaluate and improve model performance",
      "Certificate of Completion"
    ]
  },
  "Deep Learning with TensorFlow": {
    history: "Deep learning revolutionized AI with breakthroughs in image recognition, natural language processing, and game playing. TensorFlow, released by Google in 2015, democratized deep learning development. Today, deep learning powers voice assistants, medical diagnostics, and autonomous vehicles.",
    benefits: [
      "Master the technology behind AI breakthroughs",
      "Work with Google's industry-leading framework",
      "Build systems that see, hear, and understand",
      "Access cutting-edge research and techniques",
      "Lead AI initiatives in any organization"
    ],
    description: "Unlock the power of deep learning with TensorFlow, Google's open-source machine learning framework. This advanced program teaches you to build neural networks that solve complex problems in vision, language, and beyond.",
    features: [
      "Neural network architecture design",
      "TensorFlow and Keras fundamentals",
      "Convolutional neural networks for vision",
      "Recurrent networks for sequences",
      "Transfer learning and fine-tuning",
      "Model deployment and optimization"
    ],
    outcomes: [
      "Build and train deep neural networks",
      "Apply CNNs and RNNs to real problems",
      "Deploy models for production use",
      "Certificate of Completion"
    ]
  },

  // Project Management
  "Project Management Professional (PMP)": {
    history: "The Project Management Institute (PMI) was founded in 1969, and the PMP certification launched in 1984. Today, it's the world's most recognized project management credential, held by over 1 million professionals. PMP-certified managers earn 25% more than non-certified peers on average.",
    benefits: [
      "Earn a globally recognized credential valued by employers",
      "Increase earning potential by an average of 25%",
      "Access exclusive PMI resources and network",
      "Lead complex projects with proven methodologies",
      "Fast-track your career to senior management"
    ],
    description: "Prepare for the world's most respected project management certification. This intensive program covers the PMBOK Guide and equips you with the knowledge, skills, and exam strategies to pass the PMP exam on your first attempt.",
    features: [
      "Project initiation and planning processes",
      "Scope, schedule, and cost management",
      "Quality and resource management",
      "Risk and stakeholder management",
      "Agile and hybrid methodologies",
      "Comprehensive exam preparation"
    ],
    outcomes: [
      "Pass the PMP certification exam",
      "Apply PMI best practices in projects",
      "Lead projects across industries confidently",
      "PMP Professional Certificate"
    ]
  },
  "Agile & Scrum Mastery": {
    history: "The Agile Manifesto was created in 2001 by software developers seeking alternatives to heavyweight methodologies. Scrum, created by Jeff Sutherland and Ken Schwaber, became the most popular Agile framework. Today, 71% of organizations use Agile approaches, extending far beyond software development.",
    benefits: [
      "Master the methodology used by 71% of organizations",
      "Deliver projects faster with higher quality",
      "Improve team collaboration and morale",
      "Adapt quickly to changing requirements",
      "Lead digital transformation initiatives"
    ],
    description: "Transform how your teams deliver value with Agile and Scrum. This comprehensive program teaches you to implement Agile practices that accelerate delivery, improve quality, and increase stakeholder satisfaction.",
    features: [
      "Agile principles and mindset",
      "Scrum roles, events, and artifacts",
      "Sprint planning and execution",
      "Backlog management and refinement",
      "Agile metrics and improvement",
      "Scaling Agile in organizations"
    ],
    outcomes: [
      "Lead Scrum teams effectively",
      "Implement Agile transformations",
      "Deliver value incrementally",
      "Certificate of Completion"
    ]
  },
  "PRINCE2 Certification Prep": {
    history: "PRINCE2 (Projects IN Controlled Environments) was developed by the UK government in 1989 and has become a global standard. It's mandatory for UK government projects and widely adopted across Europe, Australia, and Africa. PRINCE2 provides a structured approach that complements agile methods.",
    benefits: [
      "Gain a credential recognized in 150+ countries",
      "Access UK government and multinational projects",
      "Apply a proven methodology to any project type",
      "Demonstrate commitment to professional development",
      "Complement PMP or Agile credentials"
    ],
    description: "Master PRINCE2, the structured project management methodology trusted by governments and corporations worldwide. This program prepares you for certification while teaching practical application of PRINCE2 principles.",
    features: [
      "PRINCE2 principles and themes",
      "Project organization and governance",
      "Business case development",
      "Quality and risk management",
      "Change and configuration management",
      "Certification exam preparation"
    ],
    outcomes: [
      "Pass PRINCE2 certification exams",
      "Apply PRINCE2 to diverse projects",
      "Integrate with other methodologies",
      "PRINCE2 Professional Certificate"
    ]
  },

  // Information Technology
  "Full Stack Web Development": {
    history: "Web development has evolved from static HTML pages in the 1990s to complex applications rivaling desktop software. The full-stack developer role emerged as companies sought versatile developers who could handle both frontend and backend. Today, full-stack developers are among the most sought-after tech professionals globally.",
    benefits: [
      "Enter a field with 22% projected job growth",
      "Work remotely for companies worldwide",
      "Build any web application from concept to deployment",
      "Command competitive salaries averaging KES 150,000+ monthly",
      "Start your own tech ventures with complete skill sets"
    ],
    description: "Become a complete web developer capable of building modern applications from the ground up. This intensive program covers frontend, backend, and everything in between, preparing you for a rewarding career in tech.",
    features: [
      "HTML5, CSS3, and modern JavaScript",
      "React.js and frontend frameworks",
      "Node.js and Express backend development",
      "Database design with SQL and MongoDB",
      "REST API development",
      "Deployment and DevOps fundamentals"
    ],
    outcomes: [
      "Build complete web applications independently",
      "Create responsive and accessible interfaces",
      "Deploy applications to cloud platforms",
      "Certificate of Completion"
    ]
  },
  "Cloud Computing with AWS": {
    history: "Amazon Web Services launched in 2006, pioneering cloud computing as we know it. Today, AWS holds 32% of the cloud market, with millions of customers worldwide. Cloud skills have become essential, with 83% of enterprise workloads expected to be in the cloud by 2024.",
    benefits: [
      "Master the world's leading cloud platform",
      "Access 33% of global cloud infrastructure",
      "Earn salaries 20-30% higher than non-cloud roles",
      "Work with cutting-edge technology",
      "Enable your organization's digital transformation"
    ],
    description: "Master Amazon Web Services, the world's most comprehensive cloud platform. This hands-on program teaches you to design, deploy, and manage scalable applications using AWS's extensive service portfolio.",
    features: [
      "AWS core services and architecture",
      "EC2, S3, RDS, and Lambda",
      "VPC and network design",
      "Security and IAM best practices",
      "Cost optimization strategies",
      "Hands-on labs and projects"
    ],
    outcomes: [
      "Design scalable cloud architectures",
      "Implement AWS security best practices",
      "Prepare for AWS certification exams",
      "Certificate of Completion"
    ]
  },
  "Mobile App Development": {
    history: "Mobile app development exploded with the iPhone's 2007 launch and Android's 2008 debut. The app economy now generates over $400 billion annually. Cross-platform frameworks like React Native and Flutter have revolutionized development, enabling faster delivery across iOS and Android.",
    benefits: [
      "Tap into the $400 billion app economy",
      "Reach billions of smartphone users globally",
      "Build skills for freelance or startup ventures",
      "Create solutions for Africa's mobile-first market",
      "Develop for the fastest-growing platform worldwide"
    ],
    description: "Create mobile applications for billions of users worldwide. This comprehensive program teaches you to build, test, and deploy mobile apps using modern frameworks and best practices.",
    features: [
      "Mobile development fundamentals",
      "React Native cross-platform development",
      "UI/UX design for mobile",
      "State management and data persistence",
      "API integration and authentication",
      "App store deployment"
    ],
    outcomes: [
      "Build cross-platform mobile applications",
      "Design intuitive mobile user experiences",
      "Deploy apps to iOS and Android stores",
      "Certificate of Completion"
    ]
  },

  // Cyber Security
  "Cybersecurity Fundamentals": {
    history: "Cybersecurity emerged from computer security in the 1970s and has grown into a critical discipline protecting trillions in digital assets. Cyber attacks cost the global economy over $6 trillion annually. The cybersecurity workforce gap exceeds 3 million professionals worldwide, creating unprecedented opportunities.",
    benefits: [
      "Enter a field with 0% unemployment rate",
      "Protect organizations from trillion-dollar threats",
      "Earn competitive salaries starting from KES 100,000+",
      "Access continuous career growth opportunities",
      "Make a real difference in organizational security"
    ],
    description: "Build a strong foundation in cybersecurity, one of the fastest-growing and most critical technology fields. This program prepares you to protect organizations from evolving cyber threats.",
    features: [
      "Security fundamentals and CIA triad",
      "Network security basics",
      "Threat identification and assessment",
      "Security tools and technologies",
      "Incident response introduction",
      "Security best practices"
    ],
    outcomes: [
      "Identify and assess security threats",
      "Implement basic security controls",
      "Respond to security incidents",
      "Certificate of Completion"
    ]
  },
  "Ethical Hacking & Penetration Testing": {
    history: "Ethical hacking formalized in the 1990s as organizations recognized the need to test defenses using attacker techniques. The Certified Ethical Hacker (CEH) certification launched in 2003. Today, ethical hackers are essential to security programs, with penetration testing mandated by regulations like PCI-DSS.",
    benefits: [
      "Learn offensive skills for defensive purposes",
      "Command premium salaries in a specialized field",
      "Think like an attacker to defend better",
      "Access exciting and varied work",
      "Contribute to global cybersecurity"
    ],
    description: "Master the art of ethical hacking to protect organizations from malicious attackers. This advanced program teaches you to think like a hacker and conduct professional penetration tests.",
    features: [
      "Reconnaissance and footprinting",
      "Scanning and enumeration",
      "Exploitation techniques",
      "Web application hacking",
      "Wireless network attacks",
      "Reporting and documentation"
    ],
    outcomes: [
      "Conduct professional penetration tests",
      "Identify and exploit vulnerabilities",
      "Write professional security reports",
      "Certificate of Completion"
    ]
  },
  "Network Security": {
    history: "Network security evolved alongside computer networking, with early firewalls appearing in the late 1980s. As networks grew more complex and interconnected, security became paramount. Today, with hybrid work and cloud adoption, network security is more critical—and challenging—than ever.",
    benefits: [
      "Protect the foundation of organizational IT",
      "Master skills essential to every organization",
      "Work with cutting-edge security technologies",
      "Build expertise for senior security roles",
      "Ensure business continuity and trust"
    ],
    description: "Master the techniques and technologies that protect organizational networks from threats. This program covers everything from network architecture security to advanced threat detection and response.",
    features: [
      "Network security architecture",
      "Firewall and IDS/IPS configuration",
      "VPN implementation",
      "Network monitoring and analysis",
      "Wireless security",
      "Zero trust network design"
    ],
    outcomes: [
      "Design secure network architectures",
      "Implement and manage security tools",
      "Detect and respond to network threats",
      "Certificate of Completion"
    ]
  },

  // Data Analytics
  "Data Analytics with Power BI": {
    history: "Power BI launched in 2014 as Microsoft's answer to self-service analytics. It has grown to become a market leader with millions of users worldwide. As organizations drown in data, Power BI skills have become essential for turning information into actionable insights.",
    benefits: [
      "Master the most popular business intelligence tool",
      "Create stunning visualizations that drive decisions",
      "Increase your value to any organization",
      "Work with familiar Microsoft ecosystem",
      "Enable data-driven culture in your organization"
    ],
    description: "Transform data into actionable insights with Microsoft Power BI. This hands-on program teaches you to create compelling visualizations and dashboards that drive business decisions.",
    features: [
      "Power BI Desktop fundamentals",
      "Data connection and transformation",
      "DAX formulas and calculations",
      "Visualization best practices",
      "Dashboard design and publishing",
      "Power BI Service and sharing"
    ],
    outcomes: [
      "Create interactive reports and dashboards",
      "Connect to diverse data sources",
      "Share insights across organizations",
      "Certificate of Completion"
    ]
  },
  "Advanced Excel for Analytics": {
    history: "Microsoft Excel, launched in 1985, remains the world's most used data analysis tool with over 1 billion users. Despite new technologies, Excel skills are consistently ranked among the most valuable by employers. Mastering advanced Excel separates professionals from amateurs.",
    benefits: [
      "Master the world's most-used analytical tool",
      "Boost productivity by up to 50%",
      "Stand out in any industry or role",
      "Solve complex problems efficiently",
      "Build foundation for other analytical tools"
    ],
    description: "Unlock the full power of Microsoft Excel for advanced data analysis. This program takes you beyond basic spreadsheets to master the analytical capabilities that power business decisions.",
    features: [
      "Advanced formulas and functions",
      "Pivot tables and pivot charts",
      "Data validation and protection",
      "Macros and VBA introduction",
      "Power Query for data transformation",
      "Statistical analysis tools"
    ],
    outcomes: [
      "Analyze complex datasets efficiently",
      "Automate repetitive tasks",
      "Create professional reports and dashboards",
      "Certificate of Completion"
    ]
  },
  "Statistical Analysis with R": {
    history: "R programming was created in 1993 at the University of Auckland and has become the language of choice for statisticians and data scientists. Its open-source nature and 18,000+ packages make it incredibly powerful. R skills are essential for advanced analytics and research.",
    benefits: [
      "Master the language of statistics and research",
      "Access 18,000+ specialized packages",
      "Perform analyses impossible in other tools",
      "Prepare for advanced data science roles",
      "Contribute to open-source communities"
    ],
    description: "Master statistical analysis with R, the powerful open-source programming language preferred by statisticians and researchers worldwide. This program covers statistical methods and their implementation in R.",
    features: [
      "R programming fundamentals",
      "Data manipulation with dplyr and tidyr",
      "Statistical testing and inference",
      "Regression analysis and modeling",
      "Time series analysis",
      "Visualization with ggplot2"
    ],
    outcomes: [
      "Perform advanced statistical analyses",
      "Build predictive models in R",
      "Create publication-quality visualizations",
      "Certificate of Completion"
    ]
  },

  // Leadership
  "Executive Leadership Program": {
    history: "Executive development emerged in the mid-20th century at institutions like Harvard Business School. Today's leaders face unprecedented challenges: digital disruption, global competition, and changing workforce expectations. This program synthesizes decades of leadership research with contemporary best practices.",
    benefits: [
      "Accelerate your path to the C-suite",
      "Lead organizations through transformational change",
      "Build executive presence and influence",
      "Develop strategic thinking capabilities",
      "Join an exclusive network of leaders"
    ],
    description: "Prepare for senior leadership with this comprehensive executive development program. Designed for emerging and current executives, this program develops the strategic thinking, leadership presence, and business acumen required at the top.",
    features: [
      "Strategic leadership and vision",
      "Executive decision-making",
      "Leading organizational change",
      "Building high-performing teams",
      "Executive communication",
      "Personal leadership brand"
    ],
    outcomes: [
      "Lead at the executive level",
      "Drive organizational transformation",
      "Develop and communicate vision",
      "Certificate of Completion"
    ]
  },
  "Team Leadership & Management": {
    history: "Team leadership principles evolved from military and industrial contexts to today's knowledge economy. Research by Google's Project Aristotle and others has revealed what makes teams effective. Modern team leadership balances performance with psychological safety and well-being.",
    benefits: [
      "Build and lead high-performing teams",
      "Increase team productivity and engagement",
      "Reduce turnover and increase retention",
      "Prepare for senior management roles",
      "Create positive workplace cultures"
    ],
    description: "Develop the skills to lead teams that deliver exceptional results. This program covers the art and science of team leadership, from building teams to managing performance and navigating challenges.",
    features: [
      "Team formation and development",
      "Motivation and engagement strategies",
      "Performance management",
      "Conflict resolution",
      "Delegation and empowerment",
      "Remote team leadership"
    ],
    outcomes: [
      "Lead diverse teams effectively",
      "Maximize team performance",
      "Navigate team challenges confidently",
      "Certificate of Completion"
    ]
  },
  "Strategic Leadership": {
    history: "Strategic leadership emerged as organizations recognized that strategy execution requires more than planning—it requires leaders who can align people, resources, and culture toward strategic goals. Today's strategic leaders must balance long-term vision with short-term results in volatile environments.",
    benefits: [
      "Shape organizational direction and success",
      "Align teams with strategic objectives",
      "Navigate complexity and ambiguity",
      "Prepare for C-suite responsibilities",
      "Create lasting organizational impact"
    ],
    description: "Master the intersection of strategy and leadership. This advanced program develops your ability to formulate strategy, align organizations, and lead execution in complex and changing environments.",
    features: [
      "Strategic thinking and analysis",
      "Vision development and communication",
      "Organizational alignment",
      "Strategic decision-making",
      "Change leadership",
      "Innovation and disruption"
    ],
    outcomes: [
      "Develop and communicate strategic vision",
      "Align organizations for strategy execution",
      "Lead in complex environments",
      "Certificate of Completion"
    ]
  },

  // Marketing
  "Digital Marketing Mastery": {
    history: "Digital marketing emerged with the internet's commercialization in the 1990s. Today, digital ad spending exceeds traditional media globally. From search engines to social media, digital channels offer unprecedented targeting and measurement capabilities. Every organization needs digital marketing expertise.",
    benefits: [
      "Master the channels that reach billions",
      "Deliver measurable marketing results",
      "Launch and grow your own ventures",
      "Access high-demand career opportunities",
      "Stay relevant in an evolving field"
    ],
    description: "Master the complete digital marketing toolkit used by top brands worldwide. This comprehensive program covers strategy, channels, and analytics to help you drive real business results in the digital age.",
    features: [
      "Digital marketing strategy",
      "Search engine optimization (SEO)",
      "Pay-per-click advertising (PPC)",
      "Social media marketing",
      "Content marketing",
      "Analytics and optimization"
    ],
    outcomes: [
      "Create comprehensive digital strategies",
      "Execute across digital channels",
      "Measure and optimize performance",
      "Certificate of Completion"
    ]
  },

  // Finance & Accounting
  "CPA Professional Certification": {
    history: "The Certified Public Accountant credential dates back to 1896 in the United States. CPA remains the gold standard for accounting professionals, with stringent requirements ensuring competence. In East Africa, CPA qualifications open doors to the most prestigious finance roles.",
    benefits: [
      "Earn the most respected accounting credential",
      "Access senior positions in finance and audit",
      "Increase earning potential by 40%+ on average",
      "Demonstrate commitment to professional excellence",
      "Join an elite global network of professionals"
    ],
    description: "Prepare comprehensively for the Certified Public Accountant examination. This intensive program covers all CPA exam domains with expert instruction and proven exam preparation strategies.",
    features: [
      "Financial Accounting and Reporting",
      "Auditing and Attestation",
      "Regulation and Business Law",
      "Business Environment and Concepts",
      "Ethics and Professional Standards",
      "Exam strategies and practice tests"
    ],
    outcomes: [
      "Pass the CPA examination",
      "Apply accounting standards confidently",
      "Conduct professional audits",
      "CPA Professional Certificate"
    ]
  },

  // Human Resource
  "HR Management Fundamentals": {
    history: "Human Resource Management evolved from personnel administration in the early 20th century to a strategic business function. Today, HR plays a critical role in organizational success through talent management, culture development, and employee experience. Strategic HR is essential for competitive advantage.",
    benefits: [
      "Enter a rewarding people-focused career",
      "Impact organizational success directly",
      "Work across all industries and sectors",
      "Access continuous career advancement",
      "Make a difference in people's lives"
    ],
    description: "Build a solid foundation in human resource management. This comprehensive program covers the core functions, practices, and strategic role of HR in modern organizations.",
    features: [
      "HR strategy and planning",
      "Recruitment and selection",
      "Compensation and benefits",
      "Employee relations",
      "HR analytics and metrics",
      "Legal compliance"
    ],
    outcomes: [
      "Manage core HR functions",
      "Support organizational objectives",
      "Ensure employment law compliance",
      "Certificate of Completion"
    ]
  },
  "Talent Acquisition & Recruitment": {
    history: "Recruitment has transformed from newspaper ads and headhunters to sophisticated talent acquisition strategies using AI, employer branding, and candidate experience optimization. The war for talent intensifies as skills gaps widen. Effective recruitment is now a strategic differentiator.",
    benefits: [
      "Win the war for talent for your organization",
      "Reduce time-to-hire and cost-per-hire",
      "Build employer brands that attract top talent",
      "Access specialized HR career paths",
      "Impact organizational success directly"
    ],
    description: "Master the art and science of finding and attracting top talent. This program covers modern recruitment strategies, technologies, and best practices to build exceptional teams.",
    features: [
      "Talent acquisition strategy",
      "Employer branding",
      "Sourcing and screening",
      "Interview techniques",
      "Recruitment technology",
      "Candidate experience"
    ],
    outcomes: [
      "Design effective recruitment strategies",
      "Attract and select top talent",
      "Measure recruitment effectiveness",
      "Certificate of Completion"
    ]
  },
  "Performance Management Systems": {
    history: "Performance management evolved from annual reviews to continuous feedback systems. Organizations like Adobe and GE famously abandoned traditional ratings for more dynamic approaches. Modern performance management focuses on development, engagement, and agility.",
    benefits: [
      "Drive organizational performance",
      "Develop and retain top performers",
      "Create fair and effective evaluation systems",
      "Advance to senior HR leadership roles",
      "Build high-performance cultures"
    ],
    description: "Design and implement performance management systems that drive results. This program covers the full spectrum from goal-setting to feedback, evaluation, and development.",
    features: [
      "Performance management strategy",
      "Goal-setting frameworks (OKRs, SMART)",
      "Continuous feedback systems",
      "Performance evaluation methods",
      "Development planning",
      "Performance technology"
    ],
    outcomes: [
      "Design effective performance systems",
      "Coach managers on performance",
      "Link performance to development",
      "Certificate of Completion"
    ]
  },

  // Soft Skills
  "Communication & Presentation Skills": {
    history: "Communication skills have always been essential for success, but the digital age has raised the bar. From virtual presentations to cross-cultural collaboration, today's professionals must communicate effectively across channels and contexts. Strong communicators advance faster and influence more.",
    benefits: [
      "Accelerate your career advancement",
      "Influence stakeholders at all levels",
      "Present ideas with confidence and impact",
      "Build stronger professional relationships",
      "Stand out in competitive environments"
    ],
    description: "Transform your ability to communicate and present with impact. This practical program develops the skills you need to convey ideas clearly, persuade effectively, and present confidently in any situation.",
    features: [
      "Communication fundamentals",
      "Presentation design and delivery",
      "Storytelling for business",
      "Virtual communication skills",
      "Executive presence",
      "Handling difficult conversations"
    ],
    outcomes: [
      "Present with confidence and impact",
      "Communicate clearly across contexts",
      "Influence through effective messaging",
      "Certificate of Completion"
    ]
  },
  "Emotional Intelligence at Work": {
    history: "Emotional intelligence (EQ) gained prominence with Daniel Goleman's 1995 book. Research shows EQ is more predictive of success than IQ for most roles. Leaders with high EQ build better teams, navigate challenges effectively, and create positive cultures.",
    benefits: [
      "Develop the skill most predictive of leadership success",
      "Build stronger professional relationships",
      "Navigate workplace challenges effectively",
      "Create positive team environments",
      "Enhance personal well-being and resilience"
    ],
    description: "Develop the emotional intelligence that distinguishes exceptional professionals and leaders. This program helps you understand and manage emotions—yours and others'—to build stronger relationships and achieve better results.",
    features: [
      "Self-awareness development",
      "Self-regulation techniques",
      "Empathy and social awareness",
      "Relationship management",
      "EQ in leadership",
      "Stress and resilience"
    ],
    outcomes: [
      "Enhance self-awareness and regulation",
      "Build stronger relationships",
      "Lead with emotional intelligence",
      "Certificate of Completion"
    ]
  },
  "Time Management & Productivity": {
    history: "Time management evolved from industrial efficiency to knowledge work productivity. With constant connectivity and information overload, managing attention has become as important as managing time. The most effective professionals master both to achieve exceptional results.",
    benefits: [
      "Accomplish more in less time",
      "Reduce stress and overwhelm",
      "Focus on high-impact activities",
      "Improve work-life balance",
      "Accelerate career progression"
    ],
    description: "Master the skills to accomplish more while reducing stress. This practical program teaches proven techniques for managing time, attention, and energy to achieve your most important goals.",
    features: [
      "Time management frameworks",
      "Prioritization techniques",
      "Focus and attention management",
      "Energy management",
      "Productivity tools and systems",
      "Overcoming procrastination"
    ],
    outcomes: [
      "Manage time and priorities effectively",
      "Increase productivity significantly",
      "Achieve goals consistently",
      "Certificate of Completion"
    ]
  },

  // PECB Certifications
  "PECB ISO 27001 Lead Implementer": {
    history: "ISO 27001 was first published in 2005, establishing the international standard for information security management. PECB became a leading certification body, accredited globally for ISO training and certification. This credential is recognized across 165+ countries.",
    benefits: [
      "Earn a globally recognized security credential",
      "Lead ISMS implementations for any organization",
      "Command premium consulting fees",
      "Access international career opportunities",
      "Contribute to organizational security posture"
    ],
    description: "Become a certified expert in implementing Information Security Management Systems based on ISO 27001. This PECB-accredited program prepares you to lead ISMS implementation projects and certification efforts.",
    features: [
      "ISO 27001 framework and requirements",
      "ISMS implementation methodology",
      "Risk assessment and treatment",
      "Security controls implementation",
      "Certification audit preparation",
      "PECB exam preparation"
    ],
    outcomes: [
      "Lead ISO 27001 implementations",
      "Conduct security risk assessments",
      "Prepare organizations for certification",
      "PECB Professional Certificate"
    ]
  },
  "PECB ISO 27001 Lead Auditor": {
    history: "ISO certification auditing is a specialized profession requiring thorough knowledge of standards and auditing techniques. PECB Lead Auditor certification is recognized by certification bodies worldwide, enabling professionals to conduct third-party audits.",
    benefits: [
      "Become a recognized certification auditor",
      "Access lucrative consulting opportunities",
      "Work with organizations globally",
      "Contribute to global security standards",
      "Build expertise in demand across industries"
    ],
    description: "Develop the expertise to audit Information Security Management Systems against ISO 27001 requirements. This PECB-accredited program prepares you to lead certification audits as an internal or external auditor.",
    features: [
      "Audit principles and methodology",
      "ISO 27001 interpretation for auditing",
      "Audit planning and execution",
      "Evidence gathering and evaluation",
      "Non-conformity reporting",
      "PECB exam preparation"
    ],
    outcomes: [
      "Lead ISO 27001 certification audits",
      "Evaluate ISMS effectiveness",
      "Report audit findings professionally",
      "PECB Professional Certificate"
    ]
  },

  // Cisco Certifications
  "Cisco CCNA (200-301)": {
    history: "Cisco certifications launched in 1998 and have become the gold standard for networking professionals. CCNA, the entry-level certification, validates essential networking skills. With networking underpinning all digital services, CCNA skills are more valuable than ever.",
    benefits: [
      "Earn the world's most recognized networking credential",
      "Access entry-level network engineering roles",
      "Build foundation for advanced certifications",
      "Increase earning potential by 25%+ on average",
      "Join a global community of certified professionals"
    ],
    description: "Prepare for the Cisco Certified Network Associate certification, the industry's most recognized networking credential. This comprehensive program covers networking fundamentals through hands-on labs and expert instruction.",
    features: [
      "Network fundamentals and models",
      "IP addressing and subnetting",
      "Routing and switching",
      "Network security basics",
      "Wireless networking",
      "Automation and programmability"
    ],
    outcomes: [
      "Pass the CCNA 200-301 exam",
      "Configure and troubleshoot networks",
      "Implement network security",
      "Cisco CCNA Professional Certificate"
    ]
  },
  "Cisco CCNP Enterprise Core": {
    history: "CCNP Enterprise validates advanced networking skills for enterprise environments. The certification tracks Cisco's evolution from traditional networking to software-defined architectures. CCNP professionals lead network infrastructure decisions in major organizations.",
    benefits: [
      "Advance to senior network engineering roles",
      "Master enterprise-grade technologies",
      "Lead network infrastructure projects",
      "Command salaries 50%+ above CCNA levels",
      "Prepare for architect-level positions"
    ],
    description: "Advance your networking career with CCNP Enterprise certification. This program covers enterprise networking at an advanced level, including architecture, virtualization, and automation.",
    features: [
      "Enterprise network architecture",
      "Advanced routing protocols",
      "Virtualization technologies",
      "SD-WAN and SD-Access",
      "Network assurance",
      "ENCOR exam preparation"
    ],
    outcomes: [
      "Design enterprise networks",
      "Implement advanced technologies",
      "Lead network projects",
      "Cisco CCNP Professional Certificate"
    ]
  },
  "Cisco CCNP Security": {
    history: "Network security became critical as organizations connected to the internet. Cisco's security certifications validate expertise in protecting network infrastructure. CCNP Security professionals are essential for organizations facing sophisticated threats.",
    benefits: [
      "Specialize in high-demand security skills",
      "Protect organizations from cyber threats",
      "Command premium security salaries",
      "Access senior security architect roles",
      "Combine networking and security expertise"
    ],
    description: "Specialize in network security with CCNP Security certification. This advanced program covers Cisco security technologies and prepares you to protect enterprise networks from evolving threats.",
    features: [
      "Security infrastructure",
      "Firewall and VPN technologies",
      "Identity and access management",
      "Threat detection and response",
      "Cloud security",
      "SCOR exam preparation"
    ],
    outcomes: [
      "Implement enterprise security",
      "Manage security infrastructure",
      "Respond to security incidents",
      "Cisco CCNP Security Professional Certificate"
    ]
  },

  // Forex Trading
  "Forex Trading Fundamentals": {
    history: "The modern forex market emerged after the Bretton Woods system ended in 1971, creating floating exchange rates. Today, forex is the world's largest financial market with $6+ trillion traded daily. This course provides essential knowledge for entering this dynamic market.",
    benefits: [
      "Access the world's largest financial market",
      "Learn income-generating skills for life",
      "Trade from anywhere with internet access",
      "Understand global economics practically",
      "Build foundation for advanced trading"
    ],
    description: "Begin your forex trading journey with comprehensive fundamentals. Expert trader Mr. Steven Patrick guides you through currency markets, analysis methods, and essential trading strategies.",
    features: [
      "Forex market structure",
      "Currency pair analysis",
      "Technical analysis basics",
      "Fundamental analysis introduction",
      "Trading platform mastery",
      "Risk management principles"
    ],
    outcomes: [
      "Understand forex market dynamics",
      "Execute basic trading strategies",
      "Manage trading risks effectively",
      "Certificate of Completion"
    ]
  },
  "Advanced Forex Technical Analysis": {
    history: "Technical analysis originated in Japanese rice trading in the 1700s and evolved through Charles Dow's theories. Today, sophisticated technical tools help traders identify opportunities in the forex market. This advanced course covers techniques used by professional traders.",
    benefits: [
      "Master techniques used by professional traders",
      "Identify high-probability trading setups",
      "Develop systematic trading approaches",
      "Reduce emotional trading decisions",
      "Build consistent trading results"
    ],
    description: "Elevate your trading with advanced technical analysis techniques. Expert Mr. Steven Patrick shares the analytical methods that professional traders use to identify high-probability trading opportunities.",
    features: [
      "Advanced chart patterns",
      "Fibonacci analysis",
      "Elliott Wave Theory",
      "Multiple timeframe analysis",
      "Custom indicator development",
      "Algorithmic signal generation"
    ],
    outcomes: [
      "Identify advanced trading setups",
      "Apply sophisticated technical tools",
      "Develop systematic trading methods",
      "Certificate of Completion"
    ]
  },
  "Forex Risk Management Strategies": {
    history: "Risk management separates successful traders from those who fail. Professional trading firms spend more on risk systems than trading strategies. This course shares institutional-level risk management techniques adapted for individual traders.",
    benefits: [
      "Protect your trading capital",
      "Trade with confidence and discipline",
      "Survive drawdowns and market volatility",
      "Build sustainable trading income",
      "Think like institutional traders"
    ],
    description: "Master the risk management strategies that protect trading capital and enable long-term success. Mr. Steven Patrick shares institutional-level techniques adapted for individual traders.",
    features: [
      "Position sizing methodologies",
      "Stop-loss placement strategies",
      "Portfolio risk management",
      "Drawdown management",
      "Risk-reward optimization",
      "Psychology of risk"
    ],
    outcomes: [
      "Implement professional risk management",
      "Protect capital effectively",
      "Optimize risk-reward ratios",
      "Certificate of Completion"
    ]
  },
  "Forex Price Action Mastery": {
    history: "Price action trading relies on pure chart reading without indicators, a technique used since the earliest days of trading. Many institutional traders prefer price action for its simplicity and effectiveness. This course teaches the art of reading market intention through price.",
    benefits: [
      "Trade without relying on lagging indicators",
      "Read market structure like professionals",
      "Apply across any market and timeframe",
      "Develop intuitive market understanding",
      "Simplify your trading approach"
    ],
    description: "Master the art of trading pure price action without indicators. Mr. Steven Patrick teaches the techniques used by institutional traders to read market structure and identify high-probability entries.",
    features: [
      "Candlestick pattern mastery",
      "Support and resistance trading",
      "Trend analysis and confirmation",
      "Breakout and reversal strategies",
      "Order flow concepts",
      "Market structure analysis"
    ],
    outcomes: [
      "Trade using pure price action",
      "Read market structure accurately",
      "Identify high-probability entries",
      "Certificate of Completion"
    ]
  },

  // Supply Chain
  "Supply Chain Management": {
    history: "Supply chain management emerged in the 1980s as companies recognized the strategic importance of integrating suppliers, manufacturers, and distributors. COVID-19 highlighted supply chain vulnerabilities globally, increasing demand for supply chain professionals.",
    benefits: [
      "Master skills in high demand post-COVID",
      "Impact organizational efficiency and costs",
      "Work across industries and geographies",
      "Access leadership roles in operations",
      "Build resilient business operations"
    ],
    description: "Master the end-to-end supply chain operations that drive business success. This comprehensive program covers planning, sourcing, manufacturing, and delivery to build efficient supply networks.",
    features: [
      "Supply chain strategy and design",
      "Demand planning and forecasting",
      "Supplier relationship management",
      "Inventory optimization",
      "Logistics and distribution",
      "Supply chain technology"
    ],
    outcomes: [
      "Design efficient supply chains",
      "Optimize inventory and logistics",
      "Build supplier relationships",
      "Certificate of Completion"
    ]
  },
  "Procurement & Sourcing": {
    history: "Strategic procurement evolved from transactional purchasing to a value-creating function. Modern procurement professionals drive cost savings, manage risks, and enable innovation through supplier partnerships. The role has never been more strategic or valued.",
    benefits: [
      "Drive significant cost savings",
      "Build strategic supplier partnerships",
      "Manage supply risks effectively",
      "Access growing procurement career paths",
      "Impact organizational success directly"
    ],
    description: "Develop strategic procurement skills that drive value beyond cost savings. This program covers the complete sourcing lifecycle from strategy to supplier management and performance optimization.",
    features: [
      "Procurement strategy",
      "Strategic sourcing process",
      "Supplier evaluation and selection",
      "Contract negotiation",
      "Supplier relationship management",
      "E-procurement systems"
    ],
    outcomes: [
      "Execute strategic sourcing",
      "Negotiate effective contracts",
      "Manage supplier performance",
      "Certificate of Completion"
    ]
  },

  // Business Intelligence
  "BI Tools & Dashboards": {
    history: "Business intelligence evolved from executive information systems in the 1980s to today's self-service analytics. Modern BI tools democratize data, enabling anyone to create insights. Organizations investing in BI outperform competitors by significant margins.",
    benefits: [
      "Transform data into competitive advantage",
      "Create insights accessible to all stakeholders",
      "Drive data-informed decisions",
      "Build in-demand analytical skills",
      "Add value across any organization"
    ],
    description: "Master the business intelligence tools that transform data into actionable insights. This program covers leading BI platforms and teaches you to create dashboards that drive business decisions.",
    features: [
      "BI platform fundamentals",
      "Data modeling for BI",
      "Dashboard design principles",
      "Self-service analytics",
      "Report automation",
      "BI governance"
    ],
    outcomes: [
      "Build effective BI solutions",
      "Design impactful dashboards",
      "Enable self-service analytics",
      "Certificate of Completion"
    ]
  },
  "Data Visualization Mastery": {
    history: "Data visualization dates back centuries but gained new importance with the data explosion. Edward Tufte and Stephen Few established principles for effective visualization. Today, compelling visuals are essential for communicating insights and driving action.",
    benefits: [
      "Communicate data stories compellingly",
      "Influence decisions through visualization",
      "Stand out with professional visuals",
      "Apply principles across any tool",
      "Bridge technical and business audiences"
    ],
    description: "Master the art and science of data visualization. This program teaches you to create compelling visual stories that communicate insights effectively and drive action.",
    features: [
      "Visualization principles and theory",
      "Chart selection and design",
      "Color and typography for data",
      "Interactive visualization",
      "Storytelling with data",
      "Visualization tools proficiency"
    ],
    outcomes: [
      "Create compelling visualizations",
      "Tell effective data stories",
      "Apply best practices consistently",
      "Certificate of Completion"
    ]
  },

  // Databases
  "SQL & Database Administration": {
    history: "SQL was developed at IBM in the 1970s and remains the standard language for database management. Despite NoSQL alternatives, SQL databases power most business applications. Database professionals are essential to every organization's data infrastructure.",
    benefits: [
      "Master the foundation of data management",
      "Access essential IT career paths",
      "Work with every organization's core systems",
      "Build foundation for data careers",
      "Ensure data availability and integrity"
    ],
    description: "Master SQL and database administration skills essential for managing organizational data. This comprehensive program covers database design, SQL programming, and administration best practices.",
    features: [
      "SQL programming fundamentals",
      "Advanced SQL queries",
      "Database design and normalization",
      "Performance tuning",
      "Backup and recovery",
      "Security administration"
    ],
    outcomes: [
      "Write complex SQL queries",
      "Design efficient databases",
      "Administer database systems",
      "Certificate of Completion"
    ]
  },
  "MongoDB & NoSQL Databases": {
    history: "NoSQL databases emerged in the 2000s to handle big data and unstructured information. MongoDB, launched in 2009, became the leading document database. As data grows more diverse, NoSQL skills complement traditional SQL expertise.",
    benefits: [
      "Master the leading NoSQL database",
      "Handle diverse data types effectively",
      "Build modern application backends",
      "Access growing job opportunities",
      "Complement SQL skills strategically"
    ],
    description: "Master MongoDB and NoSQL database concepts for modern application development. This program covers document databases, data modeling, and best practices for scalable applications.",
    features: [
      "NoSQL concepts and use cases",
      "MongoDB fundamentals",
      "Document data modeling",
      "CRUD operations and aggregation",
      "Indexing and performance",
      "Replication and sharding"
    ],
    outcomes: [
      "Design document databases",
      "Build MongoDB applications",
      "Optimize database performance",
      "Certificate of Completion"
    ]
  },
};

// Generate course descriptions for courses not explicitly defined
export function getCourseDescription(courseTitle: string): CourseDescription {
  if (courseDescriptions[courseTitle]) {
    return courseDescriptions[courseTitle];
  }
  
  // Return a dynamic default based on course category patterns
  return {
    history: `This course was developed in response to growing industry demand for professionals skilled in ${courseTitle.toLowerCase()}. Our curriculum is continuously updated to reflect the latest developments and best practices, ensuring you receive relevant, actionable knowledge that employers value.`,
    benefits: [
      "Gain practical skills immediately applicable in your career",
      "Learn from industry experts with real-world experience",
      "Access comprehensive course materials and resources",
      "Network with fellow professionals in your field",
      "Receive personalized feedback and mentorship"
    ],
    description: `Transform your career with our comprehensive ${courseTitle} training program. Designed for ambitious professionals, this intensive 5-day course combines theoretical foundations with hands-on practical application, preparing you to excel in today's competitive environment.`,
    features: [
      "Expert-led instruction with industry practitioners",
      "Hands-on exercises and real-world case studies",
      "Comprehensive course materials and resources",
      "Interactive learning sessions and group work",
      "Post-training support and resources",
      "Networking opportunities with peers"
    ],
    outcomes: [
      "Apply learned skills in real-world scenarios",
      "Demonstrate proficiency in key concepts",
      "Advance your career with new competencies",
      "Certificate of Completion"
    ]
  };
}
