(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  /**
   * Clearly separated integration points for production upgrades.
   * In prototype / hackathon demo mode, all external flags are false so
   * the UI transparently operates with local deterministic engines & sample data.
   */
  SkillPath.Integrations = {
    mode: "demo-local",
    aiProvider: {
      configured: false,
      providerName: "Gemini API (via Backend Proxy)",
      endpoint: "/api/pathfinder-chat",
      note: "Demo Mode active: PathFinder AI uses local profile-aware reasoning. Never claims live LLM access."
    },
    database: {
      configured: false,
      providerName: "Browser LocalStorage (Supabase/Firebase ready)",
      note: "Student profiles, progress, streaks, and resumes persist locally in browser storage."
    },
    opportunitiesFeed: {
      configured: false,
      providerName: "Verified Official Feeds (NSP / NCS / Company Portals)",
      note: "Prototype displays clearly labeled sample opportunities and official portal reference links."
    }
  };
})(window);
