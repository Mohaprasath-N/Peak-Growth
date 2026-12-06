(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.home = function (state) {
    const recs = SkillPath.recommendCareers(state);
    const prog = SkillPath.computeCareerProgress(state);
    const personas = SkillPath.Store.getPersonasList();

    return `
      <div class="stack-lg">
        <!-- Hero Section -->
        <section class="hero-card">
          <div class="grid-2" style="align-items:center;gap:28px;">
            <div class="stack-md">
              <div class="flex-row">
                <span class="badge badge-cyan">${SkillPath.icon("sparkles", 13)} Peak Growth • AI-Powered Prototype</span>
                <span class="badge badge-violet">100% Inclusive & Budget-Aware</span>
              </div>
              <h1 style="margin:0;font-size:clamp(2rem,4vw,2.85rem);line-height:1.12;letter-spacing:-0.03em;font-weight:800;">
                Your Talent. Your Skills. <span class="text-gradient">Your Future.</span>
              </h1>
              <p class="muted" style="margin:0;font-size:1.02rem;max-width:56ch;">
                Discover your potential, build in-demand skills, track your career readiness, and unlock opportunities designed around you.
              </p>

              <div class="flex-row" style="padding-top:4px;">
                <button class="btn btn-primary btn-lg" data-nav="interests">
                  ${SkillPath.icon("compass", 18)} Discover My Career
                </button>
                <button class="btn btn-secondary btn-lg" data-nav="internships">
                  ${SkillPath.icon("rocket", 18)} Explore Opportunities
                </button>
                <button class="btn btn-ghost" data-nav="register">
                  ${SkillPath.icon("userPlus", 16)} Student Registration
                </button>
              </div>

              <div class="flex-row" style="padding-top:6px;">
                <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">Demo Persona:</span>
                <select class="select" style="width:auto;min-width:250px;padding:6px 10px;font-size:0.8rem;" data-action="switch-persona" aria-label="Switch demo student persona">
                  ${personas.map((p) => `<option value="${p.key}" ${state.activePersonaKey === p.key ? "selected" : ""}>${p.label}</option>`).join("")}
                  <option value="blank" ${state.activePersonaKey === "custom" ? "selected" : ""}>Start Blank / New Student</option>
                </select>
              </div>
            </div>

            <!-- Interactive Homepage Dashboard Preview -->
            <div class="glass-card" style="border-color:rgba(59,130,246,0.32);">
              <div class="flex-between" style="margin-bottom:14px;">
                <div>
                  <span class="badge badge-blue" style="margin-bottom:4px;">Live Dashboard Preview</span>
                  <h3 style="margin:0;font-size:1rem;">${state.profile.fullName || "New Student"}'s Snapshot</h3>
                </div>
                <button class="btn btn-ghost btn-sm" data-nav="dashboard">Open Full Dashboard →</button>
              </div>

              <div class="grid-2" style="gap:12px;margin-bottom:14px;">
                <div class="card" style="padding:14px;background:var(--bg-elevated);display:flex;align-items:center;gap:12px;">
                  ${SkillPath.renderProgressRing(prog.overallReadiness, 74, "", "#3b82f6")}
                  <div>
                    <div class="kpi-label">Career Readiness</div>
                    <div style="font-size:0.86rem;font-weight:700;">${prog.career.title}</div>
                    <div style="font-size:0.74rem;color:var(--text-muted);">${recs[0].compatibility}% illustrative match</div>
                  </div>
                </div>
                <div class="card" style="padding:14px;background:var(--bg-elevated);">
                  <div class="kpi-label">Opportunities Right Now</div>
                  <div class="kpi-value text-gradient" style="margin:4px 0;">
                    ${prog.opportunitiesSummary.internshipsEligible + prog.opportunitiesSummary.jobsEligible}
                  </div>
                  <div style="font-size:0.74rem;color:var(--text-secondary);">
                    ${prog.opportunitiesSummary.internshipsEligible} internships • ${prog.opportunitiesSummary.jobsEligible} jobs eligible
                  </div>
                </div>
              </div>

              <div class="stack-sm">
                ${recs.slice(0, 3).map((c) => `
                  <div class="flex-between" style="padding:9px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div>
                      <div style="font-size:0.85rem;font-weight:700;">${c.title}</div>
                      <div style="font-size:0.72rem;color:var(--text-muted);">${c.domain}</div>
                    </div>
                    <span class="badge badge-cyan mono">${c.compatibility}%</span>
                  </div>
                `).join("")}
              </div>
              <p style="margin:10px 0 0;font-size:0.72rem;color:var(--text-muted);">
                Illustrative demo compatibility scores based on your current profile & selected interests.
              </p>
            </div>
          </div>
        </section>

        <!-- Five Core Questions Differentiator -->
        <section>
          <div class="flex-between" style="margin-bottom:14px;">
            <div>
              <h2 class="section-title">Your Personal Career Companion</h2>
              <p class="section-subtitle">SkillPath AI continuously answers the five questions every student faces.</p>
            </div>
          </div>
          <div class="grid-3">
            ${[
              { q: "1. What am I interested in?", ans: `${(state.discovery.selectedInterests || []).length} interest areas mapped (${state.discovery.workStyle} style)`, nav: "interests", icon: "compass", btn: "Explore Interests" },
              { q: "2. What career is suitable for me?", ans: `Top match: ${recs[0].title} (${recs[0].compatibility}% demo match)`, nav: "careers", icon: "sparkles", btn: "View AI Matches" },
              { q: "3. What skills should I develop?", ans: `Target path: ${prog.career.title} (${prog.stages.beginnerPct}% beginner done)`, nav: "roadmap", icon: "map", btn: "Open Roadmap" },
              { q: "4. What am I eligible for right now?", ans: `${prog.opportunitiesSummary.internshipsEligible} sample internships & ${prog.opportunitiesSummary.jobsEligible} jobs`, nav: "eligibility", icon: "checkCircle", btn: "Check Eligibility" },
              { q: "5. What should I do next?", ans: `${prog.checklistDone}/${prog.checklistTotal} career-readiness milestones finished`, nav: "assistant", icon: "bot", btn: "Ask PathFinder AI" },
              { q: "6. Free Learning & Scholarships", ans: `Budget mode: ${state.profile.preferredBudget || "Free"} • Financial aid matched`, nav: "scholarships", icon: "graduationCap", btn: "View Scholarships" }
            ].map((item) => `
              <div class="card card-hover stack-sm">
                <div class="flex-row">
                  <span style="color:var(--brand-cyan-bright);">${SkillPath.icon(item.icon, 20)}</span>
                  <strong style="font-size:0.93rem;">${item.q}</strong>
                </div>
                <p class="muted" style="margin:0;font-size:0.84rem;flex:1;">${item.ans}</p>
                <div>
                  <button class="btn btn-secondary btn-sm" data-nav="${item.nav}">${item.btn} →</button>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  };
})(window);
