(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  SkillPath.Pages.settings = function (state) {
    const personas = SkillPath.Store.getPersonasList();
    const cfg = SkillPath.Integrations;

    return `
      <div class="stack-lg">
        <div class="grid-2">
          <!-- Appearance & Demo Personas -->
          <div class="card stack-md">
            <div>
              <h3 class="section-title">Appearance & Demo Mode Controls</h3>
              <p class="section-subtitle">Switch themes or load sample student personas for hackathon demonstrations.</p>
            </div>

            <div class="flex-between" style="padding:12px;border-radius:10px;background:var(--bg-elevated);">
              <div>
                <strong>Color Theme</strong>
                <div class="muted" style="font-size:0.8rem;">Currently using ${state.theme === "dark" ? "Dark Mode (Deep Navy AI)" : "Light Mode"}</div>
              </div>
              <button class="btn btn-primary btn-sm" data-action="toggle-theme">
                Switch to ${state.theme === "dark" ? "Light" : "Dark"} Mode
              </button>
            </div>

            <div class="form-field">
              <label class="form-label">Active Student Persona Preset</label>
              <select class="select" data-action="switch-persona">
                ${personas.map((p) => `<option value="${p.key}" ${state.activePersonaKey === p.key ? "selected" : ""}>${p.label}</option>`).join("")}
                <option value="blank" ${state.activePersonaKey === "custom" ? "selected" : ""}>Custom / Fresh Student Profile</option>
              </select>
            </div>

            <div class="flex-row" style="padding-top:6px;">
              <button class="btn btn-secondary btn-sm" data-nav="register">Edit Full Profile</button>
              <button class="btn btn-secondary btn-sm" data-action="export-json">Export Profile JSON</button>
              <button class="btn btn-danger btn-sm" data-action="reset-demo">Reset to Default Demo</button>
            </div>
          </div>

          <!-- Architecture & Integration Readiness -->
          <div class="card stack-md">
            <div>
              <h3 class="section-title">System Mode & Integration Architecture</h3>
              <p class="section-subtitle">Clear separation between local prototype engines and production API endpoints.</p>
            </div>

            <div class="stack-sm">
              <div class="card" style="padding:12px;background:var(--bg-elevated);">
                <div class="flex-between">
                  <strong>AI Assistant Provider</strong>
                  <span class="badge badge-cyan">Demo Mode Active</span>
                </div>
                <div class="muted" style="font-size:0.8rem;margin-top:4px;">${cfg.aiProvider.providerName} — ${cfg.aiProvider.note}</div>
              </div>

              <div class="card" style="padding:12px;background:var(--bg-elevated);">
                <div class="flex-between">
                  <strong>Database & Persistence</strong>
                  <span class="badge badge-success">LocalStorage Active</span>
                </div>
                <div class="muted" style="font-size:0.8rem;margin-top:4px;">${cfg.database.providerName} — ${cfg.database.note}</div>
              </div>

              <div class="card" style="padding:12px;background:var(--bg-elevated);">
                <div class="flex-between">
                  <strong>Opportunities & Exams Feed</strong>
                  <span class="badge badge-warning">Sample Data Mode</span>
                </div>
                <div class="muted" style="font-size:0.8rem;margin-top:4px;">${cfg.opportunitiesFeed.providerName} — ${cfg.opportunitiesFeed.note}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Privacy & Equity Charter -->
        <div class="card stack-sm">
          <h3 style="margin:0;font-size:1.05rem;">Student Privacy & Non-Discrimination Commitment</h3>
          <p class="muted" style="margin:0;font-size:0.86rem;">
            SkillPath AI is built on the principle that talent exists in every school, board, city, and income bracket.
            Family income, gender, location, and educational board are <strong>never</strong> used to lower career recommendations or restrict aspirations.
            Optional financial context is used strictly to highlight scholarships, fee waivers, and zero-cost learning platforms.
          </p>
        </div>
      </div>
    `;
  };
})(window);
