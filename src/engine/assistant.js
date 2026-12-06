(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  /**
   * Local profile-aware response generator for PathFinder AI.
   * Never claims to be connected to a live LLM unless configured in Integrations.
   */
  SkillPath.generateAssistantReply = function (userQuery, state) {
    const q = (userQuery || "").toLowerCase();
    const name = state.profile.fullName || "Student";
    const recs = SkillPath.recommendCareers(state);
    const topCareer = recs[0];
    const progress = SkillPath.computeCareerProgress(state);
    const budget = state.profile.preferredBudget || "Free";

    const allOpps = SkillPath.OpportunitiesData.map((opp) => ({
      opp,
      eval: SkillPath.evaluateOpportunityEligibility(opp, state)
    }));
    const eligibleInts = allOpps.filter((x) => x.opp.type === "internship" && x.eval.status === "eligible");
    const almostOpps = allOpps.filter((x) => x.eval.status === "almost");

    if (q.includes("suitable") || q.includes("career") && (q.includes("which") || q.includes("best") || q.includes("me"))) {
      return {
        text: `Based on your interests and ${state.discovery.workStyle} work style, **${name}**, your top illustrative matches are:\n\n1. **${recs[0].title}** (${recs[0].compatibility}% demo match) — ${recs[0].reasons[0]}\n2. **${recs[1].title}** (${recs[1].compatibility}% demo match) — ${recs[1].reasons[0]}\n3. **${recs[2].title}** (${recs[2].compatibility}% demo match)\n\n*Note: Compatibility percentages are illustrative demo estimates.* Would you like to compare these side-by-side?`,
        actions: [
          { label: "Compare Top Careers", route: "careers" },
          { label: `Open ${topCareer.title} Roadmap`, route: "roadmap" }
        ]
      };
    }

    if (q.includes("skill") || q.includes("learn next")) {
      const nextMods = [
        ...topCareer.skillLevels.beginner,
        ...topCareer.skillLevels.intermediate
      ].filter((m) => (state.skillProgress[m.id] || 0) < 100).slice(0, 3);

      const list = nextMods.length
        ? nextMods.map((m) => `• **${m.name}** (currently ${state.skillProgress[m.id] || 0}%)`).join("\n")
        : `You've finished beginner & intermediate modules for ${topCareer.title}! Focus on Advanced modules and portfolio projects.`;

      return {
        text: `For your target path (**${topCareer.title}**), here are the highest-impact skills to focus on next:\n\n${list}\n\nCompleting these will unlock more internship eligibility automatically.`,
        actions: [
          { label: "Update Skill Roadmap", route: "roadmap" },
          { label: "Find Free Courses", route: "resources" }
        ]
      };
    }

    if (q.includes("first internship") || (q.includes("internship") && !q.includes("gov"))) {
      const eligText = eligibleInts.length
        ? `You are **currently Eligible** for **${eligibleInts.length} sample internship(s)**, starting with **${eligibleInts[0].opp.position}** at ${eligibleInts[0].opp.company}.`
        : `You currently have **0 fully eligible internships**, and **${almostOpps.filter((x) => x.opp.type === "internship").length} Almost Eligible** internships.`;

      return {
        text: `${eligText}\n\n**Action plan to land your first internship:**\n1. Complete 2 portfolio projects in your roadmap.\n2. Check **"Why Am I Not Eligible?"** on Almost Eligible listings to close 1–2 missing skills.\n3. Generate a clean 1-page fresher resume.`,
        actions: [
          { label: "View Internship Tracker", route: "internships" },
          { label: "Build Fresher Resume", route: "resume" }
        ]
      };
    }

    if (q.includes("certificate") || q.includes("cert")) {
      return {
        text: `Given your **${budget}** learning preference and **${topCareer.title}** path, here are high-value certifications:\n\n• **freeCodeCamp** — 100% Free verified developer certificates\n• **NPTEL / SWAYAM** — Free IIT video courses (small exam fee only if you opt for the certificate)\n• **Cisco Networking Academy** — Free cybersecurity & networking badges\n• **Google / Coursera Financial Aid** — Apply for fee waivers on Google Career Certificates\n\n*We only mark certificates as available where verified.*`,
        actions: [
          { label: "Open Certification Finder", route: "certifications" },
          { label: "Check Financial Aid", route: "scholarships" }
        ]
      };
    }

    if (q.includes("government") || q.includes("exam") || q.includes("upsc") || q.includes("ssc") || q.includes("tnpsc") || q.includes("gate")) {
      const age = state.profile.age || 19;
      const edu = state.profile.educationLevel || "Undergraduate";
      const eligibleExams = SkillPath.GovExamsData.filter((ex) =>
        SkillPath.evaluateGovExamEligibility(ex, age, edu).status === "eligible"
      );

      return {
        text: `With your profile (**Age ${age}**, **${edu}**), you currently match general criteria for **${eligibleExams.length}** major exam tracks:\n\n${eligibleExams.slice(0, 4).map((e) => `• **${e.name}** (${e.ageNote})`).join("\n") || "• **SSC CHSL / TNPSC Group 4 / NDA** (depending on exact age & class 10/12 completion)"}\n\nAlways verify live notification dates and category relaxations on official commission websites.`,
        actions: [
          { label: "Open Gov Exams Checker", route: "gov-exams" }
        ]
      };
    }

    if (q.includes("eligibility") || q.includes("improve")) {
      const topGap = almostOpps[0];
      const gapDetail = topGap
        ? `For **${topGap.opp.position}**, you only need: ${topGap.eval.missingCriteria.join("; ")}.`
        : "Keep adding verified skills and projects in your Roadmap & Resume.";

      return {
        text: `Your **overall career readiness is ${progress.overallReadiness}%**, while job/internship eligibility is evaluated **per opportunity** against real criteria.\n\nRight now you are **Eligible** for **${progress.opportunitiesSummary.internshipsEligible} internships** and **${progress.opportunitiesSummary.jobsEligible} jobs**, and **Almost Eligible** for **${almostOpps.length}** more.\n\n**Fastest win:** ${gapDetail}`,
        actions: [
          { label: "Check Eligibility Tracker", route: "eligibility" },
          { label: "Explore Job Matches", route: "jobs" }
        ]
      };
    }

    if (q.includes("free course") || q.includes("resource") || q.includes("budget") || q.includes("scholarship")) {
      return {
        text: `You have access to **100% free** platforms curated for your budget:\n\n• **freeCodeCamp & YouTube (CodeWithHarry, StatQuest)** — Zero cost\n• **NPTEL & SWAYAM** — Free IIT/university lectures\n• **Microsoft Learn, AWS Skill Builder & Cisco NetAcad** — Free cloud & cyber training\n• **Scholarships**: Check NSP & AICTE schemes in our Scholarships navigator.`,
        actions: [
          { label: "Browse Free Resources", route: "resources" },
          { label: "Explore Scholarships", route: "scholarships" }
        ]
      };
    }

    if (q.includes("portfolio") || q.includes("resume")) {
      return {
        text: `A strong student portfolio needs **3 focused projects**, each explaining:\n1. The problem you solved\n2. Tools/skills used\n3. Live demo or GitHub link\n\nYou have **${progress.stages.projectsDone}** project(s) logged so far. Add them in our Resume & Portfolio Builder and export a crisp PDF!`,
        actions: [
          { label: "Open Resume & Portfolio Builder", route: "resume" }
        ]
      };
    }

    return {
      text: `Hi **${name}**! Here is your live snapshot (Demo Mode):\n\n• **Top Career Match**: ${topCareer.title} (${topCareer.compatibility}% illustrative match)\n• **Career Readiness**: ${progress.overallReadiness}% | **Streak**: ${state.gamification.streakDays} days\n• **Eligible Opportunities**: ${progress.opportunitiesSummary.internshipsEligible} internships, ${progress.opportunitiesSummary.jobsEligible} jobs\n\nTry asking about *"Which skills should I learn next?"*, *"How can I improve my job eligibility?"*, or *"Can I apply for government exams?"*.`,
      actions: [
        { label: "View Student Dashboard", route: "dashboard" },
        { label: "Open Skill Roadmap", route: "roadmap" }
      ]
    };
  };
})(window);
