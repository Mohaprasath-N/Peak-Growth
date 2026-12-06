(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  const STORAGE_KEY = "skillpath_ai_state_v1";

  function getTodayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function createDemoPersonas() {
    return {
      aarav: {
        label: "Aarav Sharma — 2nd Yr B.Tech CS (AI & Web)",
        profile: {
          fullName: "Aarav Sharma",
          age: 20,
          gender: "Prefer not to say",
          location: "Bengaluru, Karnataka",
          email: "aarav.sharma@example.edu",
          phone: "+91 98765 43210",
          educationLevel: "Undergraduate",
          yearOfStudy: "2nd Year B.Tech",
          board: "CBSE",
          institution: "National Institute of Technology (Sample)",
          stream: "Computer Science",
          scoreType: "Percentage",
          academicScore: 82,
          graduationYear: 2028,
          incomeRange: "₹2.5L – ₹5L",
          parentsOccupation: "Small Business & Homemaker",
          firstGenStudent: true,
          financialSupportNeeded: true,
          preferredBudget: "Free",
          scholarshipNeeded: true
        },
        discovery: {
          selectedInterests: [
            "artificial-intelligence",
            "machine-learning",
            "software-dev",
            "data-science",
            "math-logic"
          ],
          activities: [
            "Building apps, websites, or small scripts",
            "Solving math puzzles, logic riddles, or coding challenges"
          ],
          subjects: ["Computer Science & Programming", "Mathematics & Statistics"],
          possessedSkills: {
            "Python": "Intermediate",
            "HTML & CSS": "Intermediate",
            "JavaScript": "Beginner",
            "Git & GitHub": "Intermediate",
            "SQL": "Beginner",
            "Communication & Public Speaking": "Intermediate"
          },
          learnGoals: [
            "Build AI models and smart applications",
            "Become a full-stack software developer"
          ],
          workStyle: "Technical",
          collaborationMode: "Hybrid"
        },
        targetCareerId: "ai-engineer",
        compareCareerIds: ["ai-engineer", "software-engineer", "data-scientist"],
        skillProgress: {
          "ai-b1": 100,
          "ai-b2": 80,
          "ai-b3": 100,
          "ai-i1": 65,
          "ai-i2": 75,
          "se-b1": 100,
          "se-b2": 85,
          "se-b3": 100
        },
        completedProjects: ["ai-p2", "se-p1"],
        earnedCertIds: ["cert-fcc-js"],
        checklist: {
          foundational: true,
          intermediate: false,
          projects3: false,
          certifications: true,
          resume: true,
          linkedin: true,
          interviews: false,
          internships: false
        },
        gamification: {
          streakDays: 7,
          lastCheckInDate: "",
          xp: 520,
          learningHours: 46,
          weeklySkillsGoal: 5,
          weeklySkillsDone: 4,
          showLeaderboard: true,
          challenges: {
            "ch-10hrs": true,
            "ch-project": true,
            "ch-cert": false
          }
        },
        resume: {
          template: "modern",
          headline: "Aspiring AI & Full-Stack Engineer | B.Tech CS '28",
          summary: "Second-year Computer Science undergraduate passionate about building practical AI tools and accessible web apps. Completed foundational Python, Git, and web certifications.",
          github: "github.com/aarav-demo",
          linkedin: "linkedin.com/in/aarav-sharma-demo",
          portfolioUrl: "aarav-builds.example.dev",
          customProjects: [
            { title: "Exam Score & Study Habit Predictor", tech: "Python, scikit-learn", desc: "Built a regression notebook analyzing study duration vs practice test accuracy." },
            { title: "Interactive Task & Study Tracker", tech: "HTML, CSS, JavaScript", desc: "Created a responsive browser task manager with localStorage persistence." }
          ],
          internships: [
            { role: "Campus Tech Club Web Volunteer", org: "NIT Coding Society", duration: "Aug 2026 – Present", desc: "Maintained event registration pages and mentored first-year students in Git." }
          ],
          achievements: [
            "Top 10 Finalist — College Smart Campus Hackathon (Demo)",
            "7-Day Consistent Learning Streak on SkillPath AI"
          ]
        }
      },
      priya: {
        label: "Priya Nair — Class 12 Science (Design & Tech Explorer)",
        profile: {
          fullName: "Priya Nair",
          age: 17,
          gender: "Female",
          location: "Kochi, Kerala",
          email: "priya.nair@example.edu",
          phone: "+91 98111 22334",
          educationLevel: "School",
          yearOfStudy: "Class 12",
          board: "CBSE",
          institution: "Kendriya Vidyalaya (Sample)",
          stream: "Science",
          scoreType: "Percentage",
          academicScore: 88,
          graduationYear: 2027,
          incomeRange: "Below ₹2.5L",
          parentsOccupation: "School Teacher & Clerk",
          firstGenStudent: false,
          financialSupportNeeded: true,
          preferredBudget: "Free",
          scholarshipNeeded: true
        },
        discovery: {
          selectedInterests: [
            "graphic-design",
            "animation",
            "content-creation",
            "game-dev",
            "software-dev"
          ],
          activities: [
            "Designing posters, editing videos, or creating stories",
            "Building apps, websites, or small scripts"
          ],
          subjects: ["Visual Arts, Media & Design", "Computer Science & Programming"],
          possessedSkills: {
            "HTML & CSS": "Beginner",
            "Figma / UI Design": "Intermediate",
            "Adobe Premiere / Video Editing": "Beginner",
            "Communication & Public Speaking": "Intermediate"
          },
          learnGoals: [
            "Design games, animations, or digital products",
            "Become a full-stack software developer"
          ],
          workStyle: "Creative",
          collaborationMode: "Team"
        },
        targetCareerId: "ui-ux-graphic-designer",
        compareCareerIds: ["ui-ux-graphic-designer", "game-developer", "software-engineer"],
        skillProgress: {
          "ux-b1": 100,
          "ux-b2": 90,
          "ux-b3": 70
        },
        completedProjects: ["ux-p1"],
        earnedCertIds: [],
        checklist: {
          foundational: true,
          intermediate: false,
          projects3: false,
          certifications: false,
          resume: false,
          linkedin: false,
          interviews: false,
          internships: false
        },
        gamification: {
          streakDays: 4,
          lastCheckInDate: "",
          xp: 260,
          learningHours: 22,
          weeklySkillsGoal: 4,
          weeklySkillsDone: 3,
          showLeaderboard: true,
          challenges: {
            "ch-10hrs": true,
            "ch-project": false,
            "ch-cert": false
          }
        },
        resume: {
          template: "modern",
          headline: "Class 12 Student | UI/UX Design & Digital Storytelling",
          summary: "Creative science student exploring human-centered UI design, motion graphics, and front-end web prototyping.",
          github: "github.com/priya-design-demo",
          linkedin: "",
          portfolioUrl: "priya-portfolio.example.dev",
          customProjects: [
            { title: "Local Bus & Campus Navigation Mobile UI", tech: "Figma, Auto Layout", desc: "Designed accessible route screens with high-contrast color tokens." }
          ],
          internships: [],
          achievements: [
            "1st Prize — Inter-School Poster & Digital Art Competition"
          ]
        }
      },
      karthik: {
        label: "Karthik R. — Final Yr Diploma ECE (Cyber & Gov Explorer)",
        profile: {
          fullName: "Karthik R.",
          age: 19,
          gender: "Male",
          location: "Coimbatore, Tamil Nadu",
          email: "karthik.r@example.edu",
          phone: "+91 97900 55443",
          educationLevel: "Diploma",
          yearOfStudy: "3rd Year Diploma ECE",
          board: "State Board",
          institution: "Government Polytechnic College (Sample)",
          stream: "Computer Science",
          scoreType: "Percentage",
          academicScore: 76,
          graduationYear: 2027,
          incomeRange: "Below ₹2.5L",
          parentsOccupation: "Technician",
          firstGenStudent: true,
          financialSupportNeeded: true,
          preferredBudget: "Free",
          scholarshipNeeded: true
        },
        discovery: {
          selectedInterests: [
            "cybersecurity",
            "cloud-computing",
            "electronics",
            "robotics",
            "gov-services"
          ],
          activities: [
            "Tinkering with gadgets, circuits, or robots",
            "Reading about governance, policy, and society"
          ],
          subjects: ["Physics & Electronics", "Computer Science & Programming"],
          possessedSkills: {
            "Linux & Networking": "Intermediate",
            "Cybersecurity Basics": "Beginner",
            "C / C++": "Intermediate",
            "Embedded Systems / Arduino": "Intermediate",
            "Logical Reasoning & Aptitude": "Intermediate"
          },
          learnGoals: [
            "Protect systems and learn ethical hacking",
            "Crack competitive government examinations"
          ],
          workStyle: "Technical",
          collaborationMode: "Independent"
        },
        targetCareerId: "cybersecurity-analyst",
        compareCareerIds: ["cybersecurity-analyst", "cloud-devops-engineer", "robotics-embedded-engineer"],
        skillProgress: {
          "cy-b1": 100,
          "cy-b2": 90,
          "cy-b3": 85,
          "cy-i1": 45
        },
        completedProjects: ["cy-p1"],
        earnedCertIds: ["cert-cisco-cyber"],
        checklist: {
          foundational: true,
          intermediate: false,
          projects3: false,
          certifications: true,
          resume: true,
          linkedin: false,
          interviews: false,
          internships: false
        },
        gamification: {
          streakDays: 11,
          lastCheckInDate: "",
          xp: 690,
          learningHours: 58,
          weeklySkillsGoal: 5,
          weeklySkillsDone: 5,
          showLeaderboard: true,
          challenges: {
            "ch-10hrs": true,
            "ch-project": true,
            "ch-cert": true
          }
        },
        resume: {
          template: "tech",
          headline: "Diploma ECE Student | Networking, Linux & Cybersecurity",
          summary: "Hands-on polytechnic student experienced in Linux networking, packet inspection, and Arduino hardware prototyping.",
          github: "github.com/karthik-sec-demo",
          linkedin: "linkedin.com/in/karthik-r-demo",
          portfolioUrl: "",
          customProjects: [
            { title: "Home Network Packet Capture Analysis", tech: "Wireshark, Linux", desc: "Analyzed DNS and HTTP flows to detect unencrypted local requests." }
          ],
          internships: [],
          achievements: [
            "Earned Cisco Introduction to Cybersecurity Badge",
            "Built Smart Plant Moisture Sensor Node in Polytechnic Lab"
          ]
        }
      }
    };
  }

  function createBlankState() {
    return {
      theme: "dark",
      activePersonaKey: "custom",
      profile: {
        fullName: "",
        age: 19,
        gender: "",
        location: "",
        email: "",
        phone: "",
        educationLevel: "Undergraduate",
        yearOfStudy: "1st Year",
        board: "CBSE",
        institution: "",
        stream: "Computer Science",
        scoreType: "Percentage",
        academicScore: 75,
        graduationYear: 2028,
        incomeRange: "Prefer not to say",
        parentsOccupation: "",
        firstGenStudent: false,
        financialSupportNeeded: false,
        preferredBudget: "Free",
        scholarshipNeeded: false
      },
      discovery: {
        selectedInterests: [],
        activities: [],
        subjects: [],
        possessedSkills: {},
        learnGoals: [],
        workStyle: "Technical",
        collaborationMode: "Hybrid"
      },
      targetCareerId: "ai-engineer",
      compareCareerIds: ["ai-engineer", "software-engineer"],
      skillProgress: {},
      completedProjects: [],
      earnedCertIds: [],
      checklist: {
        foundational: false,
        intermediate: false,
        projects3: false,
        certifications: false,
        resume: false,
        linkedin: false,
        interviews: false,
        internships: false
      },
      gamification: {
        streakDays: 1,
        lastCheckInDate: "",
        xp: 50,
        learningHours: 0,
        weeklySkillsGoal: 5,
        weeklySkillsDone: 0,
        showLeaderboard: true,
        challenges: {}
      },
      savedOpportunities: [],
      resume: {
        template: "modern",
        headline: "Student & Aspiring Technologist",
        summary: "",
        github: "",
        linkedin: "",
        portfolioUrl: "",
        customProjects: [],
        internships: [],
        achievements: []
      },
      chatHistory: []
    };
  }

  function buildPersonaState(personaKey) {
    const personas = createDemoPersonas();
    const p = personas[personaKey] || personas.aarav;
    const base = createBlankState();
    return {
      ...base,
      activePersonaKey: personaKey,
      profile: { ...base.profile, ...p.profile },
      discovery: { ...base.discovery, ...p.discovery },
      targetCareerId: p.targetCareerId,
      compareCareerIds: [...p.compareCareerIds],
      skillProgress: { ...p.skillProgress },
      completedProjects: [...p.completedProjects],
      earnedCertIds: [...p.earnedCertIds],
      checklist: { ...p.checklist },
      gamification: { ...base.gamification, ...p.gamification },
      resume: { ...base.resume, ...p.resume },
      chatHistory: [
        {
          role: "ai",
          text: `Welcome back, ${p.profile.fullName}! I'm **PathFinder AI** (running in local profile-aware Demo Mode). Ask me anything about your career match, next skills, internships, government exams, or free certifications.`,
          time: "Now"
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const blank = createBlankState();
        return {
          ...blank,
          ...parsed,
          profile: { ...blank.profile, ...(parsed.profile || {}) },
          discovery: { ...blank.discovery, ...(parsed.discovery || {}) },
          checklist: { ...blank.checklist, ...(parsed.checklist || {}) },
          gamification: { ...blank.gamification, ...(parsed.gamification || {}) },
          resume: { ...blank.resume, ...(parsed.resume || {}) }
        };
      }
    } catch (e) {
      console.warn("Could not read localStorage, using demo state:", e);
    }
    return buildPersonaState("aarav");
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not persist state:", e);
    }
  }

  let currentState = loadState();
  const listeners = new Set();

  SkillPath.Store = {
    getState() {
      return currentState;
    },
    setState(updater) {
      const next = typeof updater === "function" ? updater(currentState) : { ...currentState, ...updater };
      currentState = next;
      saveState(currentState);
      document.documentElement.setAttribute("data-theme", currentState.theme || "dark");
      listeners.forEach((fn) => fn(currentState));
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    loadPersona(key) {
      const next = key === "blank" ? createBlankState() : buildPersonaState(key);
      next.theme = currentState.theme;
      currentState = next;
      saveState(currentState);
      listeners.forEach((fn) => fn(currentState));
    },
    resetAll() {
      const next = buildPersonaState("aarav");
      currentState = next;
      saveState(currentState);
      document.documentElement.setAttribute("data-theme", currentState.theme);
      listeners.forEach((fn) => fn(currentState));
    },
    getPersonasList() {
      const p = createDemoPersonas();
      return Object.keys(p).map((k) => ({ key: k, label: p[k].label }));
    },
    getTodayISO
  };
})(window);
