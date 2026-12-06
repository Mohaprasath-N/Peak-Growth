(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  /**
   * Animated SVG circular progress ring.
   */
  SkillPath.renderProgressRing = function (percent, size = 112, label = "Readiness", color = "#3b82f6") {
    const p = Math.max(0, Math.min(100, Number(percent) || 0));
    const stroke = 9;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (p / 100) * c;
    const gradId = `ringGrad_${Math.random().toString(36).slice(2, 8)}`;

    return `
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:6px;">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${color}" />
              <stop offset="100%" stop-color="#06b6d4" />
            </linearGradient>
          </defs>
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="${stroke}" />
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${gradId})"
            stroke-width="${stroke}" stroke-linecap="round"
            stroke-dasharray="${c}" stroke-dashoffset="${offset}"
            transform="rotate(-90 ${size / 2} ${size / 2})"
            style="transition: stroke-dashoffset 600ms ease;" />
          <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central"
            fill="currentColor" font-size="${Math.round(size * 0.22)}" font-weight="800">${p}%</text>
        </svg>
        ${label ? `<span style="font-size:0.78rem;font-weight:600;color:var(--text-secondary);">${label}</span>` : ""}
      </div>
    `;
  };

  /**
   * Clean horizontal bar chart SVG/HTML for category or sub-metric distributions.
   */
  SkillPath.renderMetricBars = function (items) {
    return `
      <div class="stack-sm">
        ${items.map((item) => `
          <div>
            <div class="flex-between" style="font-size:0.82rem;margin-bottom:4px;">
              <span style="font-weight:600;">${item.label}</span>
              <span class="mono" style="font-weight:700;color:${item.color || "var(--brand-cyan-bright)"};">${item.pct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${item.pct}%;background:${item.color || "var(--gradient-primary)"};"></div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  };

  /**
   * Weekly learning activity SVG bar chart.
   */
  SkillPath.renderWeeklyBarChart = function (streakDays = 7) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const values = days.map((_, i) => {
      const active = i < Math.min(7, Math.max(1, streakDays % 8 || 5));
      return active ? [45, 70, 55, 85, 65, 90, 75][i] : 20;
    });

    const w = 320;
    const h = 128;
    const barW = 26;
    const gap = 18;

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:150px;" role="img" aria-label="Weekly learning activity chart">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
        </defs>
        ${values.map((v, i) => {
          const x = 14 + i * (barW + gap);
          const barH = Math.round((v / 100) * 78);
          const y = 92 - barH;
          return `
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="url(#barGrad)" opacity="${v > 25 ? "0.95" : "0.35"}"/>
            <text x="${x + barW / 2}" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="600">${days[i]}</text>
          `;
        }).join("")}
      </svg>
    `;
  };
})(window);
