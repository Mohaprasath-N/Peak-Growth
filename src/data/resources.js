(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.ResourcesData = [
    // freeCodeCamp
    {
      id: "res-fcc-web",
      title: "Responsive Web Design & JavaScript Algorithms",
      provider: "freeCodeCamp",
      domain: "Software Engineering",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Beginner",
      duration: "300 hours (self-paced)",
      hasCertificate: true,
      certificateNote: "Verified free developer certification upon completing 5 projects",
      url: "https://www.freecodecamp.org/learn/"
    },
    {
      id: "res-fcc-py",
      title: "Scientific Computing & Data Analysis with Python",
      provider: "freeCodeCamp",
      domain: "Data & Analytics",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Intermediate",
      duration: "150 hours (self-paced)",
      hasCertificate: true,
      certificateNote: "Verified free certification upon project completion",
      url: "https://www.freecodecamp.org/learn/"
    },
    // YouTube
    {
      id: "res-yt-fcc",
      title: "Full-Length Computer Science, Python & AI Courses",
      provider: "YouTube",
      channel: "freeCodeCamp.org",
      domain: "Artificial Intelligence",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Beginner",
      duration: "4–12 hours per course",
      hasCertificate: false,
      certificateNote: "No certificate (open video education)",
      url: "https://www.youtube.com/@freecodecamp"
    },
    {
      id: "res-yt-statquest",
      title: "Machine Learning & Statistics Visual Intuition",
      provider: "YouTube",
      channel: "StatQuest with Josh Starmer",
      domain: "Data & Analytics",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Intermediate",
      duration: "15–30 min topic modules",
      hasCertificate: false,
      certificateNote: "No certificate (concept mastery videos)",
      url: "https://www.youtube.com/@statquest"
    },
    {
      id: "res-yt-cwh",
      title: "Web Development, Python & C++ Beginner Playlists",
      provider: "YouTube",
      channel: "CodeWithHarry",
      domain: "Software Engineering",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Beginner",
      duration: "20–40 hours",
      hasCertificate: false,
      certificateNote: "No certificate (free community tutorials)",
      url: "https://www.youtube.com/@CodeWithHarry"
    },
    // Coursera
    {
      id: "res-coursera-ml",
      title: "Machine Learning Specialization (Andrew Ng)",
      provider: "Coursera",
      domain: "Artificial Intelligence",
      priceType: "Low-cost",
      priceLabel: "Free Audit / Financial Aid Available",
      difficulty: "Intermediate",
      duration: "3 months (~10 hrs/wk)",
      hasCertificate: true,
      certificateNote: "Certificate requires paid subscription or approved Financial Aid",
      url: "https://www.coursera.org/specializations/machine-learning-introduction"
    },
    {
      id: "res-coursera-finance",
      title: "Financial Markets (Yale University)",
      provider: "Coursera",
      domain: "Finance & FinTech",
      priceType: "Low-cost",
      priceLabel: "Free Audit / Financial Aid",
      difficulty: "Beginner",
      duration: "33 hours",
      hasCertificate: true,
      certificateNote: "Certificate with paid tier or Financial Aid",
      url: "https://www.coursera.org/learn/financial-markets-global"
    },
    // edX
    {
      id: "res-edx-cs50",
      title: "CS50's Introduction to Computer Science (Harvard)",
      provider: "edX",
      domain: "Software Engineering",
      priceType: "Free",
      priceLabel: "Free Audit (Paid Verified Track Optional)",
      difficulty: "Beginner",
      duration: "12 weeks",
      hasCertificate: true,
      certificateNote: "Free audit has no edX verified cert; verified certificate is paid",
      url: "https://www.edx.org/learn/computer-science/harvard-university-cs50-s-introduction-to-computer-science"
    },
    {
      id: "res-edx-ai",
      title: "CS50's Introduction to Artificial Intelligence with Python",
      provider: "edX",
      domain: "Artificial Intelligence",
      priceType: "Low-cost",
      priceLabel: "Free Audit / Paid Verified Cert",
      difficulty: "Intermediate",
      duration: "7 weeks",
      hasCertificate: true,
      certificateNote: "Paid upgrade required for verified certificate",
      url: "https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50-s-introduction-to-artificial-intelligence-with-python"
    },
    // NPTEL
    {
      id: "res-nptel-ds",
      title: "Python for Data Science (IIT Madras)",
      provider: "NPTEL",
      domain: "Data & Analytics",
      priceType: "Free",
      priceLabel: "Free Learning (Paid Exam ~₹1000 for Cert)",
      difficulty: "Beginner",
      duration: "4 weeks",
      hasCertificate: true,
      certificateNote: "Course is free; proctored exam fee applies for IIT/NPTEL certificate",
      url: "https://nptel.ac.in/"
    },
    {
      id: "res-nptel-emb",
      title: "Introduction to Embedded System Design",
      provider: "NPTEL",
      domain: "Hardware & Robotics",
      priceType: "Free",
      priceLabel: "Free Learning / Paid Proctored Exam",
      difficulty: "Intermediate",
      duration: "12 weeks",
      hasCertificate: true,
      certificateNote: "Certificate issued after passing optional paid proctored exam",
      url: "https://nptel.ac.in/"
    },
    // SWAYAM
    {
      id: "res-swayam-gov",
      title: "Indian Polity, Economics & Soft Skills Modules",
      provider: "SWAYAM",
      domain: "Government & Public Service",
      priceType: "Free",
      priceLabel: "Free Enrollment (Exam fee for Cert)",
      difficulty: "Beginner",
      duration: "8–12 weeks",
      hasCertificate: true,
      certificateNote: "Free content; optional proctored exam required for credit/certificate",
      url: "https://swayam.gov.in/"
    },
    // Udemy
    {
      id: "res-udemy-unity",
      title: "Complete C# Unity Game Developer 2D & 3D",
      provider: "Udemy",
      domain: "Interactive Media & Gaming",
      priceType: "Paid",
      priceLabel: "Paid (Frequent Student Sales ~₹499–₹799)",
      difficulty: "Beginner",
      duration: "35 hours",
      hasCertificate: true,
      certificateNote: "Completion certificate included with paid course purchase",
      url: "https://www.udemy.com/"
    },
    {
      id: "res-udemy-web",
      title: "The Web Developer Bootcamp (Full-Stack)",
      provider: "Udemy",
      domain: "Software Engineering",
      priceType: "Paid",
      priceLabel: "Paid (Low-cost during discounts)",
      difficulty: "Beginner",
      duration: "60+ hours",
      hasCertificate: true,
      certificateNote: "Completion certificate upon finishing paid course",
      url: "https://www.udemy.com/"
    },
    // Microsoft Learn
    {
      id: "res-ms-azure",
      title: "Azure Fundamentals (AZ-900) Learning Path",
      provider: "Microsoft Learn",
      domain: "Cloud Infrastructure",
      priceType: "Free",
      priceLabel: "100% Free Learning Path (Exam Paid)",
      difficulty: "Beginner",
      duration: "10 hours",
      hasCertificate: true,
      certificateNote: "Learning modules are free; official AZ-900 exam requires exam fee (student discounts available)",
      url: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
    },
    {
      id: "res-ms-ai",
      title: "Generative AI & Azure AI Fundamentals Path",
      provider: "Microsoft Learn",
      domain: "Artificial Intelligence",
      priceType: "Free",
      priceLabel: "100% Free Modules",
      difficulty: "Beginner",
      duration: "8 hours",
      hasCertificate: false,
      certificateNote: "Free achievement badges; formal AI-900 cert requires paid exam",
      url: "https://learn.microsoft.com/en-us/training/"
    },
    // Google Career Certificates
    {
      id: "res-google-data",
      title: "Google Data Analytics Professional Certificate",
      provider: "Google Career Certificates",
      domain: "Data & Analytics",
      priceType: "Low-cost",
      priceLabel: "Subscription / Coursera Financial Aid",
      difficulty: "Beginner",
      duration: "6 months (~10 hrs/wk)",
      hasCertificate: true,
      certificateNote: "Shareable Google Career Certificate on completion via Coursera",
      url: "https://grow.google/certificates/data-analytics/"
    },
    {
      id: "res-google-cyber",
      title: "Google Cybersecurity Professional Certificate",
      provider: "Google Career Certificates",
      domain: "Cybersecurity",
      priceType: "Low-cost",
      priceLabel: "Subscription / Financial Aid Eligible",
      difficulty: "Beginner",
      duration: "6 months (~7 hrs/wk)",
      hasCertificate: true,
      certificateNote: "Recognized Google Certificate upon completion",
      url: "https://grow.google/certificates/cybersecurity/"
    },
    {
      id: "res-google-ux",
      title: "Google UX Design Professional Certificate",
      provider: "Google Career Certificates",
      domain: "Design & Creative Tech",
      priceType: "Low-cost",
      priceLabel: "Subscription / Financial Aid Eligible",
      difficulty: "Beginner",
      duration: "6 months",
      hasCertificate: true,
      certificateNote: "Official Google Career Certificate on Coursera",
      url: "https://grow.google/certificates/ux-design/"
    },
    {
      id: "res-google-mkt",
      title: "Google Digital Marketing & E-commerce Certificate",
      provider: "Google Career Certificates",
      domain: "Business & Creator Economy",
      priceType: "Low-cost",
      priceLabel: "Subscription / Financial Aid Eligible",
      difficulty: "Beginner",
      duration: "6 months",
      hasCertificate: true,
      certificateNote: "Official Google Career Certificate on Coursera",
      url: "https://grow.google/certificates/digital-marketing-ecommerce/"
    },
    // AWS Skill Builder
    {
      id: "res-aws-cloud",
      title: "AWS Cloud Practitioner Essentials",
      provider: "AWS Skill Builder",
      domain: "Cloud Infrastructure",
      priceType: "Free",
      priceLabel: "Free Digital Training (Exam Paid)",
      difficulty: "Beginner",
      duration: "6 hours",
      hasCertificate: true,
      certificateNote: "Free course completion badge; AWS Certified Cloud Practitioner requires paid exam",
      url: "https://explore.skillbuilder.aws/"
    },
    // Cisco Networking Academy
    {
      id: "res-cisco-cyber",
      title: "Introduction to Cybersecurity & Networking Basics",
      provider: "Cisco Networking Academy",
      domain: "Cybersecurity",
      priceType: "Free",
      priceLabel: "100% Free",
      difficulty: "Beginner",
      duration: "6–15 hours",
      hasCertificate: true,
      certificateNote: "Free digital badge & course completion certificate from Cisco NetAcad",
      url: "https://www.netacad.com/"
    }
  ];

  SkillPath.CertificationsCatalog = [
    {
      id: "cert-fcc-js",
      name: "freeCodeCamp Responsive Web & JS Certification",
      provider: "freeCodeCamp",
      cost: "Free",
      level: "Beginner",
      domains: ["Software Engineering", "Design & Creative Tech"],
      verifiedInfo: "Verified free project-based certificate",
      url: "https://www.freecodecamp.org/learn/"
    },
    {
      id: "cert-cisco-cyber",
      name: "Cisco Junior Cybersecurity Analyst / Intro Badge",
      provider: "Cisco Networking Academy",
      cost: "Free",
      level: "Beginner",
      domains: ["Cybersecurity"],
      verifiedInfo: "Free Credly digital badge upon course & assessment pass",
      url: "https://www.netacad.com/"
    },
    {
      id: "cert-nptel-py",
      name: "NPTEL Python for Data Science (IIT Madras)",
      provider: "NPTEL / SWAYAM",
      cost: "Free study / ~₹1000 exam",
      level: "Beginner",
      domains: ["Data & Analytics", "Artificial Intelligence"],
      verifiedInfo: "Government-backed IIT certification via proctored center exam",
      url: "https://nptel.ac.in/"
    },
    {
      id: "cert-google-da",
      name: "Google Data Analytics Certificate",
      provider: "Google Career Certificates",
      cost: "Financial Aid / Subscription",
      level: "Beginner",
      domains: ["Data & Analytics"],
      verifiedInfo: "Industry-recognized certificate with portfolio projects",
      url: "https://grow.google/certificates/data-analytics/"
    },
    {
      id: "cert-google-cyber",
      name: "Google Cybersecurity Certificate",
      provider: "Google Career Certificates",
      cost: "Financial Aid / Subscription",
      level: "Beginner",
      domains: ["Cybersecurity"],
      verifiedInfo: "Covers Linux, SIEM, Python & CompTIA Security+ prep",
      url: "https://grow.google/certificates/cybersecurity/"
    },
    {
      id: "cert-ms-az900",
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      provider: "Microsoft Learn",
      cost: "Free prep / Paid exam (Student discount)",
      level: "Beginner",
      domains: ["Cloud Infrastructure"],
      verifiedInfo: "Official role-based cloud certification",
      url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"
    },
    {
      id: "cert-aws-cp",
      name: "AWS Certified Cloud Practitioner",
      provider: "AWS Skill Builder",
      cost: "Free prep / Paid exam",
      level: "Intermediate",
      domains: ["Cloud Infrastructure", "Software Engineering"],
      verifiedInfo: "Official foundational AWS credential",
      url: "https://aws.amazon.com/certification/certified-cloud-practitioner/"
    },
    {
      id: "cert-coursera-ml",
      name: "Machine Learning Specialization Certificate",
      provider: "Coursera (DeepLearning.AI)",
      cost: "Financial Aid / Subscription",
      level: "Intermediate",
      domains: ["Artificial Intelligence"],
      verifiedInfo: "Foundational ML credential taught by Andrew Ng",
      url: "https://www.coursera.org/specializations/machine-learning-introduction"
    }
  ];
})(window);
