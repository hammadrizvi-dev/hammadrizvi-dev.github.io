/* ==========================================================================
   hammadrizvi.tech — Interactive Previews, Theme Toggle & Live GitHub Stats
   ========================================================================== */

const PROJECT_PREVIEWS = {
  "python-data-toolkit": {
    eyebrow: "Python 3.12 · Verified Benchmarks & CS",
    title: "python-data-toolkit-2027",
    summary:
      "Pure Python standard-library utilities, measured benchmarks, Hinglish study notes, and 28 pytest checks verified on every push in GitHub Actions.",
    highlights: [
      "01-event-frequency: Counting 30,000 events (400 keys) cut from 169.78 ms (list scan) to 1.65 ms (dict.get) and 0.73 ms (Counter) — 232.8x speedup.",
      "02-sliding-window: O(n) incremental rolling mean cut 50,000-point runtime from 112.02 ms to 3.88 ms (28.9x faster, max drift 1.38e-12) plus variable two-pointer window.",
      "03-nested-json-flattener & 04-web-log-parser: Iterative stack flattener (safe past 1,200 nested levels) and compiled Nginx access log parser computing p95/p99 latency."
    ],
    code: `# Verified 02-sliding-window/sliding_window.py (112.02 ms -> 3.88 ms)
def rolling_mean_sliding(values, window: int) -> list[float]:
    running_sum = float(sum(values[:window]))
    means = [running_sum / window]
    for i in range(window, len(values)):
        running_sum += values[i] - values[i - window]
        means.append(running_sum / window)
    return means`,
    repoUrl: "https://github.com/hammadrizvi-dev/python-data-toolkit-2027"
  },
  "sql-journey": {
    eyebrow: "SQL · Automated GitHub Actions CI",
    title: "SQL-Journey (MySQL & SQLite)",
    summary:
      "Structured SQL problem-solving covering Joins, Aggregates, CTEs (WITH), Subqueries, and Business Analytics — tested automatically on every push via GitHub Actions.",
    highlights: [
      "116 verified queries across 5 complete modules: Basics & Joins (18), CTEs & Business Analytics (20), Window Functions & Time-Series (20), Interview SQL 50 Capstone (42), and E-Commerce Sales Case Study (16).",
      "Covers production SQL essentials: CHECK/UNIQUE/FK constraints, performance indexes, reusable views, ACID transactions, RFM segmentation, and Market Basket analysis.",
      "Automated CI workflow runs every query on push and fails if any SQL error is introduced."
    ],
    code: `-- Verified Module 03 Part 2: MoM Growth, Running Total & 3-Month Moving Avg
WITH monthly_rev AS (
    SELECT strftime('%Y-%m', order_date) AS order_month,
           SUM(amount) AS monthly_revenue
    FROM orders WHERE status = 'Completed'
    GROUP BY order_month
)
SELECT order_month, monthly_revenue,
       LAG(monthly_revenue) OVER (ORDER BY order_month) AS prev_month_revenue,
       SUM(monthly_revenue) OVER (ORDER BY order_month
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(monthly_revenue) OVER (ORDER BY order_month
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3m
FROM monthly_rev
ORDER BY order_month;`,
    repoUrl: "https://github.com/hammadrizvi-dev/SQL-Journey"
  },
  "data-science-journey": {
    eyebrow: "Python · EDA & Visualization",
    title: "Data-Science-Journey",
    summary:
      "Clean, reproducible repository documenting core NumPy, Pandas, Matplotlib, Seaborn, and end-to-end exploratory data analysis projects.",
    highlights: [
      "Student Performance Analysis: 4-day end-to-end workflow (cleaning, outlier profiling, demographic correlation).",
      "IPL Cricket Analytics: ball-by-ball visualization notebooks using Matplotlib & Seaborn.",
      "Zero hardcoded local paths — every notebook runs cleanly using relative dataset paths."
    ],
    code: `# Student Performance Analysis — Composite Score & Prep Course Impact
import pandas as pd

df = pd.read_csv("../data/student_performance.csv")
df["avg_score"] = df[["math score", "reading score", "writing score"]].mean(axis=1)

summary = (
    df.groupby("test preparation course")["avg_score"]
      .agg(["count", "mean", "median"])
      .round(2)
)
print(summary)`,
    repoUrl: "https://github.com/hammadrizvi-dev/Data-Science-Journey"
  },
  "chatify": {
    eyebrow: "Full-Stack · Real-Time Web App",
    title: "Chatify — Real-Time Messaging App",
    summary:
      "WhatsApp-inspired real-time messaging platform built with Node.js, Express, MongoDB, Socket.IO, and secure JWT authentication.",
    highlights: [
      "Bi-directional instant messaging and live online status powered by Socket.IO.",
      "REST API with Express, MongoDB schemas (User, Message), and JWT-based route protection.",
      "Includes media upload middleware and a step-by-step DEPLOY_GUIDE.md."
    ],
    code: `// Socket.IO Real-Time Message Handler (socket/socketHandler.js)
io.on("connection", (socket) => {
  socket.on("join_room", (userId) => {
    socket.join(userId);
  });

  socket.on("send_message", async ({ senderId, receiverId, text }) => {
    const saved = await Message.create({ sender: senderId, receiver: receiverId, text });
    io.to(receiverId).emit("receive_message", saved);
  });
});`,
    repoUrl: "https://github.com/hammadrizvi-dev/Chatify"
  },
  "yt-video-studio": {
    eyebrow: "TypeScript · Remotion Video Studio",
    title: "yt-video-studio — Automated Explainer Pipeline",
    summary:
      "Remotion + React + TypeScript studio generating short and documentary-style technical videos with automated audio sync and safe-zone audits.",
    highlights: [
      "Deterministic 1080x1920 and 16:9 scene composition built on Remotion and React 19.",
      "CLI workflows for ESLint, TypeScript verification, studio bundles, and channel frame audits.",
      "Automated voiceover and transcript synchronization across multi-scene explainer timelines."
    ],
    code: `# CLI quality & bundle checks in yt-video-studio
npm run lint     # ESLint + TypeScript typecheck
npm run check    # Audit channels, assets, safe zones & pacing
npm run build    # Verify production Remotion bundle`,
    repoUrl: "https://github.com/hammadrizvi-dev/yt-video-studio"
  },
  "portfolio": {
    eyebrow: "Static Web · Custom Domain (hammadrizvi.tech)",
    title: "hammadrizvi.tech — Editorial Portfolio",
    summary:
      "Fast multi-page portfolio hosted on GitHub Pages with custom Cloudflare DNS, light/dark themes, live GitHub stats, and zero external framework bloat.",
    highlights: [
      "Five cleanly structured pages: Home, Projects, Explainers, About, and printable Resume / CV.",
      "Live GitHub API repo telemetry with clean static fallbacks and keyboard-accessible modals.",
      "Hosts interactive whiteboard slide decks and verified daily technical assets."
    ],
    code: `// Live GitHub Telemetry in app.js
const res = await fetch("https://api.github.com/users/hammadrizvi-dev");
const data = await res.json();
if (typeof data.public_repos === "number") {
  repoCountEl.textContent = data.public_repos;
}`,
    repoUrl: "https://github.com/hammadrizvi-dev/hammadrizvi-dev.github.io"
  }
};

const CODE_SNIPPETS = {
  toolkit: `# python-data-toolkit-2027 · O(n) Sliding Window (28.9x faster, pytest CI)
def rolling_mean_sliding(values, window: int) -> list[float]:
    if window <= 0:
        raise ValueError("window must be positive")
    if window > len(values):
        return []
    running_sum = float(sum(values[:window]))
    means = [running_sum / window]
    for i in range(window, len(values)):
        running_sum += values[i] - values[i - window]
        means.append(running_sum / window)
    return means
# Measured on 50,000 points, window=500 -> 3.88 ms vs 112.02 ms naive slice sum`,
  sql: `-- SQL-Journey · Module 03 Part 2 (Verified by GitHub Actions CI)
WITH monthly_rev AS (
    SELECT strftime('%Y-%m', order_date) AS order_month,
           SUM(amount) AS monthly_revenue
    FROM orders WHERE status = 'Completed'
    GROUP BY order_month
)
SELECT order_month, monthly_revenue,
       LAG(monthly_revenue) OVER (ORDER BY order_month) AS prev_month_revenue,
       SUM(monthly_revenue) OVER (ORDER BY order_month
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(monthly_revenue) OVER (ORDER BY order_month
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3m
FROM monthly_rev
ORDER BY order_month;`,
  division: `-- SQL-Journey · Module 04 Relational Division (All Active Projects)
WITH active_req AS (
    SELECT COUNT(*) AS req_count FROM projects WHERE status = 'Active'
),
emp_active AS (
    SELECT ep.employee_id, COUNT(DISTINCT ep.project_id) AS active_cnt
    FROM employee_projects ep
    JOIN projects p ON p.project_id = ep.project_id
    WHERE p.status = 'Active'
    GROUP BY ep.employee_id
)
SELECT e.first_name || ' ' || e.last_name AS employee_name,
       ea.active_cnt AS active_projects_covered
FROM emp_active ea
JOIN employees e ON e.employee_id = ea.employee_id
CROSS JOIN active_req ar
WHERE ea.active_cnt = ar.req_count;`,
  python: `# Data-Science-Journey · Clean Relative Pipeline
import pandas as pd
import seaborn as sns

df = pd.read_csv("../data/student_performance.csv")
df["total_score"] = df["math score"] + df["reading score"] + df["writing score"]

# Parental education vs average performance
cohort = (
    df.groupby("parental level of education")["total_score"]
      .mean()
      .sort_values(ascending=False)
)
print(cohort.round(1))`,
  ci: `# .github/workflows/sql-ci.yml — 116 Verified Queries on Every Push
name: SQL Verification CI
on: [push, pull_request]
jobs:
  verify-sqlite:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: sudo apt-get update && sudo apt-get install -y sqlite3
      - run: |
          sqlite3 -bail test.db < 01-basics-and-joins/sqlite/01_schema_and_seed.sql
          sqlite3 -bail test.db < 04-interview-sql-50/batch3-capstone/02_solutions.sql > /dev/null
          sqlite3 -bail ecommerce.db < 05-ecommerce-case-study/01_schema_and_seed.sql
          sqlite3 -bail ecommerce.db < 05-ecommerce-case-study/03_solutions.sql > /dev/null`
};

// 1. Theme Toggle (Light Editorial Paper <-> Dark Editorial Ink)
function initTheme() {
  const saved = localStorage.getItem("hr-theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeButton(saved);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("hr-theme", next);
      updateThemeButton(next);
    });
  });
}

function updateThemeButton(theme) {
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.textContent = theme === "dark" ? "☀" : "☾";
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light editorial theme" : "Switch to dark editorial theme");
  });
}

// 2. Project Filter Pills
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-category]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        card.style.display = filter === "all" || cats.includes(filter) ? "flex" : "none";
      });
    });
  });
}

// 3. Interactive Preview Modal
function initModal() {
  const backdrop = document.getElementById("preview-modal");
  if (!backdrop) return;

  const eyebrowEl = backdrop.querySelector("[data-modal-eyebrow]");
  const titleEl = backdrop.querySelector("[data-modal-title]");
  const summaryEl = backdrop.querySelector("[data-modal-summary]");
  const listEl = backdrop.querySelector("[data-modal-list]");
  const codeEl = backdrop.querySelector("[data-modal-code]");
  const repoEl = backdrop.querySelector("[data-modal-repo]");

  document.querySelectorAll("[data-preview]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const key = trigger.dataset.preview;
      const item = PROJECT_PREVIEWS[key];
      if (!item) return;

      eyebrowEl.textContent = item.eyebrow;
      titleEl.textContent = item.title;
      summaryEl.textContent = item.summary;
      listEl.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");
      codeEl.textContent = item.code;
      repoEl.href = item.repoUrl;
      backdrop.classList.add("open");
    });
  });

  const closeModal = () => backdrop.classList.remove("open");
  backdrop.querySelectorAll("[data-modal-close]").forEach((btn) => btn.addEventListener("click", closeModal));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// 4. Homepage Code Switcher & Copy Button
function initCodeWindow() {
  const codeBody = document.getElementById("live-code-body");
  if (!codeBody) return;

  const activeBtn = document.querySelector(".code-tab.active");
  let activeKey = (activeBtn && activeBtn.dataset.snippet) || "toolkit";
  codeBody.textContent = CODE_SNIPPETS[activeKey];

  document.querySelectorAll(".code-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeKey = tab.dataset.snippet;
      codeBody.textContent = CODE_SNIPPETS[activeKey];
    });
  });

  const copyBtn = document.getElementById("copy-snippet-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CODE_SNIPPETS[activeKey]);
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
      } catch {
        copyBtn.textContent = "Copy failed";
      }
    });
  }
}

// 5. Live GitHub Telemetry (graceful fallback if API rate-limited)
async function initGitHubStats() {
  const repoCountEl = document.getElementById("gh-repo-count");
  if (!repoCountEl) return;
  try {
    const res = await fetch("https://api.github.com/users/hammadrizvi-dev");
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.public_repos === "number") {
      repoCountEl.textContent = data.public_repos;
    }
  } catch {
    // Keep clean static fallback
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initFilters();
  initModal();
  initCodeWindow();
  initGitHubStats();
});
