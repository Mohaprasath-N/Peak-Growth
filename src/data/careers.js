(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.CareersData = [
    {
      id: "ai-engineer",
      title: "AI Engineer",
      domain: "Artificial Intelligence",
      emerging: true,
      workStyle: "Technical",
      summary: "Designs, trains, and deploys machine learning and generative AI systems into real-world applications.",
      interestTags: ["artificial-intelligence", "machine-learning", "software-dev", "math-logic", "research-innovation"],
      technicalSkills: ["Python", "Machine Learning", "Deep Learning", "Prompt Engineering", "SQL", "Git & GitHub"],
      softSkills: ["Problem Solving", "Research Reading", "Technical Communication"],
      qualifications: "B.Tech / B.Sc (CS, IT, Data Science) or strong self-taught portfolio with math & Python",
      learningDuration: "9–14 months (from beginner)",
      requiredCertifications: ["Google Machine Learning Crash Course / Coursera ML", "AWS / Azure AI Fundamentals"],
      progression: ["AI/ML Intern", "Junior AI Engineer", "ML Engineer", "Senior AI Architect"],
      relevantInternships: ["AI/ML Research Intern", "Applied GenAI Developer Intern"],
      skillLevels: {
        beginner: [
          { id: "ai-b1", name: "Python Programming Foundations", hours: 25 },
          { id: "ai-b2", name: "Linear Algebra & Probability Basics", hours: 20 },
          { id: "ai-b3", name: "Git, GitHub & Jupyter Notebooks", hours: 10 }
        ],
        intermediate: [
          { id: "ai-i1", name: "Supervised & Unsupervised ML (scikit-learn)", hours: 35 },
          { id: "ai-i2", name: "Data Wrangling with Pandas & NumPy", hours: 22 },
          { id: "ai-i3", name: "APIs & FastAPI / Flask Serving", hours: 18 }
        ],
        advanced: [
          { id: "ai-a1", name: "Deep Learning (PyTorch / TensorFlow)", hours: 40 },
          { id: "ai-a2", name: "LLM Prompting, RAG & Evaluation", hours: 30 },
          { id: "ai-a3", name: "Model Deployment & MLOps Basics", hours: 25 }
        ]
      },
      projects: [
        { id: "ai-p1", title: "Student Career Q&A Chatbot with Retrieval", difficulty: "Intermediate" },
        { id: "ai-p2", title: "Exam Score & Study Habit Predictor", difficulty: "Beginner" },
        { id: "ai-p3", title: "Image Classifier Web App with Live Upload", difficulty: "Advanced" }
      ],
      exercises: [
        "Implement linear regression from scratch in NumPy",
        "Clean a messy CSV dataset with missing values and outliers",
        "Build a REST API endpoint returning model predictions"
      ]
    },
    {
      id: "software-engineer",
      title: "Software Engineer",
      domain: "Software Engineering",
      emerging: false,
      workStyle: "Technical",
      summary: "Builds reliable web, mobile, and backend software products used by millions of users.",
      interestTags: ["software-dev", "cloud-computing", "game-dev", "math-logic", "artificial-intelligence"],
      technicalSkills: ["JavaScript", "HTML & CSS", "React", "Python", "SQL", "Data Structures & Algorithms", "Git & GitHub"],
      softSkills: ["Team Collaboration", "Debugging Mindset", "System Thinking"],
      qualifications: "Any Diploma / B.Tech / BCA / B.Sc CS or equivalent coding portfolio",
      learningDuration: "6–12 months",
      requiredCertifications: ["freeCodeCamp Responsive Web & JS", "Meta / IBM Full-Stack Certificate (optional)"],
      progression: ["Software Intern", "Junior SDE", "Software Engineer II", "Tech Lead / Staff Engineer"],
      relevantInternships: ["Frontend Developer Intern", "Full-Stack Web Intern"],
      skillLevels: {
        beginner: [
          { id: "se-b1", name: "HTML5, CSS3 & Responsive Layouts", hours: 20 },
          { id: "se-b2", name: "JavaScript / Python Core Syntax", hours: 28 },
          { id: "se-b3", name: "Git Version Control & CLI", hours: 10 }
        ],
        intermediate: [
          { id: "se-i1", name: "React / Modern Frontend Components", hours: 34 },
          { id: "se-i2", name: "Databases (SQL) & REST APIs", hours: 28 },
          { id: "se-i3", name: "Data Structures & Problem Solving", hours: 40 }
        ],
        advanced: [
          { id: "se-a1", name: "Authentication, Security & Testing", hours: 24 },
          { id: "se-a2", name: "System Design & Caching Basics", hours: 24 },
          { id: "se-a3", name: "CI/CD & Cloud Deployment", hours: 18 }
        ]
      },
      projects: [
        { id: "se-p1", title: "Interactive Task & Study Tracker App", difficulty: "Beginner" },
        { id: "se-p2", title: "Full-Stack Campus Event Portal", difficulty: "Intermediate" },
        { id: "se-p3", title: "Real-Time Collaborative Notes Tool", difficulty: "Advanced" }
      ],
      exercises: [
        "Solve 30 array, string, and hash-map coding problems",
        "Build a accessible responsive form with validation",
        "Write unit tests for an API controller"
      ]
    },
    {
      id: "data-scientist",
      title: "Data Scientist",
      domain: "Data & Analytics",
      emerging: true,
      workStyle: "Analytical",
      summary: "Turns raw datasets into actionable insights, statistical forecasts, and business intelligence.",
      interestTags: ["data-science", "machine-learning", "math-logic", "trading-finance", "research-innovation"],
      technicalSkills: ["Python", "SQL", "Statistics & Probability", "Machine Learning", "Financial Modeling & Excel"],
      softSkills: ["Data Storytelling", "Critical Thinking", "Business Curiosity"],
      qualifications: "B.Sc / B.Tech / B.Com (Quantitative) / M.Sc in Data, Math, CS, or Economics",
      learningDuration: "7–11 months",
      requiredCertifications: ["Google Data Analytics Certificate", "NPTEL Python for Data Science"],
      progression: ["Data Analyst Intern", "Junior Data Analyst", "Data Scientist", "Lead Decision Scientist"],
      relevantInternships: ["Data Analytics Intern", "Business Intelligence Intern"],
      skillLevels: {
        beginner: [
          { id: "ds-b1", name: "Spreadsheets & Exploratory Analysis", hours: 18 },
          { id: "ds-b2", name: "SQL Queries & Joins", hours: 22 },
          { id: "ds-b3", name: "Descriptive Statistics & Probability", hours: 24 }
        ],
        intermediate: [
          { id: "ds-i1", name: "Python (Pandas, Matplotlib, Seaborn)", hours: 30 },
          { id: "ds-i2", name: "Hypothesis Testing & A/B Experiments", hours: 22 },
          { id: "ds-i3", name: "Dashboarding (Power BI / Looker Studio)", hours: 20 }
        ],
        advanced: [
          { id: "ds-a1", name: "Predictive Modeling & Feature Engineering", hours: 35 },
          { id: "ds-a2", name: "Time-Series Forecasting", hours: 24 },
          { id: "ds-a3", name: "Executive Data Storytelling", hours: 14 }
        ]
      },
      projects: [
        { id: "ds-p1", title: "Public Education & Scholarship Trend Dashboard", difficulty: "Beginner" },
        { id: "ds-p2", title: "Customer Churn Exploratory Analysis", difficulty: "Intermediate" },
        { id: "ds-p3", title: "Demand Forecasting Notebook & Report", difficulty: "Advanced" }
      ],
      exercises: [
        "Write 15 SQL window-function queries on sample sales data",
        "Run a t-test on two sample conversion cohorts",
        "Create a 3-chart executive insight deck"
      ]
    },
    {
      id: "cybersecurity-analyst",
      title: "Cybersecurity Analyst",
      domain: "Cybersecurity",
      emerging: true,
      workStyle: "Technical",
      summary: "Monitors networks, hunts vulnerabilities, and defends organizations against digital threats.",
      interestTags: ["cybersecurity", "cloud-computing", "software-dev", "electronics", "math-logic"],
      technicalSkills: ["Linux & Networking", "Cybersecurity Basics", "Python", "Cloud Fundamentals (AWS/Azure)"],
      softSkills: ["Attention to Detail", "Incident Calmness", "Ethical Judgment"],
      qualifications: "Diploma / B.Tech / BCA / B.Sc IT + hands-on labs (TryHackMe / Cisco NetAcad)",
      learningDuration: "7–12 months",
      requiredCertifications: ["Google Cybersecurity Certificate", "Cisco Introduction to Cybersecurity", "CompTIA Security+ (target)"],
      progression: ["SOC Intern", "SOC Analyst Tier 1", "Security Engineer", "Security Architect"],
      relevantInternships: ["Cybersecurity Operations Intern", "Vulnerability Assessment Intern"],
      skillLevels: {
        beginner: [
          { id: "cy-b1", name: "TCP/IP Networking & DNS Fundamentals", hours: 25 },
          { id: "cy-b2", name: "Linux Command Line & Permissions", hours: 20 },
          { id: "cy-b3", name: "CIA Triad & Threat Landscape", hours: 15 }
        ],
        intermediate: [
          { id: "cy-i1", name: "SIEM Log Analysis & Wireshark", hours: 28 },
          { id: "cy-i2", name: "OWASP Top 10 Web Vulnerabilities", hours: 26 },
          { id: "cy-i3", name: "Python & Bash Security Scripting", hours: 22 }
        ],
        advanced: [
          { id: "cy-a1", name: "Incident Response & Threat Hunting", hours: 30 },
          { id: "cy-a2", name: "Cloud IAM & Zero-Trust Hardening", hours: 24 },
          { id: "cy-a3", name: "Penetration Testing Lab Practice", hours: 30 }
        ]
      },
      projects: [
        { id: "cy-p1", title: "Home Network Packet Capture Analysis", difficulty: "Beginner" },
        { id: "cy-p2", title: "Password Strength & Breach-Check CLI Tool", difficulty: "Intermediate" },
        { id: "cy-p3", title: "OWASP Vulnerability Audit Report on Demo App", difficulty: "Advanced" }
      ],
      exercises: [
        "Inspect HTTP vs HTTPS traffic in Wireshark",
        "Configure firewall rules on a Linux VM",
        "Write an incident summary for a simulated phishing alert"
      ]
    },
    {
      id: "cloud-devops-engineer",
      title: "Cloud & DevOps Engineer",
      domain: "Cloud Infrastructure",
      emerging: true,
      workStyle: "Technical",
      summary: "Automates cloud servers, containers, and deployment pipelines so software scales reliably.",
      interestTags: ["cloud-computing", "software-dev", "cybersecurity", "electronics"],
      technicalSkills: ["Linux & Networking", "Cloud Fundamentals (AWS/Azure)", "Git & GitHub", "Python", "SQL"],
      softSkills: ["Automation Mindset", "Reliability Focus", "Documentation"],
      qualifications: "Diploma / Bachelor's in CS/IT/ECE or certified cloud builder portfolio",
      learningDuration: "8–12 months",
      requiredCertifications: ["AWS Skill Builder Cloud Quest", "Microsoft Learn AZ-900 Fundamentals"],
      progression: ["Cloud Support Intern", "Junior Cloud Engineer", "DevOps Engineer", "Site Reliability Architect"],
      relevantInternships: ["Cloud Infrastructure Intern", "DevOps Automation Intern"],
      skillLevels: {
        beginner: [
          { id: "cl-b1", name: "Linux Administration & Shell Scripting", hours: 22 },
          { id: "cl-b2", name: "Cloud Core Concepts (Compute, Storage, IAM)", hours: 20 },
          { id: "cl-b3", name: "Git Workflows & YAML", hours: 10 }
        ],
        intermediate: [
          { id: "cl-i1", name: "Docker Containers & Compose", hours: 25 },
          { id: "cl-i2", name: "CI/CD Pipelines (GitHub Actions)", hours: 20 },
          { id: "cl-i3", name: "Virtual Networking & Load Balancing", hours: 22 }
        ],
        advanced: [
          { id: "cl-a1", name: "Kubernetes Orchestration Basics", hours: 32 },
          { id: "cl-a2", name: "Infrastructure as Code (Terraform)", hours: 26 },
          { id: "cl-a3", name: "Monitoring, Logging & Cost Optimization", hours: 18 }
        ]
      },
      projects: [
        { id: "cl-p1", title: "Static Portfolio Hosted with CDN & HTTPS", difficulty: "Beginner" },
        { id: "cl-p2", title: "Dockerized Web App with Automated CI Test", difficulty: "Intermediate" },
        { id: "cl-p3", title: "Terraform Cloud Environment Blueprint", difficulty: "Advanced" }
      ],
      exercises: [
        "Write a Dockerfile for a Python or Node service",
        "Set up a GitHub Actions workflow running automated checks",
        "Estimate monthly cloud cost for a student project"
      ]
    },
    {
      id: "game-developer",
      title: "Game Developer",
      domain: "Interactive Media & Gaming",
      emerging: false,
      workStyle: "Creative",
      summary: "Combines coding, physics, 3D/2D art, and storytelling to build engaging interactive games.",
      interestTags: ["game-dev", "gaming-esports", "animation", "software-dev", "graphic-design"],
      technicalSkills: ["Unity / C#", "C / C++", "Git & GitHub", "Figma / UI Design"],
      softSkills: ["Player Empathy", "Iterative Polish", "Cross-Disciplinary Teamwork"],
      qualifications: "Any stream with portfolio of playable prototypes (B.Tech / B.Des / Diploma / Self-taught)",
      learningDuration: "8–14 months",
      requiredCertifications: ["Unity Essentials & Junior Programmer Pathway", "CS50 Game Dev (edX)"],
      progression: ["Gameplay Programmer Intern", "Junior Game Developer", "Gameplay Engineer", "Lead Game Designer"],
      relevantInternships: ["Unity Game Dev Intern", "Interactive Simulation Intern"],
      skillLevels: {
        beginner: [
          { id: "gd-b1", name: "C# / Programming Fundamentals", hours: 25 },
          { id: "gd-b2", name: "Game Loop, Vectors & 2D Physics", hours: 20 },
          { id: "gd-b3", name: "Unity / Godot Editor Basics", hours: 18 }
        ],
        intermediate: [
          { id: "gd-i1", name: "Player Controls, UI & Audio Systems", hours: 28 },
          { id: "gd-i2", name: "Level Design & Game Feel", hours: 24 },
          { id: "gd-i3", name: "State Machines & Enemy AI", hours: 26 }
        ],
        advanced: [
          { id: "gd-a1", name: "3D Shaders, Lighting & Optimization", hours: 32 },
          { id: "gd-a2", name: "Save Systems & Build Packaging", hours: 18 },
          { id: "gd-a3", name: "Playtesting & Game Jam Shipping", hours: 20 }
        ]
      },
      projects: [
        { id: "gd-p1", title: "2D Endless Runner with Scoreboard", difficulty: "Beginner" },
        { id: "gd-p2", title: "Puzzle Platformer with 5 Polished Levels", difficulty: "Intermediate" },
        { id: "gd-p3", title: "3D Mini-Adventure Prototype", difficulty: "Advanced" }
      ],
      exercises: [
        "Implement coyote time and jump buffering for responsive controls",
        "Design a 1-page Game Design Document (GDD)",
        "Participate in a 48-hour weekend game jam"
      ]
    },
    {
      id: "ui-ux-graphic-designer",
      title: "UI/UX & Visual Designer",
      domain: "Design & Creative Tech",
      emerging: false,
      workStyle: "Creative",
      summary: "Crafts intuitive digital interfaces, brand identities, motion assets, and human-centered products.",
      interestTags: ["graphic-design", "animation", "video-editing", "photography", "content-creation", "software-dev"],
      technicalSkills: ["Figma / UI Design", "HTML & CSS", "Adobe Premiere / Video Editing"],
      softSkills: ["Visual Storytelling", "User Empathy", "Design Critique"],
      qualifications: "Open to all streams (Arts, Commerce, Science, Design); portfolio matters most",
      learningDuration: "5–9 months",
      requiredCertifications: ["Google UX Design Certificate", "freeCodeCamp Responsive Web Design"],
      progression: ["Design Intern", "Junior Product Designer", "UX Designer", "Design Lead"],
      relevantInternships: ["UI/UX Design Intern", "Visual & Brand Design Intern"],
      skillLevels: {
        beginner: [
          { id: "ux-b1", name: "Typography, Color Theory & Grid Systems", hours: 18 },
          { id: "ux-b2", name: "Figma Components & Auto Layout", hours: 22 },
          { id: "ux-b3", name: "Design Thinking & User Personas", hours: 14 }
        ],
        intermediate: [
          { id: "ux-i1", name: "Wireframing & Interactive Prototyping", hours: 24 },
          { id: "ux-i2", name: "Usability Testing & Accessibility (WCAG)", hours: 18 },
          { id: "ux-i3", name: "Design Systems & Tokens", hours: 20 }
        ],
        advanced: [
          { id: "ux-a1", name: "Motion Micro-interactions & Storytelling", hours: 22 },
          { id: "ux-a2", name: "Design-to-Code Handoff (HTML/CSS)", hours: 20 },
          { id: "ux-a3", name: "Case Study Portfolio Presentation", hours: 16 }
        ]
      },
      projects: [
        { id: "ux-p1", title: "Local Bus / Campus Navigation Mobile UI", difficulty: "Beginner" },
        { id: "ux-p2", title: "Accessible Scholarship Finder Redesign", difficulty: "Intermediate" },
        { id: "ux-p3", title: "Full Design System + Interactive Prototype", difficulty: "Advanced" }
      ],
      exercises: [
        "Redesign a cluttered government or college form for mobile",
        "Run a 5-minute usability test with 3 classmates",
        "Check contrast ratios on 5 color palettes"
      ]
    },
    {
      id: "digital-growth-strategist",
      title: "Digital Marketing & Content Strategist",
      domain: "Business & Creator Economy",
      emerging: true,
      workStyle: "Business",
      summary: "Grows brands, startups, and creator channels using SEO, analytics, video storytelling, and campaigns.",
      interestTags: ["digital-marketing", "content-creation", "video-editing", "business-entrepreneurship", "comm-leadership", "photography"],
      technicalSkills: ["SEO & Content Marketing", "Adobe Premiere / Video Editing", "Financial Modeling & Excel", "Communication & Public Speaking"],
      softSkills: ["Audience Empathy", "Persuasive Writing", "Creative Experimentation"],
      qualifications: "Open to Commerce, Arts, Management, or Engineering students",
      learningDuration: "4–8 months",
      requiredCertifications: ["Google Digital Marketing & E-commerce Certificate", "HubSpot Content Marketing"],
      progression: ["Marketing Intern", "Growth Associate", "Digital Marketing Manager", "Head of Growth"],
      relevantInternships: ["Social Media & Content Intern", "Performance Marketing Intern"],
      skillLevels: {
        beginner: [
          { id: "dm-b1", name: "Content Writing & Brand Positioning", hours: 16 },
          { id: "dm-b2", name: "SEO Basics & Keyword Research", hours: 18 },
          { id: "dm-b3", name: "Short-Form Video & Visual Hooks", hours: 16 }
        ],
        intermediate: [
          { id: "dm-i1", name: "Google Analytics & Funnel Metrics", hours: 20 },
          { id: "dm-i2", name: "Social Media Campaign Calendars", hours: 18 },
          { id: "dm-i3", name: "Email Automation & Copywriting", hours: 16 }
        ],
        advanced: [
          { id: "dm-a1", name: "Paid Ads Experimentation & ROAS", hours: 24 },
          { id: "dm-a2", name: "Creator Partnerships & Community Growth", hours: 18 },
          { id: "dm-a3", name: "Full-Funnel Growth Audit", hours: 16 }
        ]
      },
      projects: [
        { id: "dm-p1", title: "30-Day Content Calendar for a Student Club", difficulty: "Beginner" },
        { id: "dm-p2", title: "SEO Audit & Blog Optimization Case Study", difficulty: "Intermediate" },
        { id: "dm-p3", title: "Launch Campaign for a Mock Campus Startup", difficulty: "Advanced" }
      ],
      exercises: [
        "Write 5 high-clarity headlines for a student app",
        "Analyze engagement rate on 10 educational reels",
        "Build a simple UTM tracking sheet"
      ]
    },
    {
      id: "financial-quant-analyst",
      title: "Financial & Market Analyst",
      domain: "Finance & FinTech",
      emerging: false,
      workStyle: "Analytical",
      summary: "Evaluates markets, company fundamentals, risk models, and investment strategies.",
      interestTags: ["trading-finance", "business-entrepreneurship", "math-logic", "data-science"],
      technicalSkills: ["Financial Modeling & Excel", "Statistics & Probability", "SQL", "Python"],
      softSkills: ["Risk Discipline", "Structured Writing", "Decision Under Uncertainty"],
      qualifications: "B.Com / BBA / Economics / B.Tech / Math with strong quantitative foundation",
      learningDuration: "6–10 months",
      requiredCertifications: ["NISM / SEBI Investor Basics", "Coursera Financial Markets (Yale)"],
      progression: ["Finance Research Intern", "Junior Analyst", "Equity / Risk Analyst", "Portfolio Strategist"],
      relevantInternships: ["Equity Research Intern", "FinTech Data Intern"],
      skillLevels: {
        beginner: [
          { id: "fn-b1", name: "Accounting & Financial Statements", hours: 22 },
          { id: "fn-b2", name: "Excel Formulas, Pivot Tables & Charts", hours: 18 },
          { id: "fn-b3", name: "Capital Markets & Risk Basics", hours: 16 }
        ],
        intermediate: [
          { id: "fn-i1", name: "Valuation (DCF & Ratios)", hours: 28 },
          { id: "fn-i2", name: "Portfolio Theory & Risk Metrics", hours: 22 },
          { id: "fn-i3", name: "Python for Financial Time Series", hours: 24 }
        ],
        advanced: [
          { id: "fn-a1", name: "3-Statement Financial Modeling", hours: 30 },
          { id: "fn-a2", name: "Backtesting Rules & Bias Avoidance", hours: 24 },
          { id: "fn-a3", name: "Investment Memo Writing", hours: 14 }
        ]
      },
      projects: [
        { id: "fn-p1", title: "Personal Budget & Compounding Simulator", difficulty: "Beginner" },
        { id: "fn-p2", title: "Public Company Ratio Comparison Report", difficulty: "Intermediate" },
        { id: "fn-p3", title: "Automated Sector Trend Notebook", difficulty: "Advanced" }
      ],
      exercises: [
        "Read an annual report and extract 5 key ratios",
        "Build a sensitivity table in Excel",
        "Write a 1-page neutral risk assessment"
      ]
    },
    {
      id: "robotics-embedded-engineer",
      title: "Robotics & Embedded Systems Engineer",
      domain: "Hardware & Robotics",
      emerging: true,
      workStyle: "Technical",
      summary: "Designs smart hardware, microcontrollers, sensors, and autonomous robotic systems.",
      interestTags: ["robotics", "electronics", "artificial-intelligence", "software-dev", "research-innovation"],
      technicalSkills: ["C / C++", "Embedded Systems / Arduino", "Python", "Linux & Networking"],
      softSkills: ["Hands-On Debugging", "Safety Discipline", "Hardware-Software Integration"],
      qualifications: "Diploma / B.Tech in ECE, EEE, Mechatronics, Mechanical, or CS",
      learningDuration: "8–14 months",
      requiredCertifications: ["NPTEL Embedded Systems", "ROS2 / Robotics Specialization"],
      progression: ["Hardware / IoT Intern", "Embedded Engineer", "Robotics Software Engineer", "Systems Architect"],
      relevantInternships: ["IoT & Embedded Intern", "Robotics Prototyping Intern"],
      skillLevels: {
        beginner: [
          { id: "rb-b1", name: "Basic Electronics, Circuits & Multimeter", hours: 22 },
          { id: "rb-b2", name: "C / C++ for Microcontrollers", hours: 26 },
          { id: "rb-b3", name: "Arduino / ESP32 Sensor Interfacing", hours: 20 }
        ],
        intermediate: [
          { id: "rb-i1", name: "Motor Control, PWM & PID Loops", hours: 26 },
          { id: "rb-i2", name: "Communication Protocols (UART, I2C, SPI)", hours: 22 },
          { id: "rb-i3", name: "CAD Basics & 3D Prototyping", hours: 18 }
        ],
        advanced: [
          { id: "rb-a1", name: "ROS2 & Simulation (Gazebo)", hours: 34 },
          { id: "rb-a2", name: "Computer Vision on Edge Devices", hours: 28 },
          { id: "rb-a3", name: "RTOS & Real-Time Reliability", hours: 24 }
        ]
      },
      projects: [
        { id: "rb-p1", title: "Smart Plant Moisture & Alert Node", difficulty: "Beginner" },
        { id: "rb-p2", title: "Line-Following / Obstacle-Avoiding Bot", difficulty: "Intermediate" },
        { id: "rb-p3", title: "Vision-Guided Rover Simulation", difficulty: "Advanced" }
      ],
      exercises: [
        "Calculate resistor values for an LED and voltage divider",
        "Read an ultrasonic sensor and smooth noisy readings",
        "Simulate a mobile robot in ROS2"
      ]
    },
    {
      id: "public-policy-civil-services",
      title: "Civil Services & Public Administration Officer",
      domain: "Government & Public Service",
      emerging: false,
      workStyle: "Business",
      summary: "Serves communities through governance, policy execution, administrative leadership, and public institutions.",
      interestTags: ["gov-services", "comm-leadership", "research-innovation", "math-logic"],
      technicalSkills: ["Current Affairs & General Studies", "Logical Reasoning & Aptitude", "Communication & Public Speaking"],
      softSkills: ["Ethical Integrity", "Structured Essay Writing", "Public Empathy"],
      qualifications: "Bachelor's degree in any discipline (for UPSC/SSC CGL/IBPS); Class 10/12 for CHSL/Group 4",
      learningDuration: "10–18 months structured preparation",
      requiredCertifications: ["Recognized Degree / Exam Eligibility Qualification (no commercial cert required)"],
      progression: ["Exam Aspirant", "Selected Officer Trainee", "District / Department Officer", "Senior Policy Administrator"],
      relevantInternships: ["Public Policy Research Intern", "District Fellowship / NGO Governance Intern"],
      skillLevels: {
        beginner: [
          { id: "gv-b1", name: "NCERT Foundations (Polity, Economy, History)", hours: 40 },
          { id: "gv-b2", name: "Quantitative Aptitude & Reasoning", hours: 30 },
          { id: "gv-b3", name: "Daily Newspaper & Current Affairs Notes", hours: 25 }
        ],
        intermediate: [
          { id: "gv-i1", name: "Standard Reference Books & State Syllabus", hours: 45 },
          { id: "gv-i2", name: "Timed Prelims MCQ Accuracy Practice", hours: 30 },
          { id: "gv-i3", name: "Structured Answer & Essay Writing", hours: 28 }
        ],
        advanced: [
          { id: "gv-a1", name: "Full-Length Mock Test Series & Analysis", hours: 40 },
          { id: "gv-a2", name: "Ethics, Case Studies & Administrative Scenarios", hours: 25 },
          { id: "gv-a3", name: "Personality Test / Interview Readiness", hours: 20 }
        ]
      },
      projects: [
        { id: "gv-p1", title: "Local Civic Issue Policy Brief (2 Pages)", difficulty: "Beginner" },
        { id: "gv-p2", title: "20-Week Current Affairs Knowledge Base", difficulty: "Intermediate" },
        { id: "gv-p3", title: "10 Full Timed Mock Exam Reviews", difficulty: "Advanced" }
      ],
      exercises: [
        "Summarize a government scheme in 150 words (objective, beneficiaries, gaps)",
        "Solve 25 reasoning & DI questions in 20 minutes",
        "Write one balanced 250-word essay on digital public infrastructure"
      ]
    }
  ];
})(window);
