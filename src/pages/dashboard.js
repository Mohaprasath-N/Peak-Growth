(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.dashboard = function (state) {
    const p = state.profile;
    const prog = SkillPath.computeCareerProgress(state);
    const recs = SkillPath.recommendCareers(state);
    const analysis = SkillPath.analyzeInterests(state);

    return `
      <div class="stack-lg">
        <!-- Welcome & Profile Header -->
        <div class="card flex-between" style="background:var(--gradient-subtle);border-color:rgba(59,130,246,0.3);">
          <div>
            <div class="flex-row" style="margin-bottom:6px;">
              <span class="badge badge-blue">${p.educationLevel} • ${p.stream}</span>
              <span class="badge badge-cyan">Budget: ${p.preferredBudget}</span>
              ${p.firstGenStudent ? `<span class="badge badge-violet">First-Gen Scholar</span>` : ""}
            </div>
            <h2 style="margin:0;font-size:1.45rem;font-weight:800;">Welcome back, ${p.fullName || "Student"}</h2>
            <p class="muted" style="margin:4px 0 0;font-size:0.88rem;">
              ${p.yearOfStudy || ""} ${p.institution ? `at ${p.institution}` : ""} • ${p.location || "Location not set"} • Score: ${SkillPath.getNormalizedPercentage(p)}%
            </p>
          </div>
          <div class="flex-row">
            <button class="btn btn-secondary btn-sm" data-nav="register">Edit Profile</button>
            <button class="btn btn-primary btn-sm" data-nav="assistant">${SkillPath.icon("bot", 15)} Ask PathFinder AI</button>
          </div>
        </div>

        <!-- KPI Row -->
        <div class="grid-4">
          <div class="card">
            <div class="kpi-label">Career Readiness</div>
            <div class="kpi-value text-gradient" style="margin:6px 0;">${prog.overallReadiness}%</div>
            <div class="progress-track"><div class="progress-fill" style="width:${prog.overallReadiness}%;"></div></div>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-top:6px;">Target: ${prog.career.title}</div>
          </div>
          <div class="card">
            <div class="kpi-label">Top AI Career Match</div>
            <div style="font-size:1.15rem;font-weight:800;margin:6px 0;">${recs[0].title}</div>
            <span class="badge badge-cyan">${recs[0].compatibility}% illustrative match</span>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-top:6px;">${recs[0].domain}</div>
          </div>
          <div class="card">
            <div class="kpi-label">Eligible Right Now</div>
            <div class="kpi-value" style="margin:6px 0;color:var(--success);">
              ${prog.opportunitiesSummary.internshipsEligible + prog.opportunitiesSummary.jobsEligible}
            </div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">
              ${prog.opportunitiesSummary.internshipsEligible} internships • ${prog.opportunitiesSummary.jobsEligible} jobs
            </div>
            <div style="font-size:0.74rem;color:var(--warning);margin-top:4px;">+${prog.opportunitiesSummary.internshipsAlmost + prog.opportunitiesSummary.jobsAlmost} almost eligible</div>
          </div>
          <div class="card">
            <div class="kpi-label">Learning Streak & XP</div>
            <div class="kpi-value" style="margin:6px 0;">🔥 ${state.gamification.streakDays}d</div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--brand-violet);">${state.gamification.xp} XP • Level ${prog.level}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);margin-top:4px;">${state.gamification.learningHours} hrs logged</div>
          </div>
        </div>

        <!-- Middle Analytics Grid -->
        <div class="grid-2">
          <div class="card stack-md">
            <div class="flex-between">
              <div>
                <h3 style="margin:0;font-size:1rem;">Readiness Breakdown</h3>
                <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">Live progress from your roadmap, projects & certifications</p>
              </div>
              <button class="btn btn-ghost btn-sm" data-nav="eligibility">Details →</button>
            </div>
            ${SkillPath.renderMetricBars(prog.subMetrics)}
          </div>

          <div class="card stack-md">
            <div class="flex-between">
              <div>
                <h3 style="margin:0;font-size:1rem;">Weekly Study Activity</h3>
                <p class="muted" style="margin:2px 0 0;font-size:0.8rem;">Weekly Goal: ${state.gamification.weeklySkillsDone}/${state.gamification.weeklySkillsGoal} skills completed</p>
              </div>
              <button class="btn btn-primary btn-sm" data-action="log-study-session">+ Log Study (+25 XP)</button>
            </div>
            ${SkillPath.renderWeeklyBarChart(state.gamification.streakDays)}
          </div>
        </div>

        <!-- Recommendations & Next Steps -->
        <div class="grid-2">
          <div class="card stack-sm">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Recommended Careers for You</h3>
              <button class="btn btn-ghost btn-sm" data-nav="careers">Compare All →</button>
            </div>
            ${recs.slice(0, 4).map((c) => `
              <div class="flex-between" style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                <div>
                  <div style="font-weight:700;font-size:0.9rem;">${c.title} ${c.emerging ? `<span class="badge badge-violet" style="font-size:0.65rem;">Emerging</span>` : ""}</div>
                  <div style="font-size:0.76rem;color:var(--text-muted);">${c.reasons[0]}</div>
                </div>
                <div class="flex-row">
                  <span class="badge badge-cyan mono">${c.compatibility}%</span>
                  <button class="btn btn-secondary btn-sm" data-action="set-target-career" data-career-id="${c.id}">Roadmap</button>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="card stack-sm">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Your Interest & Talent Profile</h3>
              <button class="btn btn-ghost btn-sm" data-nav="interests">Update Interests →</button>
            </div>
            <p class="muted" style="margin:0;font-size:0.84rem;">
              Work Style: <strong>${analysis.workStyle}</strong> • Collaboration: <strong>${analysis.collaborationMode}</strong>
            </p>
            <div class="flex-row">
              ${(state.discovery.selectedInterests || []).map((id) => {
                const it = SkillPath.InterestsData.find((x) => x.id === id);
                return it ? `<span class="pill-tag">${it.name}</span>` : "";
              }).join("") || `<span class="muted" style="font-size:0.84rem;">No interests selected yet.</span>`}
            </div>
            <div class="notice notice-info" style="margin-top:6px;">
              <div><strong>Hidden Talent Insight:</strong> ${analysis.hiddenTalents[0]}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  };
})(window);
