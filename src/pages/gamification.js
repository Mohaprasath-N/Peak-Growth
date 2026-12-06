(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  const MOTIVATIONS = [
    "Consistency beats intensity: 30 focused minutes today builds momentum for your dream career.",
    "Every skill you complete unlocks real opportunities—keep building one project at a time.",
    "Great engineers, designers, and officers all started as curious beginners. Stay steady!"
  ];

  SkillPath.Pages.gamification = function (state) {
    const g = state.gamification;
    const prog = SkillPath.computeCareerProgress(state);
    const quote = MOTIVATIONS[(g.streakDays || 0) % MOTIVATIONS.length];
    const weeklyPct = Math.min(100, Math.round(((g.weeklySkillsDone || 0) / Math.max(1, g.weeklySkillsGoal || 5)) * 100));

    const challenges = [
      { id: "ch-10hrs", title: "Log 10+ Learning Hours This Month", reward: "+100 XP", done: Boolean(g.challenges && g.challenges["ch-10hrs"]) },
      { id: "ch-project", title: "Complete 1 Hands-On Portfolio Project", reward: "+150 XP", done: Boolean(g.challenges && g.challenges["ch-project"]) },
      { id: "ch-cert", title: "Earn a Verified Free/Low-Cost Certificate", reward: "+200 XP", done: Boolean(g.challenges && g.challenges["ch-cert"]) }
    ];

    const leaderboard = [
      { name: "Kavya M. (Demo)", xp: 840, streak: 14 },
      { name: state.profile.fullName || "You", xp: g.xp || 0, streak: g.streakDays || 1, isUser: true },
      { name: "Rohan K. (Demo)", xp: 470, streak: 6 },
      { name: "Sneha P. (Demo)", xp: 390, streak: 5 }
    ].sort((a, b) => b.xp - a.xp);

    return `
      <div class="stack-lg">
        <!-- Motivational Banner & Streak Actions -->
        <div class="card flex-between" style="background:var(--gradient-subtle);border-color:rgba(245,158,11,0.32);">
          <div class="stack-sm">
            <div class="flex-row">
              <span class="badge badge-warning">🔥 ${g.streakDays}-Day Learning Streak</span>
              <span class="badge badge-violet">🏆 ${g.xp} XP Earned (Level ${prog.level})</span>
              <span class="badge badge-cyan">🎯 Weekly Goal: ${g.weeklySkillsDone}/${g.weeklySkillsGoal} Skills</span>
            </div>
            <h2 style="margin:4px 0 0;font-size:1.3rem;">Daily Motivation</h2>
            <p class="muted" style="margin:0;font-size:0.9rem;">“${quote}”</p>
          </div>
          <div class="flex-row">
            <button class="btn btn-primary" data-action="log-study-session">
              ${SkillPath.icon("flame", 16)} Log Today's Study (+25 XP)
            </button>
          </div>
        </div>

        <!-- Weekly Goal & Monthly Challenges -->
        <div class="grid-2">
          <div class="card stack-md">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Weekly Learning Goal</h3>
              <span class="mono" style="font-weight:700;color:var(--brand-cyan-bright);">${weeklyPct}%</span>
            </div>
            <div class="progress-track" style="height:10px;">
              <div class="progress-fill" style="width:${weeklyPct}%;"></div>
            </div>
            <div class="flex-between">
              <span class="muted" style="font-size:0.84rem;">${g.weeklySkillsDone} of ${g.weeklySkillsGoal} weekly skill sessions completed</span>
              <div class="flex-row">
                <button class="btn btn-secondary btn-sm" data-action="increment-weekly-skill">+1 Skill Done</button>
              </div>
            </div>
            <div style="padding-top:8px;border-top:1px solid var(--border-subtle);">
              <div class="flex-between" style="font-size:0.8rem;margin-bottom:4px;">
                <span>Level ${prog.level} XP Progress</span>
                <span class="mono">${prog.xpIntoLevel} / ${prog.xpForNext} XP</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill success" style="width:${Math.round((prog.xpIntoLevel / prog.xpForNext) * 100)}%;"></div>
              </div>
            </div>
          </div>

          <div class="card stack-sm">
            <h3 style="margin:0;font-size:1rem;">Monthly Achievement Challenges</h3>
            ${challenges.map((ch) => `
              <label class="checkbox-row ${ch.done ? "checked" : ""}">
                <input type="checkbox" data-action="toggle-challenge" data-challenge-id="${ch.id}" ${ch.done ? "checked" : ""} />
                <div class="flex-between" style="flex:1;">
                  <span style="font-weight:600;font-size:0.86rem;">${ch.title}</span>
                  <span class="badge badge-violet">${ch.reward}</span>
                </div>
              </label>
            `).join("")}
          </div>
        </div>

        <!-- Milestone Badges -->
        <div class="card stack-md">
          <div class="flex-between">
            <div>
              <h3 class="section-title">Milestone Badges</h3>
              <p class="section-subtitle">Badges unlock automatically from your profile, streaks, roadmap progress, projects, and certifications.</p>
            </div>
            <span class="badge badge-success">${prog.badges.filter((b) => b.unlocked).length}/${prog.badges.length} Unlocked</span>
          </div>
          <div class="grid-3">
            ${prog.badges.map((b) => `
              <div class="card" style="background:var(--bg-elevated);opacity:${b.unlocked ? "1" : "0.55"};border-color:${b.unlocked ? "rgba(16,185,129,0.45)" : "var(--border-subtle)"};">
                <div class="flex-between" style="margin-bottom:8px;">
                  <div class="interest-icon-box" style="width:36px;height:36px;background:${b.unlocked ? "var(--gradient-primary)" : "rgba(148,163,184,0.2)"};">
                    ${SkillPath.icon(b.icon, 18)}
                  </div>
                  <span class="badge ${b.unlocked ? "badge-success" : "badge-neutral"}">${b.unlocked ? "Unlocked" : "Locked"}</span>
                </div>
                <strong style="font-size:0.95rem;">${b.name}</strong>
                <p class="muted" style="margin:4px 0 0;font-size:0.8rem;">${b.desc}</p>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Achievement Certificate & Optional Leaderboard -->
        <div class="grid-2">
          <div class="card stack-sm" style="border-color:rgba(6,182,212,0.35);">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">SkillPath AI Milestone Certificate (Preview)</h3>
              <button class="btn btn-secondary btn-sm" data-action="print-page">${SkillPath.icon("printer", 14)} Print</button>
            </div>
            <div style="padding:20px;border-radius:12px;border:2px dashed rgba(59,130,246,0.45);background:var(--bg-elevated);text-align:center;">
              <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brand-cyan-bright);font-weight:700;">Peak Growth • SkillPath AI</div>
              <h4 style="margin:8px 0 4px;font-size:1.2rem;">Certificate of Learning Progress</h4>
              <p class="muted" style="margin:0;font-size:0.84rem;">Awarded in Demo Mode to</p>
              <div style="font-size:1.25rem;font-weight:800;margin:6px 0;" class="text-gradient">${state.profile.fullName || "Dedicated Student"}</div>
              <p class="muted" style="margin:0;font-size:0.8rem;">
                For achieving <strong>Level ${prog.level} (${g.xp} XP)</strong> &amp; <strong>${prog.overallReadiness}% Career Readiness</strong> toward <strong>${prog.career.title}</strong>.
              </p>
            </div>
          </div>

          <div class="card stack-sm">
            <div class="flex-between">
              <h3 style="margin:0;font-size:1rem;">Community Learning Leaderboard (Optional)</h3>
              <button class="btn btn-ghost btn-sm" data-action="toggle-leaderboard">
                ${g.showLeaderboard ? "Hide" : "Show"}
              </button>
            </div>
            ${g.showLeaderboard ? `
              <div class="stack-sm">
                ${leaderboard.map((row, idx) => `
                  <div class="flex-between" style="padding:9px 12px;border-radius:10px;background:${row.isUser ? "var(--gradient-subtle)" : "var(--bg-elevated)"};border:1px solid ${row.isUser ? "var(--brand-blue)" : "var(--border-subtle)"};">
                    <div class="flex-row">
                      <strong class="mono">#${idx + 1}</strong>
                      <span style="font-weight:${row.isUser ? "700" : "500"};font-size:0.86rem;">${row.name}</span>
                    </div>
                    <span class="badge badge-cyan mono">${row.xp} XP • 🔥 ${row.streak}d</span>
                  </div>
                `).join("")}
              </div>
            ` : `<p class="muted" style="margin:0;font-size:0.84rem;">Leaderboard hidden. Focus purely on your personal streak at your own pace.</p>`}
          </div>
        </div>
      </div>
    `;
  };
})(window);
