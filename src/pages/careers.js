(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.careers = function (state) {
    const recs = SkillPath.recommendCareers(state);
    const compareIds = state.compareCareerIds || [];
    const compared = recs.filter((c) => compareIds.includes(c.id)).slice(0, 3);

    return `
      <div class="stack-lg">
        <div class="notice notice-info">
          <span style="color:var(--info);">${SkillPath.icon("alertCircle", 18)}</span>
          <div>
            <strong>Demo Mode Compatibility Notice:</strong> Match percentages (e.g., <em>${recs[0].title} – ${recs[0].compatibility}% compatibility</em>) are <strong>illustrative demo estimates</strong> computed from your selected interests, skills, and work style—not scientifically validated psychometric predictions.
          </div>
        </div>

        <!-- Side-by-Side Comparison Panel -->
        <section class="card stack-md">
          <div class="flex-between">
            <div>
              <h3 class="section-title">Side-by-Side Career Comparison</h3>
              <p class="section-subtitle">Select up to 3 careers below using "Compare" to inspect requirements side by side.</p>
            </div>
            <span class="badge badge-violet">${compared.length}/3 Selected</span>
          </div>

          ${compared.length >= 2 ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    ${compared.map((c) => `<th>${c.title} <span class="badge badge-cyan" style="margin-left:4px;">${c.compatibility}%</span></th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Domain & Style</strong></td>
                    ${compared.map((c) => `<td>${c.domain} (${c.workStyle})</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Learning Duration</strong></td>
                    ${compared.map((c) => `<td>${c.learningDuration}</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Qualifications</strong></td>
                    ${compared.map((c) => `<td>${c.qualifications}</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Core Technical Skills</strong></td>
                    ${compared.map((c) => `<td>${c.technicalSkills.join(", ")}</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Soft Skills</strong></td>
                    ${compared.map((c) => `<td>${c.softSkills.join(", ")}</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Progression</strong></td>
                    ${compared.map((c) => `<td>${c.progression.join(" → ")}</td>`).join("")}
                  </tr>
                  <tr>
                    <td><strong>Certifications</strong></td>
                    ${compared.map((c) => `<td>${c.requiredCertifications.join("; ")}</td>`).join("")}
                  </tr>
                </tbody>
              </table>
            </div>
          ` : `
            <p class="muted" style="margin:0;font-size:0.86rem;">Select at least 2 careers below to display the comparison matrix.</p>
          `}
        </section>

        <!-- Career Cards -->
        <section class="grid-2">
          ${recs.map((c, idx) => {
            const isTarget = state.targetCareerId === c.id;
            const isCompared = compareIds.includes(c.id);
            return `
              <article class="card card-hover stack-md" style="${isTarget ? "border-color:var(--brand-blue);" : ""}">
                <div class="flex-between" style="align-items:flex-start;">
                  <div>
                    <div class="flex-row" style="margin-bottom:6px;">
                      ${idx === 0 ? `<span class="badge badge-success">Top Match</span>` : ""}
                      ${c.emerging ? `<span class="badge badge-violet">Emerging Career</span>` : ""}
                      ${isTarget ? `<span class="badge badge-blue">Active Target</span>` : ""}
                    </div>
                    <h3 style="margin:0;font-size:1.15rem;">${c.title}</h3>
                    <div class="muted" style="font-size:0.82rem;">${c.domain} • ${c.learningDuration}</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="kpi-value text-gradient" style="font-size:1.55rem;">${c.compatibility}%</div>
                    <div style="font-size:0.7rem;color:var(--text-muted);">Demo Compatibility</div>
                  </div>
                </div>

                <p class="muted" style="margin:0;font-size:0.86rem;">${c.summary}</p>

                <div class="card" style="padding:12px;background:var(--bg-elevated);">
                  <div style="font-size:0.78rem;font-weight:700;margin-bottom:4px;">Why this matched you:</div>
                  <ul style="margin:0;padding-left:18px;font-size:0.8rem;color:var(--text-secondary);">
                    ${c.reasons.map((r) => `<li>${r}</li>`).join("")}
                  </ul>
                </div>

                <div>
                  <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">Required Technical & Soft Skills</div>
                  <div class="flex-row">
                    ${c.technicalSkills.map((sk) => {
                      const has = c.matchedSkills.includes(sk);
                      return `<span class="badge ${has ? "badge-success" : "badge-neutral"}">${has ? "✓ " : ""}${sk}</span>`;
                    }).join("")}
                    ${c.softSkills.map((sk) => `<span class="pill-tag">${sk}</span>`).join("")}
                  </div>
                </div>

                <div style="font-size:0.8rem;color:var(--text-secondary);">
                  <strong>Qualifications:</strong> ${c.qualifications}<br/>
                  <strong>Progression:</strong> ${c.progression.join(" → ")}<br/>
                  <strong>Relevant Internships:</strong> ${c.relevantInternships.join(", ")}
                </div>

                <div class="flex-between" style="padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <button class="btn ${isCompared ? "btn-primary" : "btn-ghost"} btn-sm" data-action="toggle-compare-career" data-career-id="${c.id}">
                    ${isCompared ? "✓ Comparing" : "+ Compare"}
                  </button>
                  <button class="btn btn-primary btn-sm" data-action="set-target-career" data-career-id="${c.id}">
                    ${isTarget ? "View Skill Roadmap →" : "Set Target & Open Roadmap →"}
                  </button>
                </div>
              </article>
            `;
          }).join("")}
        </section>
      </div>
    `;
  };
})(window);
