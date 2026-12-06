(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.showToast = function (message, type = "info") {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    const iconName = type === "success" ? "checkCircle" : type === "warning" ? "alertCircle" : "sparkles";
    toast.innerHTML = `<span style="color:var(--brand-cyan-bright);display:inline-flex;">${SkillPath.icon(iconName, 17)}</span><span>${message}</span>`;
    root.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 200ms";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  };

  SkillPath.closeModal = function () {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  };

  SkillPath.openModal = function (title, bodyHtml) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-panel" onclick="event.stopPropagation()">
          <div class="flex-between" style="margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
            <h3 style="margin:0;font-size:1.1rem;font-weight:700;">${title}</h3>
            <button class="btn btn-ghost btn-sm" data-action="close-modal" aria-label="Close modal">${SkillPath.icon("x", 16)}</button>
          </div>
          <div>${bodyHtml}</div>
        </div>
      </div>
    `;
  };

  SkillPath.openEligibilityModal = function (oppId) {
    const opp = SkillPath.OpportunitiesData.find((o) => o.id === oppId);
    if (!opp) return;
    const state = SkillPath.Store.getState();
    const ev = SkillPath.evaluateOpportunityEligibility(opp, state);

    const statusBadge = ev.status === "eligible"
      ? `<span class="badge badge-success">Eligible</span>`
      : ev.status === "almost"
      ? `<span class="badge badge-warning">Almost Eligible</span>`
      : `<span class="badge badge-danger">Not Yet Eligible</span>`;

    const html = `
      <div class="stack-md">
        <div class="flex-between">
          <div>
            <div style="font-weight:700;font-size:1.02rem;">${opp.position}</div>
            <div class="muted" style="font-size:0.86rem;">${opp.company} • ${opp.location}</div>
          </div>
          ${statusBadge}
        </div>

        <div class="notice ${ev.status === "eligible" ? "notice-success" : "notice-warning"}">
          <div>
            <strong>Eligibility Summary:</strong> ${ev.explanation}
          </div>
        </div>

        ${ev.missingCriteria.length > 0 ? `
          <div>
            <h4 style="margin:0 0 8px;font-size:0.9rem;color:var(--danger);">What You Need to Improve (${ev.missingCriteria.length})</h4>
            <div class="stack-sm">
              ${ev.missingCriteria.map((m) => `
                <div class="checkbox-row" style="cursor:default;border-color:rgba(239,68,68,0.3);background:rgba(239,68,68,0.06);">
                  <span style="color:var(--danger);font-weight:700;">✕</span>
                  <span style="font-size:0.85rem;">${m}</span>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div>
          <h4 style="margin:0 0 8px;font-size:0.9rem;color:var(--success);">Criteria Already Met (${ev.metCriteria.length})</h4>
          <div class="stack-sm">
            ${ev.metCriteria.map((m) => `
              <div class="checkbox-row checked" style="cursor:default;">
                <span style="color:var(--success);font-weight:700;">✓</span>
                <span style="font-size:0.85rem;">${m}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="flex-row" style="padding-top:8px;">
          <button class="btn btn-primary btn-sm" data-nav="roadmap" data-after-close="1">Go to Skill Roadmap</button>
          <button class="btn btn-secondary btn-sm" data-nav="resources" data-after-close="1">Find Free Courses</button>
          <button class="btn btn-ghost btn-sm" data-nav="certifications" data-after-close="1">Earn Certifications</button>
          <a class="btn btn-ghost btn-sm" href="${opp.officialUrl}" target="_blank" rel="noopener noreferrer">Official Reference ${SkillPath.icon("externalLink", 14)}</a>
        </div>
      </div>
    `;

    SkillPath.openModal("Why Am I Not Eligible? — Criteria Breakdown", html);
  };
})(window);
