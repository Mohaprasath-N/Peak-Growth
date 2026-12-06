(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  const oppFilters = {
    status: "all",
    domain: "All",
    paid: "All",
    search: ""
  };

  function renderOpportunitiesPage(kind, state) {
    const isInternship = kind === "internship";
    const items = SkillPath.OpportunitiesData.filter((o) => o.type === kind);
    const domains = ["All", ...new Set(items.map((i) => i.domain))];

    const evaluated = items.map((opp) => ({
      opp,
      ev: SkillPath.evaluateOpportunityEligibility(opp, state)
    }));

    const counts = {
      eligible: evaluated.filter((x) => x.ev.status === "eligible").length,
      almost: evaluated.filter((x) => x.ev.status === "almost").length,
      notEligible: evaluated.filter((x) => x.ev.status === "not-eligible").length
    };

    const filtered = evaluated.filter(({ opp, ev }) => {
      if (oppFilters.status !== "all" && ev.status !== oppFilters.status) return false;
      if (oppFilters.domain !== "All" && opp.domain !== oppFilters.domain) return false;
      if (oppFilters.paid !== "All" && opp.paidType !== oppFilters.paid) return false;
      if (oppFilters.search) {
        const q = oppFilters.search.toLowerCase();
        const hay = `${opp.company} ${opp.position} ${opp.domain} ${opp.requiredSkills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Sort Eligible -> Almost Eligible -> Not Yet Eligible
    const order = { eligible: 0, almost: 1, "not-eligible": 2 };
    filtered.sort((a, b) => order[a.ev.status] - order[b.ev.status]);

    return `
      <div class="stack-lg">
        <div class="notice notice-warning">
          <span style="color:var(--warning);">${SkillPath.icon("alertCircle", 18)}</span>
          <div>
            <strong>Sample Prototype Opportunities:</strong> Listings below are clearly labeled <strong>sample data</strong> for demonstrating SkillPath AI's strict multi-factor eligibility engine (education, academic %, skills, certifications, and location). In production, live opportunities are fetched from verified official portals.
          </div>
        </div>

        <!-- Summary & Filters -->
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <h2 class="section-title">${isInternship ? "Smart Internship Opportunity Matcher" : "Smart Job Opportunity Matcher"}</h2>
              <p class="section-subtitle">Eligibility is checked strictly against each opportunity's mandatory criteria—never an arbitrary score.</p>
            </div>
            <div class="flex-row">
              <span class="badge badge-success">Eligible: ${counts.eligible}</span>
              <span class="badge badge-warning">Almost Eligible: ${counts.almost}</span>
              <span class="badge badge-danger">Not Yet Eligible: ${counts.notEligible}</span>
            </div>
          </div>

          <div class="grid-4" style="gap:10px;">
            <input class="input" placeholder="Search role, company, skill..." value="${oppFilters.search}" data-opp-filter="search" />
            <select class="select" data-opp-filter="status">
              <option value="all" ${oppFilters.status === "all" ? "selected" : ""}>All Eligibility Tiers</option>
              <option value="eligible" ${oppFilters.status === "eligible" ? "selected" : ""}>Eligible Only (${counts.eligible})</option>
              <option value="almost" ${oppFilters.status === "almost" ? "selected" : ""}>Almost Eligible (${counts.almost})</option>
              <option value="not-eligible" ${oppFilters.status === "not-eligible" ? "selected" : ""}>Not Yet Eligible (${counts.notEligible})</option>
            </select>
            <select class="select" data-opp-filter="domain">
              ${domains.map((d) => `<option value="${d}" ${oppFilters.domain === d ? "selected" : ""}>Domain: ${d}</option>`).join("")}
            </select>
            <select class="select" data-opp-filter="paid">
              ${["All", "Paid", "Unpaid"].map((p) => `<option value="${p}" ${oppFilters.paid === p ? "selected" : ""}>Compensation: ${p}</option>`).join("")}
            </select>
          </div>
        </div>

        <!-- Opportunity Cards -->
        <div class="grid-2">
          ${filtered.length === 0 ? `
            <div class="card" style="grid-column:1/-1;text-align:center;padding:32px;">
              <strong>No sample opportunities match the selected filters.</strong>
              <p class="muted">Try resetting your status or domain filter above.</p>
            </div>
          ` : filtered.map(({ opp, ev }) => {
            const statusCls = ev.status === "eligible" ? "badge-success" : ev.status === "almost" ? "badge-warning" : "badge-danger";
            const saved = (state.savedOpportunities || []).includes(opp.id);
            return `
              <article class="card card-hover stack-sm" style="border-left:4px solid ${ev.status === "eligible" ? "var(--success)" : ev.status === "almost" ? "var(--warning)" : "var(--danger)"};">
                <div class="flex-between" style="align-items:flex-start;">
                  <div>
                    <div class="flex-row" style="margin-bottom:4px;">
                      <span class="badge ${statusCls}">${ev.statusLabel}</span>
                      <span class="badge ${opp.paidType === "Paid" ? "badge-cyan" : "badge-neutral"}">${opp.paidType}</span>
                    </div>
                    <h3 style="margin:0;font-size:1.08rem;">${opp.position}</h3>
                    <div class="muted" style="font-size:0.84rem;">${opp.company} • ${opp.location}</div>
                  </div>
                  <button class="btn btn-ghost btn-sm" data-action="toggle-save-opp" data-opp-id="${opp.id}">
                    ${saved ? "★ Saved" : "☆ Save"}
                  </button>
                </div>

                <div style="font-size:0.82rem;color:var(--text-secondary);">
                  <strong>Minimum Qualification:</strong> ${opp.minEducationLabel} (${opp.minPercentage}%+ min)<br/>
                  <strong>Compensation:</strong> ${opp.compensation}<br/>
                  <strong>Deadline:</strong> ${opp.deadline}
                </div>

                <div>
                  <div style="font-size:0.78rem;font-weight:700;margin-bottom:5px;">Required Skills & Certs</div>
                  <div class="flex-row">
                    ${opp.requiredSkills.map((sk) => {
                      const has = SkillPath.getEffectiveStudentSkills(state).includes(sk);
                      return `<span class="badge ${has ? "badge-success" : "badge-neutral"}">${has ? "✓ " : ""}${sk}</span>`;
                    }).join("")}
                    ${(opp.requiredCerts || []).map((c) => `<span class="badge badge-violet">Cert: ${c}</span>`).join("")}
                  </div>
                </div>

                <div class="notice ${ev.status === "eligible" ? "notice-success" : "notice-warning"}" style="padding:10px 12px;font-size:0.8rem;">
                  <div>
                    <strong>${ev.status === "eligible" ? "Why you qualify:" : "Missing requirements:"}</strong>
                    ${ev.status === "eligible" ? ev.explanation : ev.missingCriteria.join(" • ")}
                  </div>
                </div>

                <div class="flex-between" style="margin-top:auto;padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <button class="btn ${ev.status === "eligible" ? "btn-secondary" : "btn-danger"} btn-sm"
                    data-action="open-eligibility-modal" data-opp-id="${opp.id}">
                    ${ev.status === "eligible" ? "View Criteria Check" : "Why Am I Not Eligible?"}
                  </button>
                  ${ev.status === "eligible"
                    ? `<a class="btn btn-primary btn-sm" href="${opp.officialUrl}" target="_blank" rel="noopener noreferrer">${opp.portalLabel} ${SkillPath.icon("externalLink", 13)}</a>`
                    : `<button class="btn btn-ghost btn-sm" data-nav="roadmap">Improve Missing Skills →</button>`}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  SkillPath.Pages.jobs = (state) => renderOpportunitiesPage("job", state);
  SkillPath.Pages.internships = (state) => renderOpportunitiesPage("internship", state);

  SkillPath.Pages.opportunitiesHandlers = {
    setFilter(key, val) {
      oppFilters[key] = val;
    }
  };
})(window);
