(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  let activeStep = 1;

  SkillPath.Pages.register = function (state) {
    const p = state.profile;
    const steps = [
      { num: 1, title: "Personal Info" },
      { num: 2, title: "Education" },
      { num: 3, title: "Family & Budget" },
      { num: 4, title: "Review & Save" }
    ];

    return `
      <div class="stack-md">
        <div class="notice notice-info">
          <span style="color:var(--info);">${SkillPath.icon("shield", 20)}</span>
          <div>
            <strong>Fairness & Privacy Guarantee:</strong> SkillPath AI <strong>never</strong> discriminates based on family income, gender, location, or educational board. Financial details are optional and used <strong>solely</strong> to highlight free courses, fee waivers, and scholarships. All data stays in your browser's local storage.
          </div>
        </div>

        <div class="stepper">
          ${steps.map((s) => `
            <button type="button" class="step-pill ${activeStep === s.num ? "active" : activeStep > s.num ? "done" : ""}" data-reg-step="${s.num}">
              <span class="step-num">${activeStep > s.num ? "✓" : s.num}</span>
              <span style="font-weight:600;">${s.title}</span>
            </button>
          `).join("")}
        </div>

        <form id="registration-form" class="card stack-md">
          ${activeStep === 1 ? `
            <div>
              <h3 class="section-title">A. Personal Information</h3>
              <p class="section-subtitle">Tell us who you are so we can personalize your career workspace.</p>
            </div>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label">Full Name *</label>
                <input class="input" name="fullName" required value="${p.fullName || ""}" placeholder="e.g. Ananya Verma" />
              </div>
              <div class="form-field">
                <label class="form-label">Age *</label>
                <input class="input" type="number" min="13" max="45" name="age" required value="${p.age || 19}" />
              </div>
              <div class="form-field">
                <label class="form-label">Gender <span>(Optional)</span></label>
                <select class="select" name="gender">
                  ${["Prefer not to say", "Female", "Male", "Non-binary", "Other"].map((g) => `<option value="${g}" ${p.gender === g ? "selected" : ""}>${g}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">Location (City, State)</label>
                <input class="input" name="location" value="${p.location || ""}" placeholder="e.g. Madurai, Tamil Nadu" />
              </div>
              <div class="form-field">
                <label class="form-label">Email Address</label>
                <input class="input" type="email" name="email" value="${p.email || ""}" placeholder="student@example.edu" />
              </div>
              <div class="form-field">
                <label class="form-label">Phone Number</label>
                <input class="input" name="phone" value="${p.phone || ""}" placeholder="+91 98XXX XXXXX" />
              </div>
            </div>
          ` : activeStep === 2 ? `
            <div>
              <h3 class="section-title">B. Educational Background</h3>
              <p class="section-subtitle">Used to evaluate exact academic eligibility for jobs, internships, and exams.</p>
            </div>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label">Current Education Level</label>
                <select class="select" name="educationLevel">
                  ${["School", "Diploma", "Undergraduate", "Postgraduate"].map((e) => `<option value="${e}" ${p.educationLevel === e ? "selected" : ""}>${e}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">Class or Year of Study</label>
                <input class="input" name="yearOfStudy" value="${p.yearOfStudy || ""}" placeholder="e.g. Class 12 / 2nd Year B.Tech" />
              </div>
              <div class="form-field">
                <label class="form-label">Educational Board</label>
                <select class="select" name="board">
                  ${["CBSE", "ICSE", "State Board", "Other"].map((b) => `<option value="${b}" ${p.board === b ? "selected" : ""}>${b}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">School or College Name</label>
                <input class="input" name="institution" value="${p.institution || ""}" placeholder="Enter your school or college" />
              </div>
              <div class="form-field">
                <label class="form-label">Stream / Specialization</label>
                <select class="select" name="stream">
                  ${["Computer Science", "Science", "Commerce", "Arts", "Other"].map((st) => `<option value="${st}" ${p.stream === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">Academic Score (${p.scoreType || "Percentage"})</label>
                <div style="display:flex;gap:8px;">
                  <select class="select" name="scoreType" style="width:130px;">
                    <option value="Percentage" ${p.scoreType === "Percentage" ? "selected" : ""}>Percentage %</option>
                    <option value="CGPA" ${p.scoreType === "CGPA" ? "selected" : ""}>CGPA (/10)</option>
                  </select>
                  <input class="input" type="number" step="0.1" min="0" max="100" name="academicScore" value="${p.academicScore ?? 75}" />
                </div>
              </div>
              <div class="form-field">
                <label class="form-label">Expected Graduation Year</label>
                <input class="input" type="number" min="2020" max="2035" name="graduationYear" value="${p.graduationYear || 2028}" />
              </div>
            </div>
          ` : activeStep === 3 ? `
            <div>
              <h3 class="section-title">C. Family & Financial Background (Optional)</h3>
              <p class="section-subtitle">Strictly used to surface affordable/free resources, fee waivers, and scholarships.</p>
            </div>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label">Family Annual Income Range <span>(Optional)</span></label>
                <select class="select" name="incomeRange">
                  ${["Prefer not to say", "Below ₹2.5L", "₹2.5L – ₹5L", "₹5L – ₹8L", "Above ₹8L"].map((r) => `<option value="${r}" ${p.incomeRange === r ? "selected" : ""}>${r}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">Parents' Occupation <span>(Optional)</span></label>
                <input class="input" name="parentsOccupation" value="${p.parentsOccupation || ""}" placeholder="Optional" />
              </div>
              <div class="form-field">
                <label class="form-label">Preferred Learning Budget</label>
                <select class="select" name="preferredBudget">
                  ${["Free", "Low-cost", "Paid"].map((b) => `<option value="${b}" ${p.preferredBudget === b ? "selected" : ""}>${b}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">Support Options</label>
                <div class="stack-sm">
                  <label class="checkbox-row ${p.firstGenStudent ? "checked" : ""}" style="padding:8px 10px;">
                    <input type="checkbox" name="firstGenStudent" ${p.firstGenStudent ? "checked" : ""} />
                    <span style="font-size:0.83rem;">First-generation college student (optional)</span>
                  </label>
                  <label class="checkbox-row ${p.financialSupportNeeded ? "checked" : ""}" style="padding:8px 10px;">
                    <input type="checkbox" name="financialSupportNeeded" ${p.financialSupportNeeded ? "checked" : ""} />
                    <span style="font-size:0.83rem;">Require free or financial-aid learning options</span>
                  </label>
                  <label class="checkbox-row ${p.scholarshipNeeded ? "checked" : ""}" style="padding:8px 10px;">
                    <input type="checkbox" name="scholarshipNeeded" ${p.scholarshipNeeded ? "checked" : ""} />
                    <span style="font-size:0.83rem;">Recommend relevant scholarships</span>
                  </label>
                </div>
              </div>
            </div>
          ` : `
            <div>
              <h3 class="section-title">Review Your Smart Profile</h3>
              <p class="section-subtitle">Verify your details before saving and launching your career discovery.</p>
            </div>
            <div class="grid-3">
              <div class="card" style="background:var(--bg-elevated);">
                <div class="kpi-label">Personal</div>
                <p style="margin:8px 0 0;font-size:0.86rem;">
                  <strong>${p.fullName || "Not entered"}</strong><br/>
                  Age: ${p.age} • ${p.location || "Location optional"}<br/>
                  ${p.email || "No email"}
                </p>
              </div>
              <div class="card" style="background:var(--bg-elevated);">
                <div class="kpi-label">Education</div>
                <p style="margin:8px 0 0;font-size:0.86rem;">
                  <strong>${p.educationLevel}</strong> (${p.yearOfStudy || "Year N/A"})<br/>
                  ${p.board} • ${p.stream}<br/>
                  Score: ${p.academicScore} (${p.scoreType}) • Grad ${p.graduationYear}
                </p>
              </div>
              <div class="card" style="background:var(--bg-elevated);">
                <div class="kpi-label">Support & Budget</div>
                <p style="margin:8px 0 0;font-size:0.86rem;">
                  Budget: <strong>${p.preferredBudget}</strong><br/>
                  First-Gen: ${p.firstGenStudent ? "Yes" : "No"}<br/>
                  Scholarships: ${p.scholarshipNeeded ? "Prioritized" : "Standard"}
                </p>
              </div>
            </div>
          `}

          <div class="flex-between" style="padding-top:10px;border-top:1px solid var(--border-subtle);">
            <div>
              ${activeStep > 1 ? `<button type="button" class="btn btn-secondary" data-reg-nav="${activeStep - 1}">← Previous</button>` : ""}
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-ghost" data-action="save-reg-draft">Save Progress</button>
              ${activeStep < 4
                ? `<button type="button" class="btn btn-primary" data-reg-nav="${activeStep + 1}">Next Step →</button>`
                : `<button type="submit" class="btn btn-primary">Save Profile & Discover Interests →</button>`}
            </div>
          </div>
        </form>
      </div>
    `;
  };

  SkillPath.Pages.registerHandlers = {
    setStep(step) {
      activeStep = Math.max(1, Math.min(4, step));
    },
    readFormIntoState() {
      const form = document.getElementById("registration-form");
      if (!form) return;
      const fd = new FormData(form);
      SkillPath.Store.setState((prev) => {
        const nextProfile = { ...prev.profile };
        for (const [key, value] of fd.entries()) {
          if (key === "age" || key === "graduationYear" || key === "academicScore") {
            nextProfile[key] = Number(value);
          } else {
            nextProfile[key] = value;
          }
        }
        if (activeStep === 3) {
          nextProfile.firstGenStudent = form.querySelector('[name="firstGenStudent"]')?.checked || false;
          nextProfile.financialSupportNeeded = form.querySelector('[name="financialSupportNeeded"]')?.checked || false;
          nextProfile.scholarshipNeeded = form.querySelector('[name="scholarshipNeeded"]')?.checked || false;
        }
        return { ...prev, activePersonaKey: "custom", profile: nextProfile };
      });
    }
  };
})(window);
