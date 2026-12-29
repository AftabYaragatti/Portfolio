const rolesData = {
  "self-learning": {
    category: "Technical Upskilling & Practice",
    title: "Data Analytics Practitioner (Independent)",
    company: "Self-Directed Learning & Portfolio Development",
    duration: "Nov 2026 – Present",
    location: "Belagavi Karnataka, India (Open to Relocation)",
    stipend: "Independent Practice / Actively Seeking Full-Time Role",
    workDone: [
      "Revising and practicing core <strong>SQL querying</strong> (Joins, Subqueries, CTEs, Window Functions) and business case problems daily.",
      "Building end-to-end <strong>Power BI dashboards</strong> with star-schema data modeling, DAX time-intelligence calculations, and interactive KPI storytelling."    ],
    achievements: [
      "Maintained a consistent daily revision schedule covering SQL, Excel, Python, Statistics, and BI reporting concepts.",
      "Ready for immediate joining across Data Analyst, Business Analyst, and MIS/Reporting Analyst roles."
    ],
    skills: [
      "SQL",
      "Power BI & DAX",
      "Python (Pandas, NumPy)",
      "Microsoft Excel",
      "Exploratory Data Analysis",
      "Data Visualization"
    ],
    environment: "Disciplined, self-paced daily practice routine focused on hands-on dataset problem solving, GitHub version control, and mock technical interview preparation.",
    reasonHeading: "Current Career Objective",
    reason: "Actively revising every core Data Analytics tool and concept daily while interviewing for a full-time <strong>Data Analyst / Business Analyst</strong> position where I can turn raw data into actionable business decisions."
  },

  "radical-minds": {
    category: "Non-Technical Experience",
    title: "Associate / Apprentice Trainee",
    company: "Radical Minds Pvt. Ltd. • Process: Dr. Lal PathLabs (BPO)",
    duration: "Jun 2026 – Oct 2026",
    location: "HSR Layout Sector 6 Bangalore / India (On-Site)",
    stipend: "Apprentice Stipend (NAPS)",
    workDone: [
      "Handled inbound and outbound diagnostic support calls for the <strong>Dr. Lal PathLabs</strong> healthcare process, assisting patients with test bookings, home sample collection scheduling, and report tracking.",
      "Logged accurate patient interactions, call dispositions, and escalations inside the enterprise CRM system.",
      "Coordinated between lab dispatch teams and customers to ensure timely sample pickup and query resolution."
    ],
    achievements: [
      "Consistently achieved <strong>95%+ Quality Assurance (QA)</strong> and customer satisfaction scores across daily diagnostic interactions.",
      "Met daily call handling and Average Handling Time (AHT) targets while maintaining zero critical CRM data-entry errors.",
      "Appreciated by team leads for clear, empathetic communication with patients during peak operational hours."
    ],
    skills: [
      "Client Communication",
      "Healthcare BPO Operations",
      "CRM Documentation",
      "SLA & KPI Adherence",
      "Active Listening",
      "Problem Resolution"
    ],
    environment: "Fast-paced, metric-driven corporate BPO operations floor with structured shifts, daily team huddles, real-time SLA tracking, and supportive quality coaching.",
    reasonHeading: "Reason for Leaving",
    reason: "Completed the scheduled apprenticeship tenure and transitioned full-time toward my core career goal in <strong>Data Analytics & Business Intelligence</strong>, combining technical analytics skills with strong client-facing communication."
  },

  "qspiders": {
    category: "Technical Experience",
    title: "Data Analyst Intern",
    company: "QSpiders • Data Analytics & Business Intelligence",
    duration: "Jan 2026 – Jun 2026",
    location: "Basavanagudi Bengaluru, Karnataka",
    stipend: "Unpaid / Training-cum-Internship",
    workDone: [
      "Cleaned, transformed, and validated raw multi-table retail and business datasets using <strong>Python (Pandas, NumPy)</strong> and <strong>Microsoft Excel</strong>.",
      "Wrote complex <strong>SQL queries</strong> (Joins, CTEs, Window Functions, Aggregations) to extract KPIs and uncover sales & customer trends.",
      "Designed interactive <strong>Power BI dashboards</strong> with star-schema data models and custom DAX measures (MTD, YoY, variance analysis)."
    ],
    achievements: [
      "Delivered end-to-end analytical case studies including the <strong>Interactive Mobile Sales Dashboard</strong> on schedule with 100% data accuracy.",
      "Reduced manual spreadsheet reporting time by automating data cleaning workflows in Python and connecting structured views to Power BI.",
      "Completed all weekly SQL & Python analytical assignments and technical evaluations with top batch scores."
    ],
    skills: [
      "Power BI & DAX",
      "SQL Querying",
      "Python (Pandas, NumPy)",
      "Matplotlib & Seaborn",
      "Advanced Excel",
      "Data Cleaning & EDA"
    ],
    environment: "Collaborative, project-driven technical analytics lab with daily hands-on coding tasks, mentor code reviews, peer dashboard presentations, and structured problem-solving sprints.",
    reasonHeading: "Reason for Leaving",
    reason: "Successfully completed the 6-month Data Analyst internship program and moved into corporate industry exposure to strengthen real-world operational and client-handling experience."
  }
};

function openRoleModal(roleKey) {
  const r = rolesData[roleKey];
  if (!r) return;

  document.getElementById("mCategory").textContent = r.category;
  document.getElementById("mRoleTitle").textContent = r.title;
  document.getElementById("mCompany").textContent = r.company;
  document.getElementById("mDuration").textContent = r.duration;
  document.getElementById("mLocation").textContent = r.location;
  document.getElementById("mStipend").textContent = r.stipend;
  document.getElementById("mEnvironment").textContent = r.environment;
  document.getElementById("mReasonHeading").innerHTML = `<i class="fas fa-sign-out-alt"></i> ${r.reasonHeading}`;
  document.getElementById("mReason").innerHTML = r.reason;

  document.getElementById("mWorkDone").innerHTML = r.workDone.map(item => `<li>${item}</li>`).join("");
  document.getElementById("mAchievements").innerHTML = r.achievements.map(item => `<li>${item}</li>`).join("");
  document.getElementById("mSkills").innerHTML = r.skills.map(skill => `<span>${skill}</span>`).join("");

  document.getElementById("roleModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeRoleModal() {
  document.getElementById("roleModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function closeModalOutside(e) {
  if (e.target.id === "roleModal") closeRoleModal();
}

function filterRoles(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  document.querySelectorAll(".box-container .box").forEach(card => {
    card.style.display = (category === "all" || card.dataset.category === category) ? "flex" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const roleParam = params.get("role");
  if (roleParam && rolesData[roleParam]) {
    openRoleModal(roleParam);
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeRoleModal();
});
