(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  /**
   * Normalizes percentage or CGPA (out of 10) to an approximate percentage for comparison.
   */
  SkillPath.getNormalizedPercentage = function (profile) {
    const val = Number(profile.academicScore) || 0;
    if (profile.scoreType === "CGPA") {
      return Math.min(100, Math.round(val * 9.5 * 10) / 10);
    }
    return Math.min(100, val);
  };

  /**
   * Collects all skills the student has demonstrated:
   * either listed in possessedSkills OR >= 60% completed on their Roadmap.
   */
  SkillPath.getEffectiveStudentSkills = function (state) {
    const skills = new Set(Object.keys(state.discovery.possessedSkills || {}));
    const sp = state.skillProgress || {};

    // Map high-progress roadmap modules back to canonical skill keywords
    const moduleSkillMap = {
      "ai-b1": "Python",
      "ai-i1": "Machine Learning",
      "ai-a1": "Deep Learning",
      "ai-a2": "Prompt Engineering",
      "ai-b3": "Git & GitHub",
      "se-b1": "HTML & CSS",
      "se-b2": "JavaScript",
      "se-i1": "React",
      "se-i2": "SQL",
      "se-i3": "Data Structures & Algorithms",
      "ds-b2": "SQL",
      "ds-b3": "Statistics & Probability",
      "ds-i1": "Python",
      "cy-b1": "Linux & Networking",
      "cy-b2": "Linux & Networking",
      "cy-b3": "Cybersecurity Basics",
      "cl-b1": "Linux & Networking",
      "cl-b2": "Cloud Fundamentals (AWS/Azure)",
      "ux-b2": "Figma / UI Design",
      "dm-b2": "SEO & Content Marketing",
      "fn-b2": "Financial Modeling & Excel"
    };

    Object.keys(sp).forEach((modId) => {
      if ((sp[modId] || 0) >= 60 && moduleSkillMap[modId]) {
        skills.add(moduleSkillMap[modId]);
      }
    });

    return Array.from(skills);
  };

  /**
   * Strictly evaluates a single sample opportunity against actual stated criteria.
   * NEVER uses arbitrary overall readiness % to compute eligibility.
   */
  SkillPath.evaluateOpportunityEligibility = function (opp, state) {
    const profile = state.profile || {};
    const studentSkills = SkillPath.getEffectiveStudentSkills(state);
    const earnedCertIds = state.earnedCertIds || [];
    const earnedCertNames = earnedCertIds.map((cid) => {
      const c = SkillPath.CertificationsCatalog.find((x) => x.id === cid);
      return c ? c.name : cid;
    });

    const studentPct = SkillPath.getNormalizedPercentage(profile);
    const metCriteria = [];
    const missingCriteria = [];
    let hardBlocker = false;

    // 1. Education qualification
    const eduOk = (opp.minEducation || []).includes(profile.educationLevel);
    if (eduOk) {
      metCriteria.push(`Education: ${profile.educationLevel} meets "${opp.minEducationLabel}"`);
    } else {
      hardBlocker = true;
      missingCriteria.push(`Education Qualification: Requires ${opp.minEducationLabel} (Current: ${profile.educationLevel || "Not specified"})`);
    }

    // 2. Academic percentage
    const pctOk = studentPct >= (opp.minPercentage || 0);
    if (pctOk) {
      metCriteria.push(`Academic Score: ${studentPct}% meets minimum ${opp.minPercentage}%`);
    } else {
      hardBlocker = true;
      missingCriteria.push(`Academic Score: Requires at least ${opp.minPercentage}% (Current: ${studentPct}%)`);
    }

    // 3. Required skills
    const reqSkills = opp.requiredSkills || [];
    const missingSkills = reqSkills.filter((sk) => !studentSkills.includes(sk));
    if (missingSkills.length === 0) {
      metCriteria.push(`Skills: All ${reqSkills.length} required skills verified (${reqSkills.join(", ")})`);
    } else {
      missingSkills.forEach((ms) => {
        missingCriteria.push(`Missing Skill: ${ms}`);
      });
      if (reqSkills.length - missingSkills.length > 0) {
        const have = reqSkills.filter((sk) => studentSkills.includes(sk));
        metCriteria.push(`Partial Skills Met: ${have.join(", ")}`);
      }
    }

    // 4. Required certifications
    const reqCerts = opp.requiredCerts || [];
    if (reqCerts.length > 0) {
      const hasCert = opp.certMatchMode === "any"
        ? reqCerts.some((rc) => earnedCertNames.includes(rc))
        : reqCerts.every((rc) => earnedCertNames.includes(rc));

      if (hasCert) {
        metCriteria.push(`Certification: Meets required credential (${reqCerts.join(" or ")})`);
      } else {
        missingCriteria.push(`Required Certification: Earn ${reqCerts.join(" or ")}`);
      }
    } else {
      metCriteria.push("Certification: No mandatory certificate required");
    }

    // 5. Experience
    const studentExp = (state.resume && state.resume.internships ? state.resume.internships.length : 0);
    if ((opp.minExperienceYears || 0) === 0 || studentExp > 0) {
      metCriteria.push(`Experience: Fresher / 0+ years requirement satisfied`);
    } else {
      hardBlocker = true;
      missingCriteria.push(`Experience: Requires ${opp.minExperienceYears}+ years`);
    }

    // 6. Location note
    if (opp.locationRule === "Remote" || opp.locationRule === "Remote-Friendly") {
      metCriteria.push(`Location: ${opp.location} (Accessible from ${profile.location || "anywhere"})`);
    } else {
      metCriteria.push(`Location Note: Role based in ${opp.location} (Relocation/local presence may apply)`);
    }

    // Final Categorization
    let status = "eligible";
    let statusLabel = "Eligible";
    let explanation = "You meet all verified mandatory criteria for this sample opportunity.";

    if (missingCriteria.length > 0) {
      if (hardBlocker || missingSkills.length > Math.ceil(reqSkills.length / 2) + 1) {
        status = "not-eligible";
        statusLabel = "Not Yet Eligible";
        explanation = hardBlocker
          ? "Mandatory education or academic percentage criteria are not currently met."
          : `You are currently missing ${missingSkills.length} of ${reqSkills.length} required skills.`;
      } else {
        status = "almost";
        statusLabel = "Almost Eligible";
        explanation = `You meet the education criteria and only need ${missingCriteria.length} item(s) to qualify.`;
      }
    }

    return {
      status,
      statusLabel,
      explanation,
      metCriteria,
      missingCriteria,
      missingSkills
    };
  };

  /**
   * Evaluates Government Exam eligibility based on age and educational level.
   */
  SkillPath.evaluateGovExamEligibility = function (exam, age, educationLevel) {
    const numAge = Number(age) || 0;
    const eduOk = (exam.minEducation || []).includes(educationLevel);
    const ageOk = numAge >= exam.minAge && numAge <= exam.maxAge;

    const reasons = [];
    if (eduOk) {
      reasons.push(`Education (${educationLevel}) satisfies requirement`);
    } else {
      reasons.push(`Requires ${exam.minEducationText} (Current: ${educationLevel})`);
    }

    if (ageOk) {
      reasons.push(`Age (${numAge}) is within ${exam.minAge}–${exam.maxAge} yrs general window`);
    } else if (numAge < exam.minAge) {
      reasons.push(`Minimum age is ${exam.minAge} years (you will be eligible in ${exam.minAge - numAge} year(s))`);
    } else {
      reasons.push(`Exceeds general upper age limit of ${exam.maxAge} years (check official category relaxations)`);
    }

    let status = "not-eligible";
    let label = "Not Yet Eligible";
    if (eduOk && ageOk) {
      status = "eligible";
      label = "Eligible (General Criteria)";
    } else if (eduOk || (numAge >= exam.minAge - 2 && numAge <= exam.maxAge)) {
      status = "upcoming";
      label = "Future / Partial Match";
    }

    return { status, label, eduOk, ageOk, reasons };
  };
})(window);
