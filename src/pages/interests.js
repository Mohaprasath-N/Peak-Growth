(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.interests = function (state) {
    const selected = state.discovery.selectedInterests || [];
    const q = SkillPath.DiscoveryQuestionnaire;
    const analysis = SkillPath.analyzeInterests(state);
    const recs = SkillPath.recommendCareers(state);

    return `
      <div class="stack-lg">
        <!-- Header & Personalized Analysis Banner -->
        <div class="card" style="background:var(--gradient-subtle);border-color:rgba(139,92,246,0.32);">
          <div class="grid-2" style="align-items:center;">
            <div class="stack-sm">
              <span class="badge badge-violet" style="width:fit-content;">Interest & Hidden Talent Discovery</span>
              <h2 class="section-title">What excites you? Select all that apply (${selected.length} selected)</h2>
              <p class="muted" style="margin:0;font-size:0.88rem;">
                Primary Tendency: <strong>${analysis.primaryDomain}</strong> &bull; Secondary: <strong>${analysis.secondaryDomain}</strong>
              </p>
              <div class="notice notice-info" style="margin-top:4px;">
                <div><strong>Talent Analysis:</strong> ${analysis.hiddenTalents.join(" ")}</div>
              </div>
            </div>
            <div class="card" style="background:var(--bg-surface);">
              <div style="font-weight:700;font-size:0.88rem;margin-bottom:10px;">Domain Affinity Distribution</div>
              ${SkillPath.renderMetricBars(
                analysis.distribution.map((d) => ({ label: d.category, pct: d.percent, color: "#8b5cf6" }))
              )}
              <div class="flex-between" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);">
                <span style="font-size:0.8rem;">Top Domain Match: <strong>${recs[0].title}</strong></span>
                <button class="btn btn-primary btn-sm" data-nav="careers">See Career Matches →</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 22 Colorful Interest Cards -->
        <section>
          <div class="flex-between" style="margin-bottom:12px;">
            <h3 style="margin:0;font-size:1.08rem;">1. Choose Your Interests & Hobbies</h3>
            <span class="muted" style="font-size:0.82rem;">Click cards to select or deselect</span>
          </div>
          <div class="grid-auto" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;">
            ${SkillPath.InterestsData.map((item) => {
              const isSel = selected.includes(item.id);
              return `
                <button type="button" class="interest-card ${isSel ? "selected" : ""}" data-action="toggle-interest" data-interest-id="${item.id}">
                  <div class="interest-icon-box" style="background:${item.gradient};">
                    ${SkillPath.icon(item.icon, 20)}
                  </div>
                  <div style="min-width:0;flex:1;">
                    <div style="font-weight:700;font-size:0.88rem;line-height:1.3;">${item.name}</div>
                    <div style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;">${item.category}</div>
                  </div>
                  ${isSel ? `<span style="color:var(--brand-cyan-bright);">${SkillPath.icon("checkCircle", 16)}</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>
        </section>

        <!-- Interactive 6-Part Talent Questionnaire -->
        <section class="card stack-md">
          <div>
            <h3 class="section-title">2. Interactive Talent & Work-Style Questionnaire</h3>
            <p class="section-subtitle">Answer these 6 prompts to refine your personalized career recommendations.</p>
          </div>

          <div class="grid-2">
            <!-- Q1 Activities -->
            <div class="card" style="background:var(--bg-elevated);">
              <h4 style="margin:0 0 10px;font-size:0.9rem;">What activities do you enjoy?</h4>
              <div class="stack-sm">
                ${q.activitiesOptions.map((opt) => {
                  const checked = (state.discovery.activities || []).includes(opt);
                  return `
                    <label class="checkbox-row ${checked ? "checked" : ""}" style="padding:8px 10px;">
                      <input type="checkbox" data-action="toggle-discovery-array" data-field="activities" value="${opt}" ${checked ? "checked" : ""} />
                      <span style="font-size:0.82rem;">${opt}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Q2 Subjects -->
            <div class="card" style="background:var(--bg-elevated);">
              <h4 style="margin:0 0 10px;font-size:0.9rem;">What subjects do you love?</h4>
              <div class="stack-sm">
                ${q.subjectsOptions.map((opt) => {
                  const checked = (state.discovery.subjects || []).includes(opt);
                  return `
                    <label class="checkbox-row ${checked ? "checked" : ""}" style="padding:8px 10px;">
                      <input type="checkbox" data-action="toggle-discovery-array" data-field="subjects" value="${opt}" ${checked ? "checked" : ""} />
                      <span style="font-size:0.82rem;">${opt}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Q4 What would you like to learn -->
            <div class="card" style="background:var(--bg-elevated);">
              <h4 style="margin:0 0 10px;font-size:0.9rem;">What would you like to learn?</h4>
              <div class="stack-sm">
                ${q.learnGoalsOptions.map((opt) => {
                  const checked = (state.discovery.learnGoals || []).includes(opt);
                  return `
                    <label class="checkbox-row ${checked ? "checked" : ""}" style="padding:8px 10px;">
                      <input type="checkbox" data-action="toggle-discovery-array" data-field="learnGoals" value="${opt}" ${checked ? "checked" : ""} />
                      <span style="font-size:0.82rem;">${opt}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Q5 & Q6 Work Style & Collaboration -->
            <div class="card stack-md" style="background:var(--bg-elevated);">
              <div>
                <h4 style="margin:0 0 8px;font-size:0.9rem;">Preferred work orientation</h4>
                <div class="grid-2" style="gap:8px;">
                  ${q.workStyles.map((ws) => `
                    <button type="button" class="btn ${state.discovery.workStyle === ws.id ? "btn-primary" : "btn-secondary"} btn-sm"
                      style="justify-content:flex-start;text-align:left;white-space:normal;height:auto;padding:8px 10px;"
                      data-action="set-discovery-field" data-field="workStyle" data-value="${ws.id}">
                      <div>
                        <div style="font-weight:700;">${ws.label}</div>
                        <div style="font-size:0.7rem;opacity:0.82;font-weight:400;">${ws.desc}</div>
                      </div>
                    </button>
                  `).join("")}
                </div>
              </div>

              <div>
                <h4 style="margin:0 0 8px;font-size:0.9rem;">Independent vs Team preference</h4>
                <div class="flex-row">
                  ${q.collaborationModes.map((cm) => `
                    <button type="button" class="btn ${state.discovery.collaborationMode === cm.id ? "btn-primary" : "btn-secondary"} btn-sm"
                      data-action="set-discovery-field" data-field="collaborationMode" data-value="${cm.id}">
                      ${cm.label}
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>

          <!-- Q3 Current Skills & Proficiency -->
          <div class="card" style="background:var(--bg-elevated);">
            <h4 style="margin:0 0 6px;font-size:0.95rem;">What skills do you already possess? (Select & set proficiency)</h4>
            <p class="muted" style="margin:0 0 12px;font-size:0.8rem;">These directly count toward your Job & Internship Eligibility checks.</p>
            <div class="grid-3" style="gap:10px;">
              ${SkillPath.SkillCatalog.map((sk) => {
                const level = (state.discovery.possessedSkills || {})[sk] || "";
                return `
                  <div class="flex-between" style="padding:8px 10px;border-radius:8px;background:var(--bg-surface);border:1px solid ${level ? "var(--brand-blue)" : "var(--border-subtle)"};gap:8px;">
                    <span style="font-size:0.8rem;font-weight:${level ? "700" : "500"};">${sk}</span>
                    <select class="select" style="width:116px;padding:4px 6px;font-size:0.74rem;" data-action="set-skill-proficiency" data-skill="${sk}">
                      <option value="" ${!level ? "selected" : ""}>None</option>
                      <option value="Beginner" ${level === "Beginner" ? "selected" : ""}>Beginner</option>
                      <option value="Intermediate" ${level === "Intermediate" ? "selected" : ""}>Intermediate</option>
                      <option value="Advanced" ${level === "Advanced" ? "selected" : ""}>Advanced</option>
                    </select>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </section>
      </div>
    `;
  };
})(window);
