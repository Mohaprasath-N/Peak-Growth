(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});
  SkillPath.Pages = SkillPath.Pages || {};

  const QUICK_PROMPTS = [
    "Which career is suitable for me?",
    "What skills should I learn next?",
    "How can I get my first internship?",
    "Which certificates are useful for AI engineering?",
    "Can I apply for this government examination?",
    "How can I improve my job eligibility?",
    "What free courses are available?",
    "How can I build my portfolio?"
  ];

  function formatChatText(txt) {
    return (txt || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
  }

  SkillPath.Pages.assistant = function (state) {
    const aiCfg = SkillPath.Integrations.aiProvider;
    const msgs = state.chatHistory && state.chatHistory.length ? state.chatHistory : [
      {
        role: "ai",
        text: `Hi **${state.profile.fullName || "Student"}**! I'm **PathFinder AI**. I read your saved profile, interests, skill progress, and eligibility checks to give personalized guidance.`
      }
    ];

    return `
      <div class="stack-md">
        <div class="notice notice-info">
          <span style="color:var(--info);">${SkillPath.icon("bot", 19)}</span>
          <div class="flex-between" style="flex:1;">
            <div>
              <strong>PathFinder AI — Demo Mode (Local Profile-Aware Engine)</strong><br/>
              <span style="font-size:0.8rem;">${aiCfg.note}</span>
            </div>
            <button class="btn btn-ghost btn-sm" data-action="clear-chat">Clear Chat</button>
          </div>
        </div>

        <div class="card stack-sm" style="padding:14px;">
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);">Quick Questions (Click to Ask):</div>
          <div class="flex-row" style="gap:7px;">
            ${QUICK_PROMPTS.map((q) => `
              <button type="button" class="btn btn-secondary btn-sm" data-action="ask-quick-prompt" data-prompt="${q}">${q}</button>
            `).join("")}
          </div>
        </div>

        <div class="chat-shell">
          <div class="chat-messages" id="chat-messages-box">
            ${msgs.map((m) => `
              <div class="chat-bubble ${m.role === "user" ? "user" : "ai"}">
                <div>${formatChatText(m.text)}</div>
                ${m.actions && m.actions.length ? `
                  <div class="flex-row" style="margin-top:10px;">
                    ${m.actions.map((a) => `<button class="btn btn-primary btn-sm" data-nav="${a.route}">${a.label} →</button>`).join("")}
                  </div>
                ` : ""}
              </div>
            `).join("")}
          </div>

          <form id="chat-form" class="chat-input-bar">
            <input class="input" id="chat-input" placeholder="Ask PathFinder AI about careers, skills, internships, exams, or free courses..." required />
            <button type="submit" class="btn btn-primary">Send</button>
          </form>
        </div>
      </div>
    `;
  };
})(window);
