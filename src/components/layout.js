(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.NavGroups = [
    {
      label: "Overview",
      items: [
        { id: "home", title: "Home", icon: "home" },
        { id: "register", title: "Student Registration", icon: "userPlus" },
        { id: "dashboard", title: "Student Dashboard", icon: "layoutDashboard" }
      ]
    },
    {
      label: "Discovery & Growth",
      items: [
        { id: "interests", title: "Discover Your Interests", icon: "compass" },
        { id: "careers", title: "AI Career Recommendations", icon: "sparkles" },
        { id: "roadmap", title: "Skill Development Roadmap", icon: "map" },
        { id: "resources", title: "Learning Resources", icon: "bookOpen" },
        { id: "certifications", title: "Certification Finder", icon: "award" }
      ]
    },
    {
      label: "Opportunities",
      items: [
        { id: "jobs", title: "Job Opportunities", icon: "briefcase" },
        { id: "internships", title: "Internship Opportunities", icon: "rocket" },
        { id: "gov-exams", title: "Government Exams & Jobs", icon: "landmark" },
        { id: "scholarships", title: "Scholarships", icon: "graduationCap" }
      ]
    },
    {
      label: "Tracking & AI Toolkit",
      items: [
        { id: "eligibility", title: "Eligibility Tracker", icon: "checkCircle" },
        { id: "gamification", title: "Learning Streaks & Badges", icon: "flame" },
        { id: "assistant", title: "AI Career Assistant", icon: "bot" },
        { id: "resume", title: "Resume & Portfolio Builder", icon: "fileText" },
        { id: "settings", title: "Profile & Settings", icon: "settings" }
      ]
    }
  ];

  SkillPath.getPageMeta = function (route) {
    for (const g of SkillPath.NavGroups) {
      const found = g.items.find((i) => i.id === route);
      if (found) return found;
    }
    return SkillPath.NavGroups[0].items[0];
  };

  SkillPath.renderShell = function (route, pageHtml, state, mobileMenuOpen) {
    const meta = SkillPath.getPageMeta(route);
    const prog = SkillPath.computeCareerProgress(state);
    const studentName = state.profile.fullName || "Guest Student";

    return `
      <div class="app-shell">
        <div class="sidebar-backdrop ${mobileMenuOpen ? "open" : ""}" data-action="close-mobile-menu"></div>
        <aside class="sidebar ${mobileMenuOpen ? "open" : ""}" aria-label="Primary Navigation">
          <div class="sidebar-brand">
            <div class="brand-lockup" data-nav="home">
              <div class="brand-mark">${SkillPath.icon("sparkles", 18)}</div>
              <div>
                <div class="brand-name">SkillPath <span class="text-gradient">AI</span></div>
                <span class="brand-sub">Peak Growth Navigator</span>
              </div>
            </div>
          </div>

          <div class="sidebar-scroll">
            ${SkillPath.NavGroups.map((group) => `
              <div class="nav-group">
                <div class="nav-group-label">${group.label}</div>
                ${group.items.map((item) => {
                  let badge = "";
                  if (item.id === "internships" && prog.opportunitiesSummary.internshipsEligible > 0) {
                    badge = `<span class="nav-badge">${prog.opportunitiesSummary.internshipsEligible}</span>`;
                  } else if (item.id === "jobs" && prog.opportunitiesSummary.jobsEligible > 0) {
                    badge = `<span class="nav-badge">${prog.opportunitiesSummary.jobsEligible}</span>`;
                  }
                  return `
                    <button class="nav-item ${route === item.id ? "active" : ""}" data-nav="${item.id}">
                      <span class="nav-icon">${SkillPath.icon(item.icon, 16)}</span>
                      <span>${item.title}</span>
                      ${badge}
                    </button>
                  `;
                }).join("")}
              </div>
            `).join("")}
          </div>

          <div class="sidebar-footer">
            <div class="flex-between" style="margin-bottom:8px;">
              <div style="min-width:0;">
                <div style="font-size:0.82rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${studentName}</div>
                <div style="font-size:0.72rem;color:var(--text-muted);">${state.profile.educationLevel || "Student"} • Lvl ${prog.level}</div>
              </div>
              <span class="badge badge-cyan">${prog.overallReadiness}%</span>
            </div>
            <div class="progress-track" style="height:6px;">
              <div class="progress-fill" style="width:${prog.overallReadiness}%;"></div>
            </div>
          </div>
        </aside>

        <div class="main-wrapper">
          <header class="topbar">
            <div class="topbar-left">
              <button class="mobile-menu-btn" data-action="toggle-mobile-menu" aria-label="Toggle Menu">
                ${SkillPath.icon("menu", 18)}
              </button>
              <div class="topbar-title-block">
                <h2>${meta.title}</h2>
                <p>Target: ${prog.career.title} • Demo Mode (Local Profile Engine)</p>
              </div>
            </div>
            <div class="topbar-right">
              <button class="btn btn-ghost btn-sm" data-nav="gamification" title="Learning Streak & XP">
                🔥 <strong>${state.gamification.streakDays}d</strong> • ${state.gamification.xp} XP
              </button>
              <button class="btn btn-secondary btn-sm" data-nav="assistant">
                ${SkillPath.icon("bot", 15)} PathFinder AI
              </button>
              <button class="btn btn-ghost btn-sm" data-action="toggle-theme" title="Toggle Light/Dark Mode" aria-label="Toggle theme">
                ${SkillPath.icon(state.theme === "dark" ? "sun" : "moon", 16)}
              </button>
            </div>
          </header>

          <main class="page-container">
            ${pageHtml}
          </main>
        </div>
      </div>
    `;
  };
})(window);
