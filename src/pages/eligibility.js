(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.eligibility = function (state) {
    const prog = SkillPath.computeCareerProgress(state);
    const allOpps = SkillPath.OpportunitiesData.map((opp) => ({
      opp,
      ev: SkillPath.evaluateOpportunityEligibility(opp, state)
    }));

    return `
      <div class="stack-lg">
        <!-- Hero Progress Dashboard: My Career Progress -->
        <div class="card" style="background:var(--gradient-subtle);border-color:rgba(59,130,246,0.32);">
          <div class="grid-2" style="align-items:center;">
            <div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap;">
              ${SkillPath.renderProgressRing(prog.overallReadiness, 136, "Career Readiness", "#3b82f6")}
              <div class="stack-sm">
                <span class="badge badge-blue" style="width:fit-content;">My Career Progress</span>
                <h2 style="margin:0;font-size:1.4rem;font-weight:800;">Target: ${prog.career.title}</h2>
                <div class="muted" style="font-size:0.86rem;">
                  Skills: <strong>${prog.stages.beginnerPct}%</strong> beginner •
                  Projects: <strong>${prog.stages.projectsDone}/3</strong> •
                  Certifications: <strong>${prog.stages.certsDone}</strong> •
                  Hours: <strong>${state.gamification.learningHours}h</strong>
                </div>
              </div>
            </div>

            <div class="card" style="background:var(--bg-surface);">
              ${SkillPath.renderMetricBars(prog.subMetrics)}
            </div>
          </div>
        </div>

        <!-- Independent Job & Internship Eligibility Tracker Notice & Breakdown -->
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <h3 class="section-title">Real Opportunity Eligibility Status</h3>
              <p class="section-subtitle">Determined separately using each opportunity's actual requirements—never from your overall readiness percentage.</p>
            </div>
            <div class="flex-row">
              <button class="btn btn-secondary btn-sm" data-nav="internships">Internships (${prog.opportunitiesSummary.internshipsEligible} Eligible)</button>
              <button class="btn btn-secondary btn-sm" data-nav="jobs">Jobs (${prog.opportunitiesSummary.jobsEligible} Eligible)</button>
            </div>
          </div>

          <div class="grid-3">
            ${["eligible", "almost", "not-eligible"].map((tier) => {
              const list = allOpps.filter((x) => x.ev.status === tier);
              const title = tier === "eligible" ? "Eligible Right Now" : tier === "almost" ? "Almost Eligible" : "Not Yet Eligible";
              const badge = tier === "eligible" ? "badge-success" : tier === "almost" ? "badge-warning" : "badge-danger";
              return `
                <div class="card" style="background:var(--bg-elevated);">
                  <div class="flex-between" style="margin-bottom:10px;">
                    <span class="badge ${badge}">${title}</span>
                    <strong class="mono">${list.length}</strong>
                  </div>
                  <div class="stack-sm">
                    ${list.slice(0, 4).map(({ opp }) => `
                      <div class="flex-between" style="font-size:0.8rem;padding:7px 9px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);">
                        <div style="min-width:0;">
                          <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${opp.position}</div>
                          <div style="font-size:0.72rem;color:var(--text-muted);">${opp.type.toUpperCase()} • ${opp.company}</div>
                        </div>
                        <button class="btn btn-ghost btn-sm" data-action="open-eligibility-modal" data-opp-id="${opp.id}">Check</button>
                      </div>
                    `).join("") || `<span class="muted" style="font-size:0.8rem;">None in this tier</span>`}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Interactive Personalized Checklist -->
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <h3 class="section-title">Career-Ready Milestone Checklist (${prog.checklistDone}/${prog.checklistTotal})</h3>
              <p class="section-subtitle">Check off milestones as you complete them—your readiness dashboard updates automatically.</p>
            </div>
            <span class="badge badge-cyan mono">${prog.checklistPct}% Checklist Done</span>
          </div>

          <div class="grid-2">
            ${SkillPath.ChecklistDefinitions.map((item) => {
              const checked = Boolean(state.checklist[item.id]);
              return `
                <label class="checkbox-row ${checked ? "checked" : ""}">
                  <input type="checkbox" data-action="toggle-checklist" data-check-id="${item.id}" ${checked ? "checked" : ""} />
                  <div class="flex-between" style="flex:1;">
                    <span style="font-weight:600;font-size:0.88rem;${checked ? "text-decoration:line-through;opacity:0.8;" : ""}">${item.label}</span>
                    <span class="pill-tag">${item.category}</span>
                  </div>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  };
})(window);
