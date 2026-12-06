(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.ChecklistDefinitions = [
    { id: "foundational", label: "Complete foundational skills", category: "Skills" },
    { id: "intermediate", label: "Finish intermediate courses", category: "Skills" },
    { id: "projects3", label: "Build three projects", category: "Projects" },
    { id: "certifications", label: "Complete relevant certifications", category: "Certifications" },
    { id: "resume", label: "Create a professional resume", category: "Portfolio" },
    { id: "linkedin", label: "Build a LinkedIn profile", category: "Portfolio" },
    { id: "interviews", label: "Prepare for interviews", category: "Readiness" },
    { id: "internships", label: "Apply for internships", category: "Opportunities" }
  ];

  SkillPath.BadgesCatalog = [
    {
      id: "badge-first-step",
      name: "First Step",
      desc: "Complete your student profile or select your first 3 interests",
      icon: "sparkles",
      check: (s) => Boolean(s.profile.fullName) && (s.discovery.selectedInterests || []).length >= 3
    },
    {
      id: "badge-consistent",
      name: "Consistent Learner",
      desc: "Reach a 5-day learning streak",
      icon: "flame",
      check: (s) => (s.gamification.streakDays || 0) >= 5
    },
    {
      id: "badge-explorer",
      name: "Skill Explorer",
      desc: "Reach 80%+ progress in at least 3 roadmap skills",
      icon: "compass",
      check: (s) => Object.values(s.skillProgress || {}).filter((v) => v >= 80).length >= 3
    },
    {
      id: "badge-builder",
      name: "Project Builder",
      desc: "Complete 2 or more career projects",
      icon: "hammer",
      check: (s) => (s.completedProjects || []).length >= 2
    },
    {
      id: "badge-cert",
      name: "Certification Champion",
      desc: "Earn at least 1 verified course certification",
      icon: "award",
      check: (s) => (s.earnedCertIds || []).length >= 1
    },
    {
      id: "badge-intern-ready",
      name: "Internship Ready",
      desc: "Qualify as Eligible for at least 1 sample internship",
      icon: "rocket",
      check: (s) => {
        const ints = SkillPath.OpportunitiesData.filter((o) => o.type === "internship");
        return ints.some((o) => SkillPath.evaluateOpportunityEligibility(o, s).status === "eligible");
      }
    }
  ];

  SkillPath.computeCareerProgress = function (state) {
    const career = SkillPath.CareersData.find((c) => c.id === state.targetCareerId) || SkillPath.CareersData[0];
    const sp = state.skillProgress || {};

    const allModules = [
      ...career.skillLevels.beginner,
      ...career.skillLevels.intermediate,
      ...career.skillLevels.advanced
    ];

    const avgModulePct = allModules.length
      ? Math.round(allModules.reduce((acc, m) => acc + (sp[m.id] || 0), 0) / allModules.length)
      : 0;

    const beginnerPct = career.skillLevels.beginner.length
      ? Math.round(career.skillLevels.beginner.reduce((acc, m) => acc + (sp[m.id] || 0), 0) / career.skillLevels.beginner.length)
      : 0;
    const intermediatePct = career.skillLevels.intermediate.length
      ? Math.round(career.skillLevels.intermediate.reduce((acc, m) => acc + (sp[m.id] || 0), 0) / career.skillLevels.intermediate.length)
      : 0;
    const advancedPct = career.skillLevels.advanced.length
      ? Math.round(career.skillLevels.advanced.reduce((acc, m) => acc + (sp[m.id] || 0), 0) / career.skillLevels.advanced.length)
      : 0;

    // Sub-metrics for "My Career Progress"
    const possessedCount = Object.keys(state.discovery.possessedSkills || {}).length;
    const technicalSkillsPct = Math.min(100, Math.round(avgModulePct * 0.75 + Math.min(25, possessedCount * 5)));

    const hasCommSkill = Boolean((state.discovery.possessedSkills || {})["Communication & Public Speaking"]);
    const commLevel = hasCommSkill ? state.discovery.possessedSkills["Communication & Public Speaking"] : "";
    const commBase = commLevel === "Advanced" ? 90 : commLevel === "Intermediate" ? 70 : commLevel === "Beginner" ? 50 : 40;
    const communicationPct = Math.min(100, commBase + (state.checklist.linkedin ? 10 : 0));

    const completedCareerProjects = career.projects.filter((p) => (state.completedProjects || []).includes(p.id)).length;
    const customProjectsCount = (state.resume.customProjects || []).length;
    const totalProjects = Math.max(completedCareerProjects, customProjectsCount);
    const projectsPct = Math.min(100, Math.round((totalProjects / 3) * 100));

    const certsCount = (state.earnedCertIds || []).length;
    const certificationsPct = Math.min(100, Math.round((certsCount / 2) * 100));

    const interviewPct = Math.min(
      100,
      (state.checklist.interviews ? 55 : 20) +
      (state.checklist.resume ? 20 : 0) +
      Math.min(25, totalProjects * 10)
    );

    const checklistTotal = SkillPath.ChecklistDefinitions.length;
    const checklistDone = SkillPath.ChecklistDefinitions.filter((c) => Boolean(state.checklist[c.id])).length;
    const checklistPct = Math.round((checklistDone / checklistTotal) * 100);

    const overallReadiness = Math.round(
      technicalSkillsPct * 0.30 +
      communicationPct * 0.15 +
      projectsPct * 0.20 +
      certificationsPct * 0.15 +
      interviewPct * 0.10 +
      checklistPct * 0.10
    );

    // Independent opportunity eligibility counts
    const allOpps = SkillPath.OpportunitiesData.map((opp) => ({
      opp,
      eval: SkillPath.evaluateOpportunityEligibility(opp, state)
    }));

    const internshipsEligible = allOpps.filter((x) => x.opp.type === "internship" && x.eval.status === "eligible").length;
    const internshipsAlmost = allOpps.filter((x) => x.opp.type === "internship" && x.eval.status === "almost").length;
    const jobsEligible = allOpps.filter((x) => x.opp.type === "job" && x.eval.status === "eligible").length;
    const jobsAlmost = allOpps.filter((x) => x.opp.type === "job" && x.eval.status === "almost").length;

    const badges = SkillPath.BadgesCatalog.map((b) => ({
      ...b,
      unlocked: b.check(state)
    }));

    const xp = state.gamification.xp || 0;
    const level = Math.floor(xp / 250) + 1;
    const xpIntoLevel = xp % 250;

    return {
      career,
      overallReadiness,
      subMetrics: [
        { label: "Core Domain Skills", pct: technicalSkillsPct, color: "#3b82f6" },
        { label: "Communication", pct: communicationPct, color: "#06b6d4" },
        { label: "Projects", pct: projectsPct, color: "#8b5cf6" },
        { label: "Certifications", pct: certificationsPct, color: "#10b981" },
        { label: "Interview Preparation", pct: interviewPct, color: "#f59e0b" }
      ],
      stages: {
        beginnerPct,
        intermediatePct,
        advancedPct,
        projectsDone: totalProjects,
        certsDone: certsCount,
        internshipsEligible,
        jobsEligible
      },
      checklistDone,
      checklistTotal,
      checklistPct,
      opportunitiesSummary: {
        internshipsEligible,
        internshipsAlmost,
        jobsEligible,
        jobsAlmost
      },
      badges,
      level,
      xpIntoLevel,
      xpForNext: 250
    };
  };
})(window);
