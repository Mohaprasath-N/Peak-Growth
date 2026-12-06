(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  let categoryFilter = "All";

  SkillPath.Pages.scholarships = function (state) {
    const p = state.profile;
    const categories = ["All", ...new Set(SkillPath.ScholarshipsData.map((s) => s.category))];
    const list = SkillPath.ScholarshipsData.filter((s) => categoryFilter === "All" || s.category === categoryFilter);

    const pct = SkillPath.getNormalizedPercentage(p);
    const isLowIncome = ["Below ₹2.5L", "₹2.5L – ₹5L"].includes(p.incomeRange);

    return `
      <div class="stack-lg">
        <div class="notice notice-info">
          <span style="color:var(--info);">${SkillPath.icon("shield", 19)}</span>
          <div>
            <strong>Supportive Financial Matching:</strong> Your educational & optional financial details (${p.educationLevel}, Budget: <strong>${p.preferredBudget}</strong>${p.firstGenStudent ? ", First-Gen Student" : ""}) are used strictly to highlight affordable learning and scholarship schemes. Always verify live deadlines and document rules on official portals.
          </div>
        </div>

        <div class="card flex-between">
          <div>
            <h2 class="section-title">Scholarships & Affordable Learning Opportunities</h2>
            <p class="section-subtitle">National Scholarship Portal (NSP), State schemes, College aid, Skill India & Coursera Financial Aid.</p>
          </div>
          <select class="select" style="width:auto;min-width:240px;" data-action="filter-scholarship-cat">
            ${categories.map((c) => `<option value="${c}" ${categoryFilter === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>

        <div class="grid-2">
          ${list.map((sch) => {
            const eduMatch = sch.minEducation.includes(p.educationLevel);
            const pctMatch = pct >= sch.minPercentage;
            const likelyMatch = eduMatch && pctMatch && (!sch.incomeLimitValue || isLowIncome || p.scholarshipNeeded);

            return `
              <article class="card card-hover stack-sm">
                <div class="flex-between">
                  <span class="badge badge-violet">${sch.category}</span>
                  <span class="badge ${likelyMatch ? "badge-success" : "badge-neutral"}">
                    ${likelyMatch ? "Profile Match (Verify Rules)" : "Open Reference"}
                  </span>
                </div>
                <h3 style="margin:0;font-size:1.05rem;">${sch.name}</h3>
                <div class="muted" style="font-size:0.8rem;">Provider: ${sch.provider}</div>

                <div class="card" style="padding:10px 12px;background:var(--bg-elevated);font-size:0.82rem;">
                  <strong>Benefits:</strong> ${sch.benefits}
                </div>

                <div style="font-size:0.81rem;color:var(--text-secondary);" class="stack-sm">
                  <div><strong>Eligibility:</strong> ${sch.eligibilitySummary}</div>
                  <div><strong>Required Documents:</strong> ${sch.documents.join(", ")}</div>
                  <div><strong>Timeline:</strong> ${sch.deadline}</div>
                </div>

                <div class="notice notice-warning" style="padding:8px 10px;font-size:0.76rem;">
                  <div><strong>Verification Status:</strong> ${sch.verificationStatus}</div>
                </div>

                <div class="flex-between" style="margin-top:auto;padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <span class="muted" style="font-size:0.75rem;">Official Portal</span>
                  <a class="btn btn-primary btn-sm" href="${sch.url}" target="_blank" rel="noopener noreferrer">
                    Apply / Verify ${SkillPath.icon("externalLink", 13)}
                  </a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  SkillPath.Pages.scholarshipsHandlers = {
    setCategory(val) {
      categoryFilter = val;
    }
  };
})(window);
