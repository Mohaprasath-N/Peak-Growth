(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.roadmap = function (state) {
    const prog = SkillPath.computeCareerProgress(state);
    const career = prog.career;
    const sp = state.skillProgress || {};

    const pipelineStages = [
      { label: "Beginner", sub: `${prog.stages.beginnerPct}%`, done: prog.stages.beginnerPct >= 80, active: prog.stages.beginnerPct > 0 },
      { label: "Intermediate", sub: `${prog.stages.intermediatePct}%`, done: prog.stages.intermediatePct >= 80, active: prog.stages.intermediatePct > 0 },
      { label: "Advanced", sub: `${prog.stages.advancedPct}%`, done: prog.stages.advancedPct >= 80, active: prog.stages.advancedPct > 0 },
      { label: "Projects", sub: `${prog.stages.projectsDone}/3 built`, done: prog.stages.projectsDone >= 3, active: prog.stages.projectsDone > 0 },
      { label: "Certification", sub: `${prog.stages.certsDone} earned`, done: prog.stages.certsDone >= 1, active: prog.stages.certsDone > 0 },
      { label: "Internship", sub: `${prog.stages.internshipsEligible} eligible`, done: prog.stages.internshipsEligible >= 1, active: prog.stages.internshipsEligible > 0 },
      { label: "Job Ready", sub: `${prog.stages.jobsEligible} eligible`, done: prog.stages.jobsEligible >= 1, active: prog.overallReadiness >= 80 }
    ];

    const relatedResources = SkillPath.ResourcesData.filter((r) => r.domain === career.domain).slice(0, 4);

    function renderLevelGroup(title, badgeCls, modules) {
      return `
        <div class="card stack-sm">
          <div class="flex-between">
            <span class="badge ${badgeCls}">${title}</span>
            <span class="muted" style="font-size:0.78rem;">Adjust slider or click Complete</span>
          </div>
          <div class="stack-sm">
            ${modules.map((m) => {
              const val = sp[m.id] || 0;
              return `
                <div style="padding:12px;border-radius:10px;background:var(--bg-elevated);border:1px solid ${val === 100 ? "rgba(16,185,129,0.4)" : "var(--border-subtle)"};">
                  <div class="flex-between" style="margin-bottom:6px;">
                    <div>
                      <strong style="font-size:0.9rem;">${m.name}</strong>
                      <span class="muted" style="font-size:0.76rem;margin-left:8px;">~${m.hours} hrs</span>
                    </div>
                    <div class="flex-row">
                      <span class="mono" style="font-weight:700;font-size:0.84rem;color:${val === 100 ? "var(--success)" : "var(--brand-cyan-bright)"};">${val}%</span>
                      <button class="btn ${val === 100 ? "btn-success" : "btn-secondary"} btn-sm"
                        data-action="toggle-skill-complete" data-module-id="${m.id}">
                        ${val === 100 ? "✓ Done" : "Mark 100%"}
                      </button>
                    </div>
                  </div>
                  <input type="range" min="0" max="100" step="5" value="${val}"
                    style="width:100%;accent-color:var(--brand-blue);"
                    data-action="set-skill-pct" data-module-id="${m.id}" aria-label="Completion percentage for ${m.name}" />
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="stack-lg">
        <!-- Career Selector & Pipeline -->
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <span class="badge badge-blue" style="margin-bottom:4px;">Personalized Skill Development Roadmap</span>
              <h2 class="section-title">${career.title}</h2>
              <p class="section-subtitle">${career.summary}</p>
            </div>
            <div class="form-field" style="min-width:240px;">
              <label class="form-label">Switch Target Career</label>
              <select class="select" data-action="select-roadmap-career">
                ${SkillPath.CareersData.map((c) => `<option value="${c.id}" ${c.id === career.id ? "selected" : ""}>${c.title}</option>`).join("")}
              </select>
            </div>
          </div>

          <!-- 7-Stage Visual Roadmap -->
          <div class="roadmap-pipeline">
            ${pipelineStages.map((st, idx) => `
              <div class="pipeline-stage ${st.done ? "completed" : st.active ? "reached" : ""}">
                <div style="font-size:0.72rem;color:var(--text-muted);font-weight:700;">Stage ${idx + 1}</div>
                <div style="font-weight:700;font-size:0.86rem;margin:3px 0;">${st.label}</div>
                <div class="mono" style="font-size:0.76rem;color:${st.done ? "var(--success)" : "var(--brand-cyan-bright)"};">${st.sub}</div>
              </div>
              ${idx < pipelineStages.length - 1 ? `<span style="color:var(--text-muted);font-weight:700;">→</span>` : ""}
            `).join("")}
          </div>
        </div>

        <!-- Skill Tiers -->
        ${renderLevelGroup("Beginner-Level Skills", "badge-cyan", career.skillLevels.beginner)}
        ${renderLevelGroup("Intermediate-Level Skills", "badge-blue", career.skillLevels.intermediate)}
        ${renderLevelGroup("Advanced-Level Skills", "badge-violet", career.skillLevels.advanced)}

        <!-- Projects, Exercises, Resources & Certs -->
        <div class="grid-2">
          <div class="card stack-sm">
            <h3 style="margin:0;font-size:1rem;">Recommended Projects & Practical Exercises</h3>
            <div class="stack-sm">
              ${career.projects.map((p) => {
                const done = (state.completedProjects || []).includes(p.id);
                return `
                  <label class="checkbox-row ${done ? "checked" : ""}">
                    <input type="checkbox" data-action="toggle-project" data-project-id="${p.id}" ${done ? "checked" : ""} />
                    <div style="flex:1;">
                      <div style="font-weight:700;font-size:0.86rem;">${p.title}</div>
                      <span class="badge badge-neutral" style="margin-top:4px;">${p.difficulty}</span>
                    </div>
                  </label>
                `;
              }).join("")}
            </div>
            <div style="margin-top:8px;">
              <div style="font-size:0.8rem;font-weight:700;margin-bottom:6px;">Hands-On Practical Exercises</div>
              <ul style="margin:0;padding-left:18px;font-size:0.82rem;color:var(--text-secondary);">
                ${career.exercises.map((ex) => `<li>${ex}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="card stack-sm">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Resources & Recommended Certificates</h3>
              <button class="btn btn-ghost btn-sm" data-nav="resources">All Resources →</button>
            </div>
            <div class="stack-sm">
              ${relatedResources.map((r) => `
                <div class="flex-between" style="padding:9px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                  <div>
                    <div style="font-weight:700;font-size:0.84rem;">${r.title}</div>
                    <div style="font-size:0.74rem;color:var(--text-muted);">${r.provider} • ${r.priceLabel}</div>
                  </div>
                  <a class="btn btn-secondary btn-sm" href="${r.url}" target="_blank" rel="noopener noreferrer">Open ${SkillPath.icon("externalLink", 13)}</a>
                </div>
              `).join("")}
            </div>
            <div class="card" style="padding:12px;background:var(--bg-elevated);margin-top:4px;">
              <div style="font-size:0.78rem;font-weight:700;margin-bottom:4px;">Recommended Certificates</div>
              <ul style="margin:0;padding-left:18px;font-size:0.8rem;color:var(--text-secondary);">
                ${career.requiredCertifications.map((rc) => `<li>${rc}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;
  };
})(window);
