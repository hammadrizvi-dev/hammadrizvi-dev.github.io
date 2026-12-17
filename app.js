/* ==========================================================================
   hammadrizvi.tech | Interactive Previews, Theme Toggle & Live GitHub Stats
   ========================================================================== */

const PROJECT_PREVIEWS = {
  "python-data-toolkit": {
    eyebrow: "Python 3.12 · Core, Libraries & Streamlit",
    title: "Python-Journey",
    summary:
      "Python Core internals, 7 pure stdlib data utilities, NumPy OLS & vectorization, Pandas cleaning pipelines, Matplotlib/Seaborn/Plotly visuals, a Streamlit Retail Workbench, and 7 visual PDF guides across 12 executed notebooks.",
    highlights: [
      "01-python-core: Containers/O(1) sets, yield tracemalloc streams, 6 pipeline traps + 7 tested stdlib utilities (Counter, O(n) sliding window, iterative JSON flattener, Nginx log parser, chunked CSV, regex PII sanitizer, UTC normalizer).",
      "02-numpy & 03-pandas: Strides/views, 3-step broadcasting, Normal-Equation OLS, clinical trials & smartphone regex cleaning, agg vs transform, and time-series windows.",
      "04-data-visualization & 05-streamlit-app: Matplotlib OO mosaic, Seaborn facets, Plotly interactive HTML exports, and an AppTest-verified Streamlit Superstore Workbench."
    ],
    code: `# Python-Journey · O(n) Sliding Window (01-python-core/toolkit/sliding_window.py)
def rolling_mean_sliding(values, window: int) -> list[float]:
    running_sum = float(sum(values[:window]))
    means = [running_sum / window]
    for i in range(window, len(values)):
        running_sum += values[i] - values[i - window]
        means.append(running_sum / window)
    return means`,
    repoUrl: "https://github.com/hammadrizvi-dev/Python-Journey"
  },
  "sql-journey": {
    eyebrow: "SQL · Automated GitHub Actions CI",
    title: "SQL-Journey (MySQL & SQLite)",
    summary:
      "Structured SQL problem-solving covering Joins, Aggregates, CTEs (WITH), Subqueries, and Business Analytics verified automatically on every push via GitHub Actions.",
    highlights: [
      "116 verified queries across 5 complete modules: Basics & Joins (18), CTEs & Business Analytics (20), Window Functions & Time-Series (20), Interview SQL 50 Capstone (42), and E-Commerce Case Study (16).",
      "Covers production SQL essentials: CHECK/UNIQUE/FK constraints, indexes, reusable views, ACID transactions, RFM segmentation, and an E-Commerce ER schema diagram.",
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
    eyebrow: "Data Science · Applied EDA & ML",
    title: "Data-Science-Journey",
    summary:
      "Applied Exploratory Data Analysis, RFM segmentation, feature engineering, and interpretable Scikit-Learn baselines across four real-world datasets.",
    highlights: [
      "Superstore Retail (9,994 lines / 5,009 orders): Diagnosed >20% discount margin collapse (-15.3% to -77.4%), RFM customer segmentation, and yearly cohorts.",
      "IBM Telco Churn (7,043 accounts): Fixed TotalCharges blanks, quantified contract churn disparity (42.7% vs 2.8%), and reached 0.8455 ± 0.0108 5-fold CV ROC-AUC.",
      "Titanic (891 rows, 38.38% survival, IndividualFare) & Student Performance (100 rows, study_hours r = 0.480, 0 IQR outliers)."
    ],
    code: `# Data-Science-Journey · Student Performance Correlation (100 rows)
import pandas as pd

df = pd.read_csv("data/student_performance.csv")
print("Mean final marks:", round(df["final_marks"].mean(), 1))
print("Study hours corr:", round(df["study_hours"].corr(df["final_marks"]), 3))
print(df.groupby("gender")[["previous_marks", "final_marks"]].mean().round(1))`,
    repoUrl: "https://github.com/hammadrizvi-dev/Data-Science-Journey"
  },
  "c-dsa-foundations": {
    eyebrow: "C11 & C++17 · Automated CI",
    title: "C-and-DSA-Foundations",
    summary:
      "Modular C11 pointers/memory/file I/O fundamentals and C++17 Design & Analysis of Algorithms library verified with strict -Wall -Wextra -Werror checks on Ubuntu CI.",
    highlights: [
      "01-c-fundamentals: Pointers, recursion, dynamic IntVector (malloc/realloc/free), case-insensitive palindrome check, and file I/O tested cleanly.",
      "02-algorithms-and-dsa: Divide & Conquer MinMax, Bubble/Selection/Quick/Merge Sort, Binary Search, Fractional Knapsack, Prim's and Kruskal's MST.",
      "Ubuntu CI Benchmarks (6,000 ints, -O2): QuickSort (0.252 ms) and MergeSort (0.478 ms) vs BubbleSort (12.732 ms) and SelectionSort (34.502 ms)."
    ],
    code: `// Kruskal's MST with Union-Find path compression (algorithms.cpp)
for (const MstEdge &e : sorted_edges) {
    if (dsu.unite(e.u, e.v)) {
        total_weight += e.weight;
        chosen.push_back(e);
    }
}`,
    repoUrl: "https://github.com/hammadrizvi-dev/C-and-DSA-Foundations"
  },
  "java-core-oop": {
    eyebrow: "Java · OOP, Threads & Swing CI",
    title: "Java-Core-and-OOP",
    summary:
      "Core Java fundamentals, interface polymorphism, custom exceptions, data structures, Producer-Consumer multithreading, and Swing desktop GUIs checked in CI.",
    highlights: [
      "OOP & Exceptions: Payment interface polymorphism (UPI, Card, Cash), BankAccount overdraft checks (InsufficientBalanceException), and bound/vetoable JavaBeans.",
      "Data Structures & Concurrency: ArrayStack, wraparound CircularQueue, synchronized BoundedBuffer with wait/notifyAll, and UpperCaseFile stream transform.",
      "Verified by 7 core checks in CoreTestRunner plus headless javac builds for ScientificCalculator, MiniWord, and AnalogClockPanel."
    ],
    code: `// Synchronized wait/notifyAll queue (BoundedBuffer.java)
public synchronized void put(int item) throws InterruptedException {
    while (items.size() == capacity) {
        wait();
    }
    items.add(item);
    notifyAll();
}`,
    repoUrl: "https://github.com/hammadrizvi-dev/Java-Core-and-OOP"
  },
  "chatify": {
    eyebrow: "Full-Stack · Real-Time Web App",
    title: "Chatify | Real-Time Messaging App",
    summary:
      "Real-time messaging platform built with Node.js, Express 5, MongoDB, Socket.IO, and JWT authentication.",
    highlights: [
      "Bi-directional instant messaging, typing indicators, read receipts, delete-for-everyone events, and online presence via Socket.IO.",
      "REST API with Express, MongoDB schemas (User, Message), JWT auth, and Multer file upload handling.",
      "Includes Nodemailer OTP setup and deployment instructions in DEPLOY_GUIDE.md."
    ],
    code: `// Socket.IO Real-Time Message Handler (socket/socketHandler.js)
socket.on("private message", async (data) => {
  const newMsg = new Message({
    sender: data.from, receiver: data.to, text: data.message
  });
  const savedMsg = await newMsg.save();
  socket.emit("message_status", { msgId: data.msgId, status: "sent" });
  if (users[data.to]) {
    io.to(users[data.to]).emit("private message", { ...data, dbId: savedMsg._id });
  }
});`,
    repoUrl: "https://github.com/hammadrizvi-dev/Chatify"
  },
  "yt-video-studio": {
    eyebrow: "TypeScript · Remotion Video Studio",
    title: "yt-video-studio | Automated Explainer Pipeline",
    summary:
      "Remotion + React + TypeScript studio generating short and technical video explainers with automated audio sync and safe-zone audits.",
    highlights: [
      "Deterministic 1080x1920 and 16:9 scene composition built on Remotion and React.",
      "CLI workflows for ESLint, TypeScript verification, studio bundles, and frame audits.",
      "Automated voiceover and transcript synchronization across multi-scene timelines."
    ],
    code: `# CLI quality & bundle checks in yt-video-studio
npm run lint     # ESLint + TypeScript typecheck
npm run check    # Audit channels, assets, safe zones & pacing
npm run build    # Verify production Remotion bundle`,
    repoUrl: "https://github.com/hammadrizvi-dev/yt-video-studio"
  },
  "portfolio": {
    eyebrow: "Static Web · Custom Domain (hammadrizvi.tech)",
    title: "hammadrizvi.tech | Developer Portfolio",
    summary:
      "Fast multi-page portfolio hosted on GitHub Pages with custom domain DNS, light/dark themes, live GitHub stats, and zero framework bloat.",
    highlights: [
      "Five clean pages: Home, Projects, Explainers, About, and print-ready Resume / CV.",
      "Live GitHub API repo telemetry with static fallbacks and keyboard-accessible modals.",
      "Hosts interactive whiteboard slide decks and study notes."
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
  toolkit: `# Python-Journey · O(n) Sliding Window (01-python-core/toolkit/sliding_window.py)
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
  python: `# Data-Science-Journey · Student Performance Correlation (100 rows)
import pandas as pd

df = pd.read_csv("data/student_performance.csv")
corr_study = df["study_hours"].corr(df["final_marks"])
corr_att = df["attendance"].corr(df["final_marks"])

summary = df.groupby("gender")[["previous_marks", "final_marks"]].mean().round(1)
print(f"Study corr: {corr_study:.2f} | Attendance corr: {corr_att:.2f}")
print(summary)`,
  ci: `# .github/workflows/sql-ci.yml (116 Verified Queries on Every Push)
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
