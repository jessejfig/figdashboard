const STORAGE_KEY = "figdashboard-state-v1";
const STEPS_GOAL = 10000;

const bodyTasks = [
  {
    id: "gymCompleted",
    label: "Gym completed",
    detail: "Goal 4x/week",
    type: "check",
  },
  { id: "water", label: "Water", detail: "Goal daily", type: "check" },
  { id: "walkMilo", label: "Walk Milo", detail: "Goal 1x/day", type: "check" },
  {
    id: "steps",
    label: "Steps",
    detail: "Goal 10,000/day",
    type: "number",
    goal: STEPS_GOAL,
    suffix: "steps",
  },
  { id: "protein", label: "Protein hit", detail: "Daily nutrition target", type: "check" },
  { id: "calories", label: "Calories hit", detail: "Daily nutrition target", type: "check" },
  {
    id: "sleepHours",
    label: "Sleep hours",
    detail: "Goal 7+ hours",
    type: "number",
    goal: 7,
    suffix: "hours",
  },
  {
    id: "morningWeight",
    label: "Morning weight",
    detail: "Log the number",
    type: "number",
    suffix: "lbs",
    scoreMode: "logged",
  },
];

const contentBrands = [
  {
    id: "velvetstar",
    label: "Velvetstar",
    detail: "Creator platform visibility",
    accent: "teal",
    tasks: [
      { id: "velvetstarX", label: "X post", detail: "Short-form thought or update", type: "check" },
      { id: "velvetstarIg", label: "IG post/reel/story", detail: "Visual social touchpoint", type: "check" },
      {
        id: "velvetstarCreatorThread",
        label: "Creator outreach post/thread",
        detail: "Public creator-facing content",
        type: "check",
      },
      {
        id: "velvetstarFounderPost",
        label: "Founder-building-in-public post",
        detail: "Build trust through the process",
        type: "check",
      },
    ],
  },
  {
    id: "tatty",
    label: "Tatty",
    detail: "Sales and product content",
    accent: "gold",
    tasks: [
      { id: "tattyTiktok", label: "TikTok post", detail: "Daily short video", type: "check" },
      { id: "tattyIg", label: "IG post/reel/story", detail: "Visual social touchpoint", type: "check" },
      {
        id: "tattyProductAsset",
        label: "Product photo/video created",
        detail: "Fresh selling asset",
        type: "check",
      },
      {
        id: "tattyAffiliateContent",
        label: "Affiliate/UGC outreach",
        detail: "Creator acquisition content",
        type: "check",
      },
    ],
  },
  {
    id: "personal",
    label: "Personal IG / Big Dick Fig",
    detail: "Personal brand and professional presence",
    accent: "purple",
    tasks: [
      {
        id: "personalIg",
        label: "Personal IG post/story/reel",
        detail: "Personal visibility",
        type: "check",
      },
      {
        id: "bigDickFigX",
        label: "X post for @bigdickfig",
        detail: "Personal voice on X",
        type: "check",
      },
      {
        id: "professionalX",
        label: "Professional X post for @figueroa_jesse",
        detail: "Professional authority",
        type: "check",
      },
    ],
  },
];

const businessTasks = [
  {
    id: "velvetstarCreatorOutreach",
    label: "Velvetstar creator outreach",
    detail: "Goal 10-25 creators/day",
    type: "number",
    goal: 10,
    stretch: 25,
    suffix: "creators",
  },
  {
    id: "velvetstarProductTask",
    label: "Velvetstar platform/product task completed",
    detail: "Ship or improve the product",
    type: "check",
  },
  {
    id: "tattySalesMarketingTask",
    label: "Tatty sales/marketing task completed",
    detail: "Move demand forward",
    type: "check",
  },
  {
    id: "tattyAffiliateOutreach",
    label: "Tatty affiliate outreach",
    detail: "Goal 5-10/day",
    type: "number",
    goal: 5,
    stretch: 10,
    suffix: "affiliates",
  },
  {
    id: "customerAdminCleared",
    label: "Customer/service/admin task cleared",
    detail: "Keep operations clean",
    type: "check",
  },
  {
    id: "revenueAction",
    label: "One revenue-generating action completed",
    detail: "Ask, offer, close, follow up",
    type: "check",
  },
];

const moneyTasks = [
  {
    id: "dailyRevenue",
    label: "Daily revenue",
    detail: "Total money in today",
    type: "currency",
    scoreMode: "positive",
  },
  {
    id: "escortingRevenue",
    label: "Escorting bookings/revenue",
    detail: "Track booked revenue",
    type: "currency",
    score: false,
  },
  {
    id: "tattySales",
    label: "Tatty sales",
    detail: "Sales revenue today",
    type: "currency",
    score: false,
  },
  {
    id: "velvetstarSignups",
    label: "Velvetstar signups",
    detail: "New signups today",
    type: "number",
    suffix: "signups",
    score: false,
  },
  {
    id: "taxTransfer",
    label: "Money transferred to taxes",
    detail: "Amount moved aside",
    type: "currency",
    scoreMode: "positive",
  },
  {
    id: "debtCheck",
    label: "Debt payment/check-in",
    detail: "Payment, review, or update",
    type: "check",
  },
  {
    id: "expenseLogged",
    label: "Business expense logged",
    detail: "Capture receipts and categorization",
    type: "check",
  },
];

const scoreGroups = [
  { id: "body", label: "Body", points: 2, tasks: bodyTasks },
  { id: "content", label: "Content", points: 2, tasks: contentBrands.flatMap((brand) => brand.tasks) },
  { id: "business", label: "Business growth", points: 3, tasks: businessTasks },
  { id: "money", label: "Money/admin", points: 2, tasks: moneyTasks },
  { id: "mindset", label: "Mindset/clarity", points: 1, tasks: [] },
];

const allTasks = [...bodyTasks, ...contentBrands.flatMap((brand) => brand.tasks), ...businessTasks, ...moneyTasks];
const scoreableTasks = allTasks.filter((task) => task.score !== false);

let state = loadState();
let activeDate = todayString();

const elements = {
  activeDate: document.querySelector("#active-date"),
  todayButton: document.querySelector("#today-button"),
  resetDayButton: document.querySelector("#reset-day-button"),
  exportButton: document.querySelector("#export-button"),
  importInput: document.querySelector("#import-input"),
  heroScore: document.querySelector("#hero-score"),
  kpiRevenue: document.querySelector("#kpi-revenue"),
  kpiWeeklyRevenue: document.querySelector("#kpi-weekly-revenue"),
  kpiGym: document.querySelector("#kpi-gym"),
  kpiGymCopy: document.querySelector("#kpi-gym-copy"),
  kpiSteps: document.querySelector("#kpi-steps"),
  kpiStepsCopy: document.querySelector("#kpi-steps-copy"),
  kpiCreator: document.querySelector("#kpi-creator"),
  kpiCreatorCopy: document.querySelector("#kpi-creator-copy"),
  todayCompletion: document.querySelector("#today-completion"),
  todayChecklist: document.querySelector("#today-checklist"),
  scoreLabel: document.querySelector("#score-label"),
  scoreBreakdown: document.querySelector("#score-breakdown"),
  mindsetClarity: document.querySelector("#mindset-clarity"),
  weekLabel: document.querySelector("#week-label"),
  weeklyProgress: document.querySelector("#weekly-progress"),
  streaks: document.querySelector("#streaks"),
  bodyTasks: document.querySelector("#body-tasks"),
  contentBrands: document.querySelector("#content-brands"),
  businessTasks: document.querySelector("#business-tasks"),
  moneyTasks: document.querySelector("#money-tasks"),
  postingTotal: document.querySelector("#posting-total"),
  brandScoreboard: document.querySelector("#brand-scoreboard"),
  weeklyReviewMetrics: document.querySelector("#weekly-review-metrics"),
  movedNeedle: document.querySelector("#moved-needle"),
  wastedTime: document.querySelector("#wasted-time"),
};

initialize();

function initialize() {
  elements.activeDate.value = activeDate;
  elements.activeDate.addEventListener("change", (event) => {
    activeDate = event.target.value || todayString();
    renderAll();
  });

  elements.todayButton.addEventListener("click", () => {
    activeDate = todayString();
    elements.activeDate.value = activeDate;
    renderAll();
  });

  elements.resetDayButton.addEventListener("click", () => {
    const confirmed = window.confirm(`Reset all entries for ${formatDate(activeDate)}?`);
    if (!confirmed) return;
    delete state.days[activeDate];
    saveState();
    renderAll();
  });

  elements.mindsetClarity.addEventListener("change", (event) => {
    updateDayValue("mindsetClarity", event.target.checked);
  });

  elements.movedNeedle.addEventListener("input", (event) => {
    updateWeeklyReview("movedNeedle", event.target.value);
  });

  elements.wastedTime.addEventListener("input", (event) => {
    updateWeeklyReview("wastedTime", event.target.value);
  });

  elements.exportButton.addEventListener("click", exportData);
  elements.importInput.addEventListener("change", importData);

  renderTaskSections();
  renderAll();
}

function renderTaskSections() {
  elements.bodyTasks.replaceChildren(...bodyTasks.map((task) => createTaskControl(task)));
  elements.businessTasks.replaceChildren(...businessTasks.map((task) => createTaskControl(task)));
  elements.moneyTasks.replaceChildren(...moneyTasks.map((task) => createTaskControl(task)));

  const brandCards = contentBrands.map((brand) => {
    const card = document.createElement("article");
    card.className = `brand-card ${brand.accent}`;
    card.innerHTML = `
      <div class="brand-card-header">
        <div>
          <p class="eyebrow">${brand.detail}</p>
          <h4>${brand.label}</h4>
        </div>
        <span class="brand-count" data-brand-count="${brand.id}">0/0</span>
      </div>
      <div class="brand-task-list"></div>
    `;
    const list = card.querySelector(".brand-task-list");
    list.replaceChildren(...brand.tasks.map((task) => createTaskControl(task)));
    return card;
  });

  elements.contentBrands.replaceChildren(...brandCards);
}

function renderAll() {
  ensureDay(activeDate);
  renderInputs();
  renderScore();
  renderTodayChecklist();
  renderKpis();
  renderWeeklyProgress();
  renderStreaks();
  renderBrandTracker();
  renderWeeklyReview();
}

function renderInputs() {
  const day = ensureDay(activeDate);
  elements.activeDate.value = activeDate;
  elements.mindsetClarity.checked = Boolean(day.values.mindsetClarity);

  document.querySelectorAll("[data-task-id]").forEach((input) => {
    const task = getTask(input.dataset.taskId);
    const value = day.values[task.id];
    if (task.type === "check") {
      input.checked = Boolean(value);
      input.closest(".task-row")?.classList.toggle("is-complete", Boolean(value));
      return;
    }
    input.value = value ?? "";
    input.closest(".input-row")?.classList.toggle("has-value", hasLoggedValue(value));
  });

  contentBrands.forEach((brand) => {
    const completeCount = brand.tasks.filter((task) => Boolean(day.values[task.id])).length;
    const count = document.querySelector(`[data-brand-count="${brand.id}"]`);
    if (count) count.textContent = `${completeCount}/${brand.tasks.length}`;
  });
}

function renderScore() {
  const day = ensureDay(activeDate);
  const breakdown = getScoreBreakdown(day);

  elements.heroScore.textContent = breakdown.total.toFixed(1);
  elements.scoreLabel.textContent = `${breakdown.total.toFixed(1)} / 10`;
  elements.scoreBreakdown.replaceChildren(
    ...breakdown.groups.map((group) => {
      const row = document.createElement("div");
      row.className = "score-row";
      row.innerHTML = `
        <div>
          <strong>${group.label}</strong>
          <small>${group.earned.toFixed(1)} / ${group.points} pts</small>
        </div>
        <div class="mini-bar" aria-label="${group.label} score progress">
          <span style="width: ${group.percent}%"></span>
        </div>
      `;
      return row;
    }),
  );
}

function renderTodayChecklist() {
  const day = ensureDay(activeDate);
  const items = [
    { label: "Body / Energy", tasks: bodyTasks },
    { label: "Content / Visibility", tasks: contentBrands.flatMap((brand) => brand.tasks) },
    { label: "Business Needle Movers", tasks: businessTasks },
    { label: "Money / CEO Control", tasks: moneyTasks.filter((task) => task.score !== false) },
    { label: "Mindset / clarity", complete: Boolean(day.values.mindsetClarity) },
  ];

  const rows = items.map((item) => {
    const complete =
      typeof item.complete === "boolean" ? item.complete : averageCompletion(item.tasks, day.values) >= 1;
    const row = document.createElement("div");
    row.className = `summary-check ${complete ? "complete" : ""}`;
    row.innerHTML = `
      <span class="summary-dot"></span>
      <strong>${item.label}</strong>
      <small>${complete ? "Complete" : "In progress"}</small>
    `;
    return row;
  });

  const overallPercent = Math.round(averageCompletion(scoreableTasks, day.values) * 100);
  elements.todayCompletion.textContent = `${overallPercent}% complete`;
  elements.todayChecklist.replaceChildren(...rows);
}

function renderKpis() {
  const day = ensureDay(activeDate);
  const weekDates = getWeekDates(activeDate);
  const weeklyRevenue = sumValues(weekDates, ["dailyRevenue"]);
  const gymCount = countChecks(weekDates, "gymCompleted");
  const steps = numericValue(day.values.steps);
  const stepPercent = clamp((steps / STEPS_GOAL) * 100, 0, 100);
  const creatorCount = numericValue(day.values.velvetstarCreatorOutreach);

  elements.kpiRevenue.textContent = formatCurrency(numericValue(day.values.dailyRevenue));
  elements.kpiWeeklyRevenue.textContent = `${formatCurrency(weeklyRevenue)} this week`;
  elements.kpiGym.textContent = `${Math.min(gymCount, 4)}/4`;
  elements.kpiGymCopy.textContent = `${gymCount} session${gymCount === 1 ? "" : "s"} this week`;
  elements.kpiSteps.textContent = `${Math.round(stepPercent)}%`;
  elements.kpiStepsCopy.textContent = `${formatNumber(steps)} / ${formatNumber(STEPS_GOAL)} today`;
  elements.kpiCreator.textContent = formatNumber(creatorCount);
  elements.kpiCreatorCopy.textContent =
    creatorCount >= 25 ? "Stretch goal hit" : creatorCount >= 10 ? "Daily goal hit" : "Goal 10-25 today";
}

function renderWeeklyProgress() {
  const weekDates = getWeekDates(activeDate);
  const metrics = [
    { label: "Gym 4/4 tracker", value: countChecks(weekDates, "gymCompleted"), goal: 4, suffix: "sessions" },
    { label: "Water daily", value: countChecks(weekDates, "water"), goal: 7, suffix: "days" },
    { label: "Walk Milo", value: countChecks(weekDates, "walkMilo"), goal: 7, suffix: "walks" },
    {
      label: "Content posts",
      value: countChecks(weekDates, contentBrands.flatMap((brand) => brand.tasks.map((task) => task.id))),
      goal: contentBrands.flatMap((brand) => brand.tasks).length * 7,
      suffix: "posts",
    },
    {
      label: "Creator outreach",
      value: sumValues(weekDates, ["velvetstarCreatorOutreach"]),
      goal: 70,
      suffix: "creators",
    },
    {
      label: "Tatty affiliate outreach",
      value: sumValues(weekDates, ["tattyAffiliateOutreach"]),
      goal: 35,
      suffix: "affiliates",
    },
    {
      label: "Revenue",
      value: sumValues(weekDates, ["dailyRevenue"]),
      goal: Math.max(sumValues(weekDates, ["dailyRevenue"]), 1),
      suffix: "logged",
      currency: true,
    },
  ];

  elements.weekLabel.textContent = `${formatDate(weekDates[0])} - ${formatDate(weekDates[6])}`;
  elements.weeklyProgress.replaceChildren(...metrics.map(createProgressCard));
}

function renderStreaks() {
  const tracked = [
    { label: "Gym", taskId: "gymCompleted" },
    { label: "Water", taskId: "water" },
    { label: "Walk Milo", taskId: "walkMilo" },
    { label: "Protein", taskId: "protein" },
    { label: "Revenue action", taskId: "revenueAction" },
    { label: "Mindset", taskId: "mindsetClarity" },
  ];

  elements.streaks.replaceChildren(
    ...tracked.map((item) => {
      const streak = calculateStreak(item.taskId, activeDate);
      const card = document.createElement("article");
      card.className = "streak-card";
      card.innerHTML = `
        <span>${item.label}</span>
        <strong>${streak}</strong>
        <small>day streak</small>
      `;
      return card;
    }),
  );
}

function renderBrandTracker() {
  const weekDates = getWeekDates(activeDate);
  let postingTotal = 0;

  const brandCards = contentBrands.map((brand) => {
    const count = countChecks(
      weekDates,
      brand.tasks.map((task) => task.id),
    );
    postingTotal += count;

    const card = document.createElement("article");
    card.className = `brand-score-card ${brand.accent}`;
    card.innerHTML = `
      <div>
        <p class="eyebrow">${brand.detail}</p>
        <h4>${brand.label}</h4>
      </div>
      <strong>${count}</strong>
      <small>${count === 1 ? "post" : "posts"} this week</small>
    `;
    return card;
  });

  elements.postingTotal.textContent = `${postingTotal} post${postingTotal === 1 ? "" : "s"} this week`;
  elements.brandScoreboard.replaceChildren(...brandCards);
}

function renderWeeklyReview() {
  const weekDates = getWeekDates(activeDate);
  const review = getWeeklyReview(activeDate);
  const creatorOutreach = sumValues(weekDates, ["velvetstarCreatorOutreach"]);
  const revenue = sumValues(weekDates, ["dailyRevenue"]);
  const metrics = [
    { label: "Gym count", value: countChecks(weekDates, "gymCompleted") },
    {
      label: "Posts per brand",
      value: contentBrands
        .map((brand) => {
          const count = countChecks(
            weekDates,
            brand.tasks.map((task) => task.id),
          );
          return `${brand.label}: ${count}`;
        })
        .join(" | "),
    },
    { label: "Creator outreach count", value: creatorOutreach },
    { label: "Tatty sales", value: formatCurrency(sumValues(weekDates, ["tattySales"])) },
    { label: "Velvetstar signups", value: sumValues(weekDates, ["velvetstarSignups"]) },
    { label: "Revenue", value: formatCurrency(revenue) },
  ];

  elements.weeklyReviewMetrics.replaceChildren(
    ...metrics.map((metric) => {
      const card = document.createElement("article");
      card.className = "review-card";
      card.innerHTML = `
        <span>${metric.label}</span>
        <strong>${metric.value}</strong>
      `;
      return card;
    }),
  );

  elements.movedNeedle.value = review.movedNeedle || "";
  elements.wastedTime.value = review.wastedTime || "";
}

function createTaskControl(task) {
  const templateId = task.type === "check" ? "#checkbox-template" : "#number-template";
  const template = document.querySelector(templateId);
  const fragment = template.content.cloneNode(true);
  const label = fragment.querySelector("label");
  const input = fragment.querySelector("input");
  const title = fragment.querySelector("strong");
  const detail = fragment.querySelector("small");

  input.dataset.taskId = task.id;
  input.type = task.type === "check" ? "checkbox" : "number";
  if (task.type !== "check") {
    input.placeholder = task.type === "currency" ? "$0" : "0";
    input.min = "0";
    input.step = task.type === "currency" ? "0.01" : "1";
    input.setAttribute("aria-label", task.label);
  }

  title.textContent = task.label;
  detail.textContent = task.detail;
  label.dataset.taskContainer = task.id;

  input.addEventListener(task.type === "check" ? "change" : "input", (event) => {
    const value = task.type === "check" ? event.target.checked : event.target.value;
    updateDayValue(task.id, value);
  });

  return fragment;
}

function createProgressCard(metric) {
  const percent = clamp((metric.value / metric.goal) * 100, 0, 100);
  const card = document.createElement("article");
  card.className = "progress-card";
  const value = metric.currency ? formatCurrency(metric.value) : formatNumber(metric.value);
  const goal = metric.currency ? "" : ` / ${formatNumber(metric.goal)} ${metric.suffix}`;
  card.innerHTML = `
    <div class="progress-copy">
      <strong>${metric.label}</strong>
      <small>${value}${goal}</small>
    </div>
    <div class="progress-track" aria-label="${metric.label} progress">
      <span style="width: ${percent}%"></span>
    </div>
  `;
  return card;
}

function updateDayValue(id, value) {
  const day = ensureDay(activeDate);
  day.values[id] = value;
  day.updatedAt = new Date().toISOString();
  saveState();
  renderAll();
}

function updateWeeklyReview(field, value) {
  const key = weekKey(activeDate);
  state.weeklyReviews[key] ||= {};
  state.weeklyReviews[key][field] = value;
  state.weeklyReviews[key].updatedAt = new Date().toISOString();
  saveState();
}

function getScoreBreakdown(day) {
  const groups = scoreGroups.map((group) => {
    const completion =
      group.id === "mindset" ? (day.values.mindsetClarity ? 1 : 0) : averageCompletion(group.tasks, day.values);
    const earned = completion * group.points;
    return {
      ...group,
      earned,
      percent: Math.round(completion * 100),
    };
  });

  return {
    total: groups.reduce((sum, group) => sum + group.earned, 0),
    groups,
  };
}

function averageCompletion(tasks, values) {
  const scoreable = tasks.filter((task) => task.score !== false);
  if (!scoreable.length) return 0;
  return (
    scoreable.reduce((sum, task) => {
      return sum + getTaskCompletion(task, values[task.id]);
    }, 0) / scoreable.length
  );
}

function getTaskCompletion(task, value) {
  if (task.type === "check") return value ? 1 : 0;
  if (task.scoreMode === "logged") return hasLoggedValue(value) ? 1 : 0;
  if (task.scoreMode === "positive") return numericValue(value) > 0 ? 1 : 0;
  if (task.goal) return clamp(numericValue(value) / task.goal, 0, 1);
  return hasLoggedValue(value) ? 1 : 0;
}

function getTask(id) {
  return allTasks.find((task) => task.id === id);
}

function ensureDay(dateKey) {
  state.days[dateKey] ||= { values: {}, updatedAt: new Date().toISOString() };
  state.days[dateKey].values ||= {};
  return state.days[dateKey];
}

function getWeeklyReview(dateKey) {
  const key = weekKey(dateKey);
  state.weeklyReviews[key] ||= {};
  return state.weeklyReviews[key];
}

function loadState() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return createEmptyState();
    const parsed = JSON.parse(stored);
    return {
      days: parsed.days || {},
      weeklyReviews: parsed.weeklyReviews || {},
    };
  } catch (error) {
    console.warn("Could not load dashboard data. Starting fresh.", error);
    return createEmptyState();
  }
}

function createEmptyState() {
  return {
    days: {},
    weeklyReviews: {},
  };
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `daily-ceo-dashboard-${todayString()}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const [file] = event.target.files;
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      state = {
        days: parsed.days || {},
        weeklyReviews: parsed.weeklyReviews || {},
      };
      saveState();
      renderAll();
    } catch (error) {
      window.alert("That file could not be imported. Please choose a valid dashboard JSON export.");
      console.error(error);
    } finally {
      event.target.value = "";
    }
  });
  reader.readAsText(file);
}

function countChecks(dateKeys, taskIds) {
  const ids = Array.isArray(taskIds) ? taskIds : [taskIds];
  return dateKeys.reduce((sum, dateKey) => {
    const values = state.days[dateKey]?.values || {};
    return sum + ids.filter((id) => Boolean(values[id])).length;
  }, 0);
}

function sumValues(dateKeys, taskIds) {
  const ids = Array.isArray(taskIds) ? taskIds : [taskIds];
  return dateKeys.reduce((sum, dateKey) => {
    const values = state.days[dateKey]?.values || {};
    return sum + ids.reduce((innerSum, id) => innerSum + numericValue(values[id]), 0);
  }, 0);
}

function calculateStreak(taskId, fromDateKey) {
  let cursor = parseDate(fromDateKey);
  let streak = 0;

  while (streak < 365) {
    const key = dateToKey(cursor);
    if (!state.days[key]?.values?.[taskId]) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function getWeekDates(dateKey) {
  const selected = parseDate(dateKey);
  const day = selected.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const start = new Date(selected);
  start.setDate(selected.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return dateToKey(date);
  });
}

function weekKey(dateKey) {
  const [start] = getWeekDates(dateKey);
  return start;
}

function todayString() {
  return dateToKey(new Date());
}

function parseDate(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateToKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateKey) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(parseDate(dateKey));
}

function formatNumber(value) {
  return new Intl.NumberFormat("en").format(Math.round(numericValue(value)));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(numericValue(value));
}

function numericValue(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

function hasLoggedValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
