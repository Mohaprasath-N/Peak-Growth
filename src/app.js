(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  let currentRoute = "home";
  let mobileMenuOpen = false;

  const VALID_ROUTES = [
    "home", "register", "dashboard", "interests", "careers", "roadmap",
    "resources", "certifications", "jobs", "internships", "gov-exams",
    "eligibility", "gamification", "scholarships", "assistant", "resume", "settings"
  ];

  function parseRouteFromHash() {
    const h = (global.location.hash || "").replace(/^#\/?/, "").trim();
    return VALID_ROUTES.includes(h) ? h : "home";
  }

  function navigate(route) {
    if (!VALID_ROUTES.includes(route)) route = "home";
    currentRoute = route;
    mobileMenuOpen = false;
    if (global.location.hash !== `#${route}`) {
      global.location.hash = `#${route}`;
    }
    render();
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render(focusInfo) {
    const appEl = document.getElementById("app");
    if (!appEl) return;
    const state = SkillPath.Store.getState();
    document.documentElement.setAttribute("data-theme", state.theme || "dark");

    const pageFn = SkillPath.Pages[currentRoute] || SkillPath.Pages.home;
    const pageHtml = pageFn(state);
    appEl.innerHTML = SkillPath.renderShell(currentRoute, pageHtml, state, mobileMenuOpen);

    if (currentRoute === "assistant") {
      const box = document.getElementById("chat-messages-box");
      if (box) box.scrollTop = box.scrollHeight;
    }

    if (focusInfo && focusInfo.selector) {
      const el = appEl.querySelector(focusInfo.selector);
      if (el) {
        el.focus();
        if (typeof focusInfo.pos === "number" && typeof el.setSelectionRange === "function") {
          try {
            el.setSelectionRange(focusInfo.pos, focusInfo.pos);
          } catch (_) {}
        }
      }
    }
  }

  function submitChatMessage(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    const state = SkillPath.Store.getState();
    const reply = SkillPath.generateAssistantReply(clean, state);
    SkillPath.Store.setState((prev) => ({
      ...prev,
      chatHistory: [
        ...(prev.chatHistory || []),
        { role: "user", text: clean },
        { role: "ai", text: reply.text, actions: reply.actions }
      ]
    }));
  }

  function handleClick(e) {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      const route = navBtn.getAttribute("data-nav");
      if (navBtn.getAttribute("data-after-close") === "1") {
        SkillPath.closeModal();
      }
      navigate(route);
      return;
    }

    const regStepBtn = e.target.closest("[data-reg-step]");
    if (regStepBtn) {
      SkillPath.Pages.registerHandlers.readFormIntoState();
      SkillPath.Pages.registerHandlers.setStep(Number(regStepBtn.getAttribute("data-reg-step")));
      render();
      return;
    }

    const regNavBtn = e.target.closest("[data-reg-nav]");
    if (regNavBtn) {
      SkillPath.Pages.registerHandlers.readFormIntoState();
      SkillPath.Pages.registerHandlers.setStep(Number(regNavBtn.getAttribute("data-reg-nav")));
      render();
      return;
    }

    const resCertBtn = e.target.closest("[data-res-cert]");
    if (resCertBtn) {
      SkillPath.Pages.resourcesHandlers.setFilter("certOnly", resCertBtn.getAttribute("data-res-cert"));
      render();
      return;
    }

    const resumeTabBtn = e.target.closest("[data-resume-tab]");
    if (resumeTabBtn) {
      SkillPath.Pages.resumeHandlers.setTab(resumeTabBtn.getAttribute("data-resume-tab"));
      render();
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.getAttribute("data-action");

    switch (action) {
      case "close-modal":
        SkillPath.closeModal();
        break;
      case "toggle-mobile-menu":
        mobileMenuOpen = !mobileMenuOpen;
        render();
        break;
      case "close-mobile-menu":
        mobileMenuOpen = false;
        render();
        break;
      case "toggle-theme":
        SkillPath.Store.setState((prev) => ({
          ...prev,
          theme: prev.theme === "dark" ? "light" : "dark"
        }));
        break;
      case "save-reg-draft":
        SkillPath.Pages.registerHandlers.readFormIntoState();
        SkillPath.showToast("Student profile draft saved locally.", "success");
        break;
      case "toggle-interest": {
        const id = actionEl.getAttribute("data-interest-id");
        SkillPath.Store.setState((prev) => {
          const list = prev.discovery.selectedInterests || [];
          const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
          return { ...prev, discovery: { ...prev.discovery, selectedInterests: next } };
        });
        break;
      }
      case "set-discovery-field": {
        const field = actionEl.getAttribute("data-field");
        const val = actionEl.getAttribute("data-value");
        SkillPath.Store.setState((prev) => ({
          ...prev,
          discovery: { ...prev.discovery, [field]: val }
        }));
        break;
      }
      case "toggle-compare-career": {
        const cid = actionEl.getAttribute("data-career-id");
        SkillPath.Store.setState((prev) => {
          const list = prev.compareCareerIds || [];
          if (list.includes(cid)) {
            return { ...prev, compareCareerIds: list.filter((x) => x !== cid) };
          }
          if (list.length >= 3) {
            SkillPath.showToast("You can compare up to 3 careers at once.", "warning");
            return prev;
          }
          return { ...prev, compareCareerIds: [...list, cid] };
        });
        break;
      }
      case "set-target-career": {
        const cid = actionEl.getAttribute("data-career-id");
        SkillPath.Store.setState((prev) => ({ ...prev, targetCareerId: cid }));
        SkillPath.showToast("Target career updated!", "success");
        navigate("roadmap");
        break;
      }
      case "toggle-skill-complete": {
        const mid = actionEl.getAttribute("data-module-id");
        SkillPath.Store.setState((prev) => {
          const cur = prev.skillProgress[mid] || 0;
          const nextVal = cur === 100 ? 0 : 100;
          const xpDelta = nextVal === 100 ? 30 : 0;
          return {
            ...prev,
            skillProgress: { ...prev.skillProgress, [mid]: nextVal },
            gamification: { ...prev.gamification, xp: (prev.gamification.xp || 0) + xpDelta }
          };
        });
        break;
      }
      case "match-budget-resources": {
        const budget = SkillPath.Store.getState().profile.preferredBudget || "Free";
        SkillPath.Pages.resourcesHandlers.matchBudget(budget);
        SkillPath.showToast(`Filtered resources for ${budget} budget.`, "info");
        render();
        break;
      }
      case "toggle-cert": {
        const certId = actionEl.getAttribute("data-cert-id");
        SkillPath.Store.setState((prev) => {
          const earned = prev.earnedCertIds || [];
          const has = earned.includes(certId);
          const next = has ? earned.filter((x) => x !== certId) : [...earned, certId];
          return {
            ...prev,
            earnedCertIds: next,
            checklist: { ...prev.checklist, certifications: next.length > 0 },
            gamification: { ...prev.gamification, xp: (prev.gamification.xp || 0) + (has ? 0 : 40) }
          };
        });
        break;
      }
      case "toggle-save-opp": {
        const oid = actionEl.getAttribute("data-opp-id");
        SkillPath.Store.setState((prev) => {
          const saved = prev.savedOpportunities || [];
          const next = saved.includes(oid) ? saved.filter((x) => x !== oid) : [...saved, oid];
          return { ...prev, savedOpportunities: next };
        });
        break;
      }
      case "open-eligibility-modal":
        SkillPath.openEligibilityModal(actionEl.getAttribute("data-opp-id"));
        break;
      case "reset-gov-checker":
        SkillPath.Pages.govExamsHandlers.reset();
        render();
        break;
      case "log-study-session": {
        const today = SkillPath.Store.getTodayISO();
        SkillPath.Store.setState((prev) => {
          const g = prev.gamification;
          const newDay = g.lastCheckInDate !== today;
          return {
            ...prev,
            gamification: {
              ...g,
              streakDays: newDay ? (g.streakDays || 0) + 1 : g.streakDays,
              lastCheckInDate: today,
              xp: (g.xp || 0) + 25,
              learningHours: (g.learningHours || 0) + 1
            }
          };
        });
        SkillPath.showToast("Study session logged! +25 XP & +1 learning hour.", "success");
        break;
      }
      case "increment-weekly-skill":
        SkillPath.Store.setState((prev) => ({
          ...prev,
          gamification: {
            ...prev.gamification,
            weeklySkillsDone: (prev.gamification.weeklySkillsDone || 0) + 1,
            xp: (prev.gamification.xp || 0) + 20
          }
        }));
        SkillPath.showToast("Weekly skill goal updated! +20 XP.", "success");
        break;
      case "toggle-leaderboard":
        SkillPath.Store.setState((prev) => ({
          ...prev,
          gamification: { ...prev.gamification, showLeaderboard: !prev.gamification.showLeaderboard }
        }));
        break;
      case "print-page":
        global.print();
        break;
      case "ask-quick-prompt":
        submitChatMessage(actionEl.getAttribute("data-prompt"));
        break;
      case "clear-chat":
        SkillPath.Store.setState((prev) => ({ ...prev, chatHistory: [] }));
        break;
      case "add-resume-project": {
        const t = document.getElementById("new-proj-title")?.value.trim();
        const tech = document.getElementById("new-proj-tech")?.value.trim();
        const desc = document.getElementById("new-proj-desc")?.value.trim();
        if (!t) {
          SkillPath.showToast("Please enter a project title.", "warning");
          return;
        }
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: {
            ...prev.resume,
            customProjects: [...(prev.resume.customProjects || []), { title: t, tech: tech || "General", desc: desc || "" }]
          }
        }));
        SkillPath.showToast("Project added to resume & portfolio!", "success");
        break;
      }
      case "remove-resume-project": {
        const idx = Number(actionEl.getAttribute("data-idx"));
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: {
            ...prev.resume,
            customProjects: (prev.resume.customProjects || []).filter((_, i) => i !== idx)
          }
        }));
        break;
      }
      case "add-resume-achievement": {
        const val = document.getElementById("new-achievement")?.value.trim();
        if (!val) return;
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: { ...prev.resume, achievements: [...(prev.resume.achievements || []), val] }
        }));
        break;
      }
      case "remove-resume-achievement": {
        const idx = Number(actionEl.getAttribute("data-idx"));
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: { ...prev.resume, achievements: (prev.resume.achievements || []).filter((_, i) => i !== idx) }
        }));
        break;
      }
      case "add-resume-internship": {
        const role = document.getElementById("new-int-role")?.value.trim();
        const org = document.getElementById("new-int-org")?.value.trim();
        const desc = document.getElementById("new-int-desc")?.value.trim();
        if (!role) return;
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: {
            ...prev.resume,
            internships: [...(prev.resume.internships || []), { role, org: org || "", desc: desc || "" }]
          }
        }));
        break;
      }
      case "remove-resume-internship": {
        const idx = Number(actionEl.getAttribute("data-idx"));
        SkillPath.Store.setState((prev) => ({
          ...prev,
          resume: { ...prev.resume, internships: (prev.resume.internships || []).filter((_, i) => i !== idx) }
        }));
        break;
      }
      case "export-json": {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(SkillPath.Store.getState(), null, 2));
        const a = document.createElement("a");
        a.href = dataStr;
        a.download = "skillpath-ai-profile.json";
        a.click();
        SkillPath.showToast("Profile JSON exported!", "success");
        break;
      }
      case "reset-demo":
        SkillPath.Store.resetAll();
        SkillPath.showToast("Demo data reset to default student profile.", "info");
        break;
    }
  }

  function handleChange(e) {
    const t = e.target;
    const action = t.getAttribute("data-action");

    if (action === "switch-persona") {
      SkillPath.Store.loadPersona(t.value);
      SkillPath.showToast("Switched demo student profile.", "info");
      return;
    }
    if (action === "toggle-discovery-array") {
      const field = t.getAttribute("data-field");
      const val = t.value;
      SkillPath.Store.setState((prev) => {
        const cur = prev.discovery[field] || [];
        const next = t.checked ? [...cur, val] : cur.filter((x) => x !== val);
        return { ...prev, discovery: { ...prev.discovery, [field]: next } };
      });
      return;
    }
    if (action === "set-skill-proficiency") {
      const sk = t.getAttribute("data-skill");
      SkillPath.Store.setState((prev) => {
        const nextSkills = { ...(prev.discovery.possessedSkills || {}) };
        if (t.value) nextSkills[sk] = t.value;
        else delete nextSkills[sk];
        return { ...prev, discovery: { ...prev.discovery, possessedSkills: nextSkills } };
      });
      return;
    }
    if (action === "select-roadmap-career") {
      SkillPath.Store.setState((prev) => ({ ...prev, targetCareerId: t.value }));
      return;
    }
    if (action === "set-skill-pct") {
      const mid = t.getAttribute("data-module-id");
      SkillPath.Store.setState((prev) => ({
        ...prev,
        skillProgress: { ...prev.skillProgress, [mid]: Number(t.value) }
      }));
      return;
    }
    if (action === "toggle-project") {
      const pid = t.getAttribute("data-project-id");
      SkillPath.Store.setState((prev) => {
        const cur = prev.completedProjects || [];
        const next = t.checked ? [...cur, pid] : cur.filter((x) => x !== pid);
        return {
          ...prev,
          completedProjects: next,
          gamification: { ...prev.gamification, xp: (prev.gamification.xp || 0) + (t.checked ? 50 : 0) }
        };
      });
      return;
    }
    if (action === "toggle-checklist") {
      const cid = t.getAttribute("data-check-id");
      SkillPath.Store.setState((prev) => ({
        ...prev,
        checklist: { ...prev.checklist, [cid]: t.checked },
        gamification: { ...prev.gamification, xp: (prev.gamification.xp || 0) + (t.checked ? 15 : 0) }
      }));
      return;
    }
    if (action === "toggle-challenge") {
      const cid = t.getAttribute("data-challenge-id");
      SkillPath.Store.setState((prev) => ({
        ...prev,
        gamification: {
          ...prev.gamification,
          xp: (prev.gamification.xp || 0) + (t.checked ? 100 : 0),
          challenges: { ...(prev.gamification.challenges || {}), [cid]: t.checked }
        }
      }));
      return;
    }
    if (action === "filter-scholarship-cat") {
      SkillPath.Pages.scholarshipsHandlers.setCategory(t.value);
      render();
      return;
    }
    if (t.hasAttribute("data-res-filter")) {
      const key = t.getAttribute("data-res-filter");
      SkillPath.Pages.resourcesHandlers.setFilter(key, t.value);
      if (key !== "search") render();
      return;
    }
    if (t.hasAttribute("data-opp-filter")) {
      const key = t.getAttribute("data-opp-filter");
      SkillPath.Pages.opportunitiesHandlers.setFilter(key, t.value);
      if (key !== "search") render();
      return;
    }
    if (t.hasAttribute("data-gov-check")) {
      SkillPath.Pages.govExamsHandlers.setOverride(t.getAttribute("data-gov-check"), t.value);
      render();
      return;
    }
    if (t.getAttribute("data-resume-field") === "template") {
      SkillPath.Store.setState((prev) => ({
        ...prev,
        resume: { ...prev.resume, template: t.value }
      }));
    }
  }

  function handleInput(e) {
    const t = e.target;
    if (t.getAttribute("data-res-filter") === "search") {
      SkillPath.Pages.resourcesHandlers.setFilter("search", t.value);
      render({ selector: '[data-res-filter="search"]', pos: t.selectionStart });
      return;
    }
    if (t.getAttribute("data-opp-filter") === "search") {
      SkillPath.Pages.opportunitiesHandlers.setFilter("search", t.value);
      render({ selector: '[data-opp-filter="search"]', pos: t.selectionStart });
      return;
    }
    if (t.hasAttribute("data-resume-field") && t.getAttribute("data-resume-field") !== "template") {
      const field = t.getAttribute("data-resume-field");
      const pos = t.selectionStart;
      SkillPath.Store.setState((prev) => ({
        ...prev,
        resume: { ...prev.resume, [field]: t.value }
      }));
      // Re-restore cursor focus smoothly
      const appEl = document.getElementById("app");
      const restored = appEl && appEl.querySelector(`[data-resume-field="${field}"]`);
      if (restored) {
        restored.focus();
        if (typeof pos === "number") restored.setSelectionRange(pos, pos);
      }
    }
  }

  function handleSubmit(e) {
    if (e.target && e.target.id === "registration-form") {
      e.preventDefault();
      SkillPath.Pages.registerHandlers.readFormIntoState();
      SkillPath.showToast("Profile saved! Now discover your interests.", "success");
      navigate("interests");
      return;
    }
    if (e.target && e.target.id === "chat-form") {
      e.preventDefault();
      const input = document.getElementById("chat-input");
      if (input && input.value.trim()) {
        submitChatMessage(input.value);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    currentRoute = parseRouteFromHash();

    document.body.addEventListener("click", handleClick);
    document.body.addEventListener("change", handleChange);
    document.body.addEventListener("input", handleInput);
    document.body.addEventListener("submit", handleSubmit);

    global.addEventListener("hashchange", () => {
      currentRoute = parseRouteFromHash();
      render();
    });

    SkillPath.Store.subscribe(() => {
      // Preserve resume field focus if active
      const active = document.activeElement;
      const resumeField = active && active.getAttribute && active.getAttribute("data-resume-field");
      if (resumeField) {
        render({ selector: `[data-resume-field="${resumeField}"]`, pos: active.selectionStart });
      } else {
        render();
      }
    });

    render();
  });
})(window);
