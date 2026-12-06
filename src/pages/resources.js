(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  const filters = {
    search: "",
    domain: "All",
    price: "All",
    difficulty: "All",
    certOnly: "All"
  };

  SkillPath.Pages.resources = function (state) {
    const domains = ["All", ...new Set(SkillPath.ResourcesData.map((r) => r.domain))];
    const filtered = SkillPath.ResourcesData.filter((r) => {
      if (filters.domain !== "All" && r.domain !== filters.domain) return false;
      if (filters.price !== "All" && r.priceType !== filters.price) return false;
      if (filters.difficulty !== "All" && r.difficulty !== filters.difficulty) return false;
      if (filters.certOnly === "Yes" && !r.hasCertificate) return false;
      if (filters.certOnly === "No" && r.hasCertificate) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const hay = `${r.title} ${r.provider} ${r.domain} ${r.channel || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="stack-lg">
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <h2 class="section-title">Learning Resources Library</h2>
              <p class="section-subtitle">Curated across YouTube, Coursera, edX, NPTEL, SWAYAM, Udemy, freeCodeCamp, Microsoft Learn, Google, AWS & Cisco.</p>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="match-budget-resources">
              Match My Budget (${state.profile.preferredBudget || "Free"})
            </button>
          </div>

          <div class="grid-4" style="gap:10px;">
            <input class="input" placeholder="Search courses or platforms..." value="${filters.search}" data-res-filter="search" />
            <select class="select" data-res-filter="domain">
              ${domains.map((d) => `<option value="${d}" ${filters.domain === d ? "selected" : ""}>Domain: ${d}</option>`).join("")}
            </select>
            <select class="select" data-res-filter="price">
              ${["All", "Free", "Low-cost", "Paid"].map((p) => `<option value="${p}" ${filters.price === p ? "selected" : ""}>Price: ${p}</option>`).join("")}
            </select>
            <select class="select" data-res-filter="difficulty">
              ${["All", "Beginner", "Intermediate", "Advanced"].map((d) => `<option value="${d}" ${filters.difficulty === d ? "selected" : ""}>Level: ${d}</option>`).join("")}
            </select>
          </div>

          <div class="flex-between">
            <div class="flex-row">
              <span style="font-size:0.8rem;font-weight:600;">Certificate Filter:</span>
              ${["All", "Yes", "No"].map((opt) => `
                <button class="btn ${filters.certOnly === opt ? "btn-primary" : "btn-ghost"} btn-sm" data-res-cert="${opt}">
                  ${opt === "All" ? "All" : opt === "Yes" ? "Has Certificate" : "No Certificate (Open)"}
                </button>
              `).join("")}
            </div>
            <span class="muted" style="font-size:0.82rem;">Showing ${filtered.length} of ${SkillPath.ResourcesData.length} resources</span>
          </div>
        </div>

        <div class="grid-auto">
          ${filtered.map((r) => `
            <article class="card card-hover stack-sm">
              <div class="flex-between">
                <span class="badge badge-blue">${r.provider}${r.channel ? ` • ${r.channel}` : ""}</span>
                <span class="badge ${r.priceType === "Free" ? "badge-success" : r.priceType === "Low-cost" ? "badge-cyan" : "badge-warning"}">${r.priceType}</span>
              </div>
              <h3 style="margin:0;font-size:1rem;">${r.title}</h3>
              <div class="flex-row">
                <span class="pill-tag">${r.domain}</span>
                <span class="pill-tag">${r.difficulty}</span>
                <span class="pill-tag">${r.duration}</span>
              </div>
              <div class="notice ${r.hasCertificate ? "notice-info" : ""}" style="padding:9px 11px;font-size:0.78rem;">
                <div>
                  <strong>Certificate:</strong> ${r.hasCertificate ? "Available" : "Not Included"} — ${r.certificateNote}
                </div>
              </div>
              <div class="flex-between" style="margin-top:auto;padding-top:6px;">
                <span class="muted" style="font-size:0.76rem;">${r.priceLabel}</span>
                <a class="btn btn-primary btn-sm" href="${r.url}" target="_blank" rel="noopener noreferrer">
                  Official Course ${SkillPath.icon("externalLink", 13)}
                </a>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  };

  SkillPath.Pages.certifications = function (state) {
    const earned = state.earnedCertIds || [];

    return `
      <div class="stack-lg">
        <div class="card flex-between" style="background:var(--gradient-subtle);border-color:rgba(16,185,129,0.3);">
          <div>
            <h2 class="section-title">Certification Finder</h2>
            <p class="section-subtitle">Verified free, financial-aid, and industry-recognized certificates. Mark earned ones to update your Career Readiness & Job Eligibility!</p>
          </div>
          <span class="badge badge-success" style="font-size:0.86rem;padding:6px 12px;">${earned.length} Earned</span>
        </div>

        <div class="grid-2">
          ${SkillPath.CertificationsCatalog.map((cert) => {
            const isEarned = earned.includes(cert.id);
            return `
              <article class="card card-hover stack-sm" style="${isEarned ? "border-color:rgba(16,185,129,0.45);" : ""}">
                <div class="flex-between">
                  <span class="badge badge-violet">${cert.provider}</span>
                  <span class="badge ${cert.cost.includes("Free") ? "badge-success" : "badge-cyan"}">${cert.cost}</span>
                </div>
                <h3 style="margin:0;font-size:1.04rem;">${cert.name}</h3>
                <p class="muted" style="margin:0;font-size:0.83rem;">${cert.verifiedInfo}</p>
                <div class="flex-row">
                  <span class="pill-tag">Level: ${cert.level}</span>
                  ${cert.domains.map((d) => `<span class="pill-tag">${d}</span>`).join("")}
                </div>
                <div class="flex-between" style="padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <button class="btn ${isEarned ? "btn-success" : "btn-secondary"} btn-sm" data-action="toggle-cert" data-cert-id="${cert.id}">
                    ${isEarned ? "✓ Earned (Click to Remove)" : "+ Mark as Earned (+40 XP)"}
                  </button>
                  <a class="btn btn-ghost btn-sm" href="${cert.url}" target="_blank" rel="noopener noreferrer">
                    Official Page ${SkillPath.icon("externalLink", 13)}
                  </a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  SkillPath.Pages.resourcesHandlers = {
    setFilter(key, val) {
      filters[key] = val;
    },
    matchBudget(budget) {
      filters.price = budget === "Free" ? "Free" : "All";
    }
  };
})(window);
