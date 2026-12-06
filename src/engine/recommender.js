(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  /**
   * Computes personalized interest analysis from selected interests + questionnaire.
   * Never uses income, gender, location, or educational board to gate interests.
   */
  SkillPath.analyzeInterests = function (state) {
    const selectedIds = state.discovery.selectedInterests || [];
    const interestsMap = {};
    SkillPath.InterestsData.forEach((item) => {
      interestsMap[item.id] = item;
    });

    const categoryCounts = {
      Technical: 0,
      Analytical: 0,
      Creative: 0,
      Business: 0,
      "Public Service": 0
    };

    selectedIds.forEach((id) => {
      const item = interestsMap[id];
      if (item && categoryCounts[item.category] !== undefined) {
        categoryCounts[item.category] += 1;
      }
    });

    const preferredWorkStyle = state.discovery.workStyle || "Technical";
    if (categoryCounts[preferredWorkStyle] !== undefined) {
      categoryCounts[preferredWorkStyle] += 1.5;
    }

    const total = Object.values(categoryCounts).reduce((a, b) => a + b, 0) || 1;
    const distribution = Object.keys(categoryCounts).map((cat) => ({
      category: cat,
      percent: Math.round((categoryCounts[cat] / total) * 100)
    }));

    const sortedCats = [...distribution].sort((a, b) => b.percent - a.percent);
    const primaryDomain = sortedCats[0].category;
    const secondaryDomain = sortedCats[1] ? sortedCats[1].category : "Technical";

    const hiddenTalents = [];
    if (selectedIds.includes("gaming-esports") && !selectedIds.includes("game-dev")) {
      hiddenTalents.push("Your passion for Gaming & Esports pairs naturally with Game Development, Interactive UI, or Esports Analytics.");
    }
    if (selectedIds.includes("math-logic") && selectedIds.includes("trading-finance")) {
      hiddenTalents.push("Combining Math/Logic with Financial Markets points to high aptitude for Quantitative Finance & Data Analytics.");
    }
    if (selectedIds.includes("video-editing") || selectedIds.includes("content-creation")) {
      hiddenTalents.push("Creative storytelling + digital tools gives you an edge in Digital Marketing, UX Motion, and Creator Tech.");
    }
    if (selectedIds.includes("gov-services") && selectedIds.includes("comm-leadership")) {
      hiddenTalents.push("Public Service + Leadership is a strong foundation for UPSC/State Services and Public Policy roles.");
    }
    if (hiddenTalents.length === 0) {
      hiddenTalents.push(
        selectedIds.length > 0
          ? `Your blend of ${primaryDomain} and ${secondaryDomain} interests reveals cross-disciplinary adaptability.`
          : "Select 3 or more interest cards below to uncover personalized talent combinations."
      );
    }

    return {
      selectedCount: selectedIds.length,
      primaryDomain,
      secondaryDomain,
      distribution,
      workStyle: preferredWorkStyle,
      collaborationMode: state.discovery.collaborationMode || "Hybrid",
      hiddenTalents
    };
  };

  /**
   * Computes illustrative AI Career Recommendations (Demo Mode).
   * Strictly based on interests, skills, work style, and learning goals.
   */
  SkillPath.recommendCareers = function (state) {
    const selectedIds = state.discovery.selectedInterests || [];
    const possessedSkills = Object.keys(state.discovery.possessedSkills || {});
    const workStyle = state.discovery.workStyle || "Technical";
    const goalsText = (state.discovery.learnGoals || []).join(" ").toLowerCase();

    const results = SkillPath.CareersData.map((career) => {
      const matchedInterests = career.interestTags.filter((tag) => selectedIds.includes(tag));
      const matchedSkills = career.technicalSkills.filter((sk) => possessedSkills.includes(sk));

      // Transparent illustrative scoring formula
      const interestScore = career.interestTags.length
        ? (matchedInterests.length / Math.min(3, career.interestTags.length)) * 46
        : 15;
      const skillScore = career.technicalSkills.length
        ? (matchedSkills.length / Math.min(4, career.technicalSkills.length)) * 24
        : 10;
      const styleBonus = career.workStyle === workStyle ? 14 : 4;
      const goalBonus = goalsText && (
        goalsText.includes(career.domain.toLowerCase().split(" ")[0]) ||
        goalsText.includes(career.title.toLowerCase().split(" ")[0])
      ) ? 10 : 3;

      const rawScore = 38 + interestScore + skillScore + styleBonus + goalBonus;
      const compatibility = clamp(Math.round(rawScore), 42, 96);

      const reasons = [];
      if (matchedInterests.length > 0) {
        const names = matchedInterests
          .map((id) => {
            const found = SkillPath.InterestsData.find((i) => i.id === id);
            return found ? found.name : id;
          })
          .slice(0, 3);
        reasons.push(`Matches your interests in ${names.join(", ")}`);
      } else {
        reasons.push(`Explores adjacent skills in ${career.domain}`);
      }

      if (matchedSkills.length > 0) {
        reasons.push(`Leverages your existing skills: ${matchedSkills.slice(0, 3).join(", ")}`);
      } else {
        reasons.push(`Beginner-friendly entry path starting with ${career.skillLevels.beginner[0].name}`);
      }

      if (career.workStyle === workStyle) {
        reasons.push(`Aligns with your preferred ${workStyle} work style`);
      }

      const missingTechSkills = career.technicalSkills.filter((sk) => !possessedSkills.includes(sk));

      return {
        ...career,
        compatibility,
        matchedInterests,
        matchedSkills,
        missingTechSkills,
        reasons
      };
    });

    return results.sort((a, b) => b.compatibility - a.compatibility);
  };
})(window);
