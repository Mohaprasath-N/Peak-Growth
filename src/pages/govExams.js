(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  let checkerOverrides = {
    useCustom: false,
    age: 21,
    educationLevel: "Undergraduate"
  };

  SkillPath.Pages["gov-exams"] = function (state) {
    const checkAge = checkerOverrides.useCustom ? checkerOverrides.age : (state.profile.age || 19);
    const checkEdu = checkerOverrides.useCustom ? checkerOverrides.educationLevel : (state.profile.educationLevel || "Undergraduate");

    return `
      <div class="stack-lg">
        <!-- Personalized Eligibility Checker -->
        <div class="card stack-md" style="background:var(--gradient-subtle);border-color:rgba(6,182,212,0.32);">
          <div class="flex-between">
            <div>
              <h2 class="section-title">Government Jobs & Competitive Exams Navigator</h2>
              <p class="section-subtitle">Explore UPSC, SSC, Banking, Railways, TNPSC, GATE & Defence exams with personalized eligibility checks.</p>
            </div>
            <span class="badge badge-cyan">Checking: Age ${checkAge} • ${checkEdu}</span>
          </div>

          <div class="grid-3" style="align-items:end;gap:12px;">
            <div class="form-field">
              <label class="form-label">Check Age (Years)</label>
              <input class="input" type="number" min="15" max="45" value="${checkAge}" data-gov-check="age" />
            </div>
            <div class="form-field">
              <label class="form-label">Qualification Level</label>
              <select class="select" data-gov-check="educationLevel">
                ${["School", "Diploma", "Undergraduate", "Postgraduate"].map((e) => `<option value="${e}" ${checkEdu === e ? "selected" : ""}>${e}</option>`).join("")}
              </select>
            </div>
            <div class="flex-row">
              <button class="btn btn-secondary btn-sm" data-action="reset-gov-checker">Use My Saved Profile</button>
            </div>
          </div>

          <div class="notice notice-info" style="padding:10px 12px;font-size:0.8rem;">
            <div>
              <strong>Transparency Note:</strong> Cards distinguish between <strong>Sample Open Window (Demo)</strong> and <strong>General Exam Info</strong>. Age relaxations (OBC/SC/ST/PwBD/Ex-Servicemen) and exact cut-off dates vary by official notification—always verify on the official commission portal linked on each card.
            </div>
          </div>
        </div>

        <!-- Exam Cards -->
        <div class="grid-2">
          ${SkillPath.GovExamsData.map((exam) => {
            const res = SkillPath.evaluateGovExamEligibility(exam, checkAge, checkEdu);
            const badgeCls = res.status === "eligible" ? "badge-success" : res.status === "upcoming" ? "badge-warning" : "badge-danger";

            return `
              <article class="card card-hover stack-sm">
                <div class="flex-between" style="align-items:flex-start;">
                  <div>
                    <div class="flex-row" style="margin-bottom:5px;">
                      <span class="badge ${badgeCls}">${res.label}</span>
                      <span class="badge ${exam.isOpenSample ? "badge-cyan" : "badge-neutral"}">${exam.applicationStatus}</span>
                    </div>
                    <h3 style="margin:0;font-size:1.06rem;">${exam.name}</h3>
                    <div class="muted" style="font-size:0.8rem;">${exam.authority} • ${exam.category}</div>
                  </div>
                </div>

                <div class="card" style="padding:10px 12px;background:var(--bg-elevated);font-size:0.8rem;">
                  <strong>Personalized Check:</strong> ${res.reasons.join(" • ")}
                </div>

                <div style="font-size:0.81rem;color:var(--text-secondary);" class="stack-sm">
                  <div><strong>Min Qualification:</strong> ${exam.minEducationText}</div>
                  <div><strong>Age Window:</strong> ${exam.ageNote}</div>
                  <div><strong>Exam Pattern:</strong> ${exam.examPattern}</div>
                  <div><strong>Syllabus Highlights:</strong> ${exam.syllabus}</div>
                  <div><strong>Selection Process:</strong> ${exam.selectionProcess}</div>
                  <div><strong>Prep Resources:</strong> ${exam.prepResources.join(", ")}</div>
                  <div><strong>Notification / Deadline:</strong> ${exam.deadlineNote}</div>
                </div>

                <div class="flex-between" style="margin-top:auto;padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <span class="muted" style="font-size:0.75rem;">Official Commission Portal</span>
                  <a class="btn btn-primary btn-sm" href="${exam.officialUrl}" target="_blank" rel="noopener noreferrer">
                    Official Notification ${SkillPath.icon("externalLink", 13)}
                  </a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  SkillPath.Pages.govExamsHandlers = {
    setOverride(field, val) {
      checkerOverrides.useCustom = true;
      checkerOverrides[field] = field === "age" ? Number(val) : val;
    },
    reset() {
      checkerOverrides.useCustom = false;
    }
  };
})(window);
