# SkillPath AI — Peak Growth

**Smart Career Guidance & Opportunity Navigator** (Interactive Hackathon Prototype)

## Headline & Vision
> **"Your Talent. Your Skills. Your Future."**  
> Discover your potential, build in-demand skills, track your career readiness, and unlock opportunities designed around you.

SkillPath AI acts as a student's personal career development companion that continuously answers five questions:
1. **What am I interested in?** (22 interactive interest cards + 6-part talent questionnaire + hidden talent insights)
2. **What career is suitable for me?** (AI career recommendation engine with transparent demo compatibility scores & side-by-side comparison)
3. **What skills should I develop?** (7-stage Skill Development Roadmap from Beginner to Job Ready with dynamic skill completion sliders)
4. **What opportunities am I eligible for right now?** (Strict multi-factor eligibility tracker for Jobs, Internships, and Government Exams + *"Why Am I Not Eligible?"* breakdown)
5. **What should I do next to become career-ready?** (*My Career Progress* tracker, learning streaks & XP, scholarships, PathFinder AI assistant, and fresher Resume & Portfolio Builder)

## Quick Start (Zero Build Step Required)

Run with Python 3:
```bash
python server.py
```
Then open `http://127.0.0.1:8080/` in your browser (or open `index.html` directly).

## Project Structure
```
├── index.html                 # Entry shell & module loader
├── server.py                  # Local Python static dev server
├── styles/
│   ├── tokens.css             # Deep Navy / Electric Blue / Violet / Cyan theme tokens (Dark & Light)
│   ├── layout.css             # Sidebar (all 17 pages), Topbar, responsive grids, print CSS
│   └── components.css         # Cards, badges, progress rings, modals, chat UI, resume paper
└── src/
    ├── config/integrations.js # Production integration points (Gemini API, Supabase/Firebase, Official Portals)
    ├── data/                  # Curated domain datasets (interests, careers, 11+ resource platforms, sample opps, gov exams, scholarships)
    ├── engine/                # State persistence (localStorage), recommender, strict eligibility engine, progress, PathFinder AI
    ├── components/            # SVG icons, SVG charts, Eligibility breakdown modal, App shell
    ├── pages/                 # All 17 interactive views
    └── app.js                 # Hash router & reactive event delegation
```

## Fairness, Privacy & Demo Transparency
- **Non-Discrimination**: Family income, gender, location, and educational board never lower career recommendations. Financial inputs are optional and strictly used to highlight free resources and scholarships.
- **Demo Disclaimers**: Career compatibility percentages are illustrative demo estimates; job/internship listings are clearly labeled sample opportunities; PathFinder AI runs in local profile-aware Demo Mode unless connected to a backend LLM proxy in `src/config/integrations.js`.
