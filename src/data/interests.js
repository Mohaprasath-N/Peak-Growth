(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.InterestsData = [
    { id: "gaming-esports", name: "Gaming and Esports", category: "Creative", icon: "gamepad", gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)" },
    { id: "game-dev", name: "Game Development", category: "Technical", icon: "cpu", gradient: "linear-gradient(135deg,#6366f1,#3b82f6)" },
    { id: "video-editing", name: "Video Editing", category: "Creative", icon: "film", gradient: "linear-gradient(135deg,#f43f5e,#f59e0b)" },
    { id: "graphic-design", name: "Graphic Designing", category: "Creative", icon: "palette", gradient: "linear-gradient(135deg,#ec4899,#8b5cf6)" },
    { id: "animation", name: "Animation", category: "Creative", icon: "sparkles", gradient: "linear-gradient(135deg,#f59e0b,#ef4444)" },
    { id: "trading-finance", name: "Trading and Financial Markets", category: "Business", icon: "trendingUp", gradient: "linear-gradient(135deg,#10b981,#06b6d4)" },
    { id: "business-entrepreneurship", name: "Business and Entrepreneurship", category: "Business", icon: "briefcase", gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)" },
    { id: "artificial-intelligence", name: "Artificial Intelligence", category: "Technical", icon: "brain", gradient: "linear-gradient(135deg,#3b82f6,#8b5cf6)" },
    { id: "machine-learning", name: "Machine Learning", category: "Analytical", icon: "layers", gradient: "linear-gradient(135deg,#6366f1,#06b6d4)" },
    { id: "data-science", name: "Data Science", category: "Analytical", icon: "barChart", gradient: "linear-gradient(135deg,#06b6d4,#3b82f6)" },
    { id: "software-dev", name: "Software Development", category: "Technical", icon: "code", gradient: "linear-gradient(135deg,#2563eb,#0ea5e9)" },
    { id: "cybersecurity", name: "Cybersecurity", category: "Technical", icon: "shield", gradient: "linear-gradient(135deg,#ef4444,#7c3aed)" },
    { id: "cloud-computing", name: "Cloud Computing", category: "Technical", icon: "cloud", gradient: "linear-gradient(135deg,#0284c7,#22d3ee)" },
    { id: "robotics", name: "Robotics", category: "Technical", icon: "bot", gradient: "linear-gradient(135deg,#14b8a6,#3b82f6)" },
    { id: "electronics", name: "Electronics", category: "Technical", icon: "zap", gradient: "linear-gradient(135deg,#eab308,#f97316)" },
    { id: "digital-marketing", name: "Digital Marketing", category: "Business", icon: "megaphone", gradient: "linear-gradient(135deg,#f97316,#ec4899)" },
    { id: "content-creation", name: "Content Creation", category: "Creative", icon: "mic", gradient: "linear-gradient(135deg,#a855f7,#3b82f6)" },
    { id: "photography", name: "Photography", category: "Creative", icon: "camera", gradient: "linear-gradient(135deg,#64748b,#0ea5e9)" },
    { id: "math-logic", name: "Mathematics and Logical Reasoning", category: "Analytical", icon: "sigma", gradient: "linear-gradient(135deg,#4f46e5,#22d3ee)" },
    { id: "comm-leadership", name: "Communication and Leadership", category: "Business", icon: "users", gradient: "linear-gradient(135deg,#10b981,#3b82f6)" },
    { id: "research-innovation", name: "Research and Innovation", category: "Analytical", icon: "flask", gradient: "linear-gradient(135deg,#7c3aed,#06b6d4)" },
    { id: "gov-services", name: "Government Services", category: "Public Service", icon: "landmark", gradient: "linear-gradient(135deg,#059669,#0ea5e9)" }
  ];

  SkillPath.SkillCatalog = [
    "Python", "JavaScript", "TypeScript", "HTML & CSS", "React", "SQL",
    "Data Structures & Algorithms", "Machine Learning", "Statistics & Probability",
    "Deep Learning", "Prompt Engineering", "Git & GitHub", "Linux & Networking",
    "Cloud Fundamentals (AWS/Azure)", "Cybersecurity Basics", "C / C++",
    "Embedded Systems / Arduino", "Unity / C#", "Figma / UI Design",
    "Adobe Premiere / Video Editing", "SEO & Content Marketing",
    "Financial Modeling & Excel", "Communication & Public Speaking",
    "Logical Reasoning & Aptitude", "Current Affairs & General Studies"
  ];

  SkillPath.DiscoveryQuestionnaire = {
    activitiesOptions: [
      "Building apps, websites, or small scripts",
      "Solving math puzzles, logic riddles, or coding challenges",
      "Designing posters, editing videos, or creating stories",
      "Analyzing charts, trends, or stock/market movements",
      "Tinkering with gadgets, circuits, or robots",
      "Leading teams, organizing events, or debating",
      "Reading about governance, policy, and society"
    ],
    subjectsOptions: [
      "Computer Science & Programming",
      "Mathematics & Statistics",
      "Physics & Electronics",
      "Economics, Commerce & Finance",
      "Visual Arts, Media & Design",
      "English & Communication",
      "History, Polity & Social Sciences"
    ],
    learnGoalsOptions: [
      "Build AI models and smart applications",
      "Become a full-stack software developer",
      "Analyze data and build visual dashboards",
      "Protect systems and learn ethical hacking",
      "Design games, animations, or digital products",
      "Launch a business or grow brands digitally",
      "Crack competitive government examinations"
    ],
    workStyles: [
      { id: "Technical", label: "Technical", desc: "Building systems, writing code, engineering hardware/software" },
      { id: "Analytical", label: "Analytical", desc: "Working with data, logic, models, research, and optimization" },
      { id: "Creative", label: "Creative", desc: "Designing visuals, storytelling, media, games, and user experiences" },
      { id: "Business", label: "Business-oriented", desc: "Strategy, markets, leadership, marketing, and public impact" }
    ],
    collaborationModes: [
      { id: "Independent", label: "Mostly Independent", desc: "Deep solo focus with ownership of deliverables" },
      { id: "Team", label: "Collaborative Team", desc: "Brainstorming, pair-building, and cross-functional teamwork" },
      { id: "Hybrid", label: "Balanced Mix", desc: "Solo deep work paired with regular team collaboration" }
    ]
  };
})(window);
