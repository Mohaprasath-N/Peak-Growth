(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  let activeTab = "resume";

  SkillPath.Pages.resume = function (state) {
    const p = state.profile;
    const r = state.resume;
    const skills = SkillPath.getEffectiveStudentSkills(state);
    const earnedCerts = SkillPath.CertificationsCatalog.filter((c) => (state.earnedCertIds || []).includes(c.id));

    const accentColor = r.template === "tech" ? "#0f766e" : r.template === "academic" ? "#1e293b" : "#2563eb";

    return `
      <div class="stack-lg">
        <div class="card flex-between no-print">
          <div>
            <h2 class="section-title">Resume & Portfolio Builder</h2>
            <p class="section-subtitle">Auto-synced with your profile, skills & certifications. Choose a fresher template and print to PDF.</p>
          </div>
          <div class="flex-row">
            <div class="tabs">
              <button class="tab-btn ${activeTab === "resume" ? "active" : ""}" data-resume-tab="resume">Resume Preview</button>
              <button class="tab-btn ${activeTab === "portfolio" ? "active" : ""}" data-resume-tab="portfolio">Portfolio Showcase</button>
            </div>
            <button class="btn btn-primary btn-sm" data-action="print-page">${SkillPath.icon("printer", 15)} Print / Save PDF</button>
          </div>
        </div>

        <div class="grid-2" style="align-items:start;">
          <!-- Editor Panel -->
          <div class="card stack-md no-print">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Edit Resume Details</h3>
              <select class="select" style="width:auto;" data-resume-field="template" aria-label="Resume Template">
                <option value="modern" ${r.template === "modern" ? "selected" : ""}>Template: Modern Minimal</option>
                <option value="tech" ${r.template === "tech" ? "selected" : ""}>Template: Tech Clean</option>
                <option value="academic" ${r.template === "academic" ? "selected" : ""}>Template: Academic Classic</option>
              </select>
            </div>

            <div class="form-field">
              <label class="form-label">Professional Headline</label>
              <input class="input" value="${r.headline || ""}" data-resume-field="headline" />
            </div>

            <div class="form-field">
              <label class="form-label">Career Summary</label>
              <textarea class="textarea" data-resume-field="summary">${r.summary || ""}</textarea>
            </div>

            <div class="form-grid">
              <div class="form-field">
                <label class="form-label">GitHub / Code Link</label>
                <input class="input" value="${r.github || ""}" data-resume-field="github" placeholder="github.com/username" />
              </div>
              <div class="form-field">
                <label class="form-label">LinkedIn Profile</label>
                <input class="input" value="${r.linkedin || ""}" data-resume-field="linkedin" placeholder="linkedin.com/in/username" />
              </div>
            </div>

            <!-- Add Project -->
            <div class="card" style="padding:12px;background:var(--bg-elevated);">
              <strong style="font-size:0.86rem;">Add Project (${(r.customProjects || []).length})</strong>
              <div class="stack-sm" style="margin-top:8px;">
                <input class="input" id="new-proj-title" placeholder="Project title" />
                <input class="input" id="new-proj-tech" placeholder="Tech/tools used (e.g. Python, Figma)" />
                <input class="input" id="new-proj-desc" placeholder="1-line impact description" />
                <button type="button" class="btn btn-secondary btn-sm" data-action="add-resume-project">+ Add Project</button>
              </div>
            </div>

            <!-- Add Internship / Achievement -->
            <div class="card" style="padding:12px;background:var(--bg-elevated);">
              <strong style="font-size:0.86rem;">Add Achievement (${(r.achievements || []).length})</strong>
              <div class="flex-row" style="margin-top:8px;">
                <input class="input" id="new-achievement" style="flex:1;" placeholder="e.g. Hackathon Finalist, Merit Scholarship..." />
                <button type="button" class="btn btn-secondary btn-sm" data-action="add-resume-achievement">+ Add</button>
              </div>
            </div>

            <div class="card" style="padding:12px;background:var(--bg-elevated);">
              <strong style="font-size:0.86rem;">Add Internship / Experience (${(r.internships || []).length})</strong>
              <div class="stack-sm" style="margin-top:8px;">
                <input class="input" id="new-int-role" placeholder="Role (e.g. Web Intern)" />
                <input class="input" id="new-int-org" placeholder="Organization & Duration" />
                <input class="input" id="new-int-desc" placeholder="Key contribution" />
                <button type="button" class="btn btn-secondary btn-sm" data-action="add-resume-internship">+ Add Experience</button>
              </div>
            </div>
          </div>

          <!-- Live Preview Panel -->
          ${activeTab === "resume" ? `
            <div class="resume-paper">
              <div style="border-bottom:2px solid ${accentColor};padding-bottom:12px;margin-bottom:14px;">
                <h1 style="margin:0;font-size:1.55rem;">${p.fullName || "Student Name"}</h1>
                <div style="color:${accentColor};font-weight:700;font-size:0.95rem;margin-top:2px;">${r.headline || "Aspiring Professional"}</div>
                <div style="font-size:0.78rem;color:#475569;margin-top:6px;">
                  ${[p.location, p.email, p.phone, r.github, r.linkedin].filter(Boolean).join(" • ")}
                </div>
              </div>

              ${r.summary ? `
                <section style="margin-bottom:14px;">
                  <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 4px;">Summary</h2>
                  <p style="margin:0;font-size:0.85rem;color:#334155;">${r.summary}</p>
                </section>
              ` : ""}

              <section style="margin-bottom:14px;">
                <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 4px;">Education</h2>
                <div style="font-size:0.85rem;">
                  <strong>${p.educationLevel} — ${p.stream}</strong> (${p.yearOfStudy || "Current"})<br/>
                  <span style="color:#475569;">${p.institution || "School / College"} • ${p.board} • Score: ${p.academicScore} (${p.scoreType}) • Class of ${p.graduationYear}</span>
                </div>
              </section>

              <section style="margin-bottom:14px;">
                <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 4px;">Technical & Core Skills</h2>
                <div style="font-size:0.84rem;color:#1e293b;">
                  ${skills.length ? skills.join(" • ") : "Add your skills in Discover Your Interests or Roadmap"}
                </div>
              </section>

              ${(r.customProjects || []).length ? `
                <section style="margin-bottom:14px;">
                  <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 6px;">Projects</h2>
                  ${r.customProjects.map((proj, idx) => `
                    <div style="margin-bottom:8px;font-size:0.84rem;">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${proj.title}</strong>
                        <span style="color:#64748b;font-size:0.78rem;">${proj.tech} <button class="no-print" style="border:none;background:none;color:#ef4444;cursor:pointer;" data-action="remove-resume-project" data-idx="${idx}">✕</button></span>
                      </div>
                      <div style="color:#334155;">${proj.desc}</div>
                    </div>
                  `).join("")}
                </section>
              ` : ""}

              ${(r.internships || []).length ? `
                <section style="margin-bottom:14px;">
                  <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 6px;">Experience & Volunteering</h2>
                  ${r.internships.map((exp, idx) => `
                    <div style="margin-bottom:8px;font-size:0.84rem;">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${exp.role}</strong>
                        <span style="color:#64748b;font-size:0.78rem;">${exp.org} ${exp.duration || ""} <button class="no-print" style="border:none;background:none;color:#ef4444;cursor:pointer;" data-action="remove-resume-internship" data-idx="${idx}">✕</button></span>
                      </div>
                      <div style="color:#334155;">${exp.desc}</div>
                    </div>
                  `).join("")}
                </section>
              ` : ""}

              ${earnedCerts.length ? `
                <section style="margin-bottom:14px;">
                  <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 4px;">Certifications</h2>
                  <ul style="margin:0;padding-left:18px;font-size:0.83rem;color:#334155;">
                    ${earnedCerts.map((c) => `<li><strong>${c.name}</strong> — ${c.provider}</li>`).join("")}
                  </ul>
                </section>
              ` : ""}

              ${(r.achievements || []).length ? `
                <section>
                  <h2 style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:${accentColor};margin:0 0 4px;">Achievements</h2>
                  <ul style="margin:0;padding-left:18px;font-size:0.83rem;color:#334155;">
                    ${r.achievements.map((a, idx) => `<li>${a} <button class="no-print" style="border:none;background:none;color:#ef4444;cursor:pointer;" data-action="remove-resume-achievement" data-idx="${idx}">✕</button></li>`).join("")}
                  </ul>
                </section>
              ` : ""}
            </div>
          ` : `
            <!-- Portfolio Showcase Preview -->
            <div class="card stack-md" style="background:var(--bg-surface);border-color:rgba(59,130,246,0.35);">
              <div style="padding:20px;border-radius:14px;background:var(--gradient-subtle);">
                <span class="badge badge-cyan">Student Portfolio Preview</span>
                <h2 style="margin:8px 0 4px;font-size:1.5rem;">${p.fullName || "Student Name"}</h2>
                <p class="muted" style="margin:0;">${r.headline}</p>
                <div class="flex-row" style="margin-top:10px;">
                  ${r.github ? `<span class="pill-tag">GitHub: ${r.github}</span>` : ""}
                  ${r.linkedin ? `<span class="pill-tag">LinkedIn: ${r.linkedin}</span>` : ""}
                </div>
              </div>

              <div>
                <h3 style="margin:0 0 10px;font-size:1rem;">Featured Projects</h3>
                <div class="stack-sm">
                  ${(r.customProjects || []).map((proj) => `
                    <div class="card" style="background:var(--bg-elevated);">
                      <div class="flex-between">
                        <strong>${proj.title}</strong>
                        <span class="badge badge-blue">${proj.tech}</span>
                      </div>
                      <p class="muted" style="margin:6px 0 0;font-size:0.84rem;">${proj.desc}</p>
                    </div>
                  `).join("") || `<p class="muted">Add projects on the left to showcase them here.</p>`}
                </div>
              </div>

              <div>
                <h3 style="margin:0 0 8px;font-size:1rem;">Verified Skills & Credentials</h3>
                <div class="flex-row">
                  ${skills.map((sk) => `<span class="badge badge-cyan">${sk}</span>`).join("")}
                  ${earnedCerts.map((c) => `<span class="badge badge-success">✓ ${c.name}</span>`).join("")}
                </div>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  };

  SkillPath.Pages.resumeHandlers = {
    setTab(t) {
      activeTab = t;
    }
  };
})(window);
