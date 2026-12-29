const milestones = [
  {
    pill: "2004 • Born",
    year: "2 October 2004",
    title: "Born in Kolhapur Maharashtra, India",
    sub: "The Beginning of My Story",
    location: "Kolhapur, Maharashtra, India",
    desc: "My journey began on 2nd October 2004 in Kolhapur — a city celebrated for its rich heritage, warmth, and resilience—shaping my curiosity and values from day one.",
    highlights: ["Roots & Values", "Early Curiosity", "Kolhapur Heritage"],
    img: "../assets/images/baby.jpeg"
  },

  {
    pill: "Schooling",
    year: "Primary & Secondary Schooling(2010 - 2020)",
    title: "School Days & Early Foundation",
    sub: "Building Curiosity & Stage Confidence",
    location: "Chikodi / Belagavi, Karnataka",
    desc: "Completed primary education at KHPGS Gandhi Market School Chikodi and secondary education at CSS High School Chikodi Belagavi while discovering an early interest in mathematics, computers, stage speeches, and school cultural activities.",
    highlights: ["Mathematics & Logic", "Stage Speeches", "Cultural Events"],
    img: "../assets/images/educat/school.jpg"
  },

  {
    pill: "PUC (12th)",
    year: "Pre-University Education(2020 - 2022)",
    title: "PUC — Science & Mathematics",
    sub: "Karnataka State Pre-University Board",
    location: "Basav Jyoti Arts, Commerce & Science Pre-University College Nanadi Examba Chikodi Belagavi District, Karnataka",
    desc: "Strengthened my analytical thinking and quantitative problem-solving through Physics, Chemistry, and Mathematics, preparing for an engineering career.",
    highlights: ["Analytical Thinking", "Science & Math", "Problem Solving","Cultural Events","Conducts an Teachers Day Event"],
    img: "../assets/images/educat/PUCollege.webp"
  },

  {
    pill: "Engineering",
    year: "2022 – 2026 • B.E. CSE",
    title: "Computer Science Engineering & Graduation",
    sub: "Hirasugar Institute of Technology (HSIT) Nidasoshi Belagavi • VTU University",
    location: "Nidasoshi, Belagavi, Karnataka",
    desc: "Graduated in Computer Science & Engineering, built full-stack web apps and our IEEE-published Lung Cancer Detection ML system, and led technical presentations and cultural events.",
    highlights: ["B.E. CSE Graduate", "IEEE Research Paper", "Leadership & Presentations"],
    img: "../assets/images/educat/college.jpg"
  },

  {
    pill: "Data Analyst Internship",
    year: "January 2026 – June 2026",
    title: "Data Analyst Internship in Bengaluru",
    sub: "PySpiders / QSpiders • Data Analytics & BI",
    location: "Basavanagudi, Bangalore, Karnataka",
    desc: "Moved to Bengaluru to master real-world Data Analytics—building Python (NumPy, Pandas, Matplotlib) pipelines, writing SQL queries, and designing interactive Power BI & Excel dashboards.",
    highlights: ["Python & Pandas", "SQL Querying", "Power BI & Excel"],
    img: "../assets/images/QSpiders.png"
  },

  {
    pill: "Radical Minds Pvt Ltd • BPO Industry",
    year: "June 2026 – October 2026",
    title: "Corporate BPO Industry Experience",
    sub: "Radical Minds Pvt. Ltd. • Process: Dr. Lal PathLabs",
    location: "HSR Layout Sector 6 Bangalore / On-Site Corporate Operations",
    desc: "Worked as an Associate / Apprentice Trainee in the healthcare BPO sector, honing client communication, SLA discipline, CRM documentation accuracy, and composure under pressure.",
    highlights: ["95%+ QA Compliance", "Client Communication", "SLA & CRM Discipline"],
    img: "../assets/images/RadicalMinds.webp"
  },

  {
    pill: "Upskilling & Job Search",
    year: "November 2026 – Present",
    title: "Independent Upskilling & Job Search",
    sub: "Daily Analytics Revision & Portfolio Mastery",
    location: "Karnataka, India (Open to Relocation)",
    desc: "Dedicated to daily revision and hands-on practice across every core Data Analytics concept—SQL, Python, Power BI, and Excel—while actively interviewing for full-time Data Analyst roles.",
    highlights: ["Daily Concept Revision", "19+ Portfolio Projects", "Ready to Join"],
    img: "../assets/images/upskill.jpeg"
  }
];

let currentStep = 0;
let autoTimer = null;
let currentGalleryIndex = 0;

function renderPills() {
  const container = document.getElementById("milestonePills");
  if (!container) return;

  container.innerHTML = milestones.map((m, idx) =>
    `<button type="button" class="m-pill ${idx === currentStep ? "active" : ""}" onclick="goToMilestone(${idx})">${m.pill}</button>`
  ).join("");
}

function updateMilestone() {
  const m = milestones[currentStep];
  const card = document.getElementById("milestoneCard");

  if (card) {
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "stageReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
  }

  document.getElementById("mYear").textContent = m.year;
  document.getElementById("mTitle").textContent = m.title;
  document.getElementById("mSub").textContent = m.sub;
  document.getElementById("mDesc").textContent = m.desc;
  document.getElementById("mLocationTag").innerHTML = `<i class="fas fa-map-marker-alt"></i> ${m.location}`;

  const imgEl = document.getElementById("mImg");
  imgEl.src = m.img;
  imgEl.onerror = function () {
    this.src = "./assets/images/hero.png";
  };

  document.getElementById("mHighlights").innerHTML = m.highlights
    .map(tag => `<span>${tag}</span>`)
    .join("");

  document.getElementById("stepIndicator").textContent = `Chapter ${currentStep + 1} / ${milestones.length}`;
  const pct = ((currentStep + 1) / milestones.length) * 100;
  document.getElementById("progressFill").style.width = `${pct}%`;

  renderPills();
}

function goToMilestone(idx) {
  currentStep = idx;
  updateMilestone();
}

function nextMilestone() {
  currentStep = (currentStep + 1) % milestones.length;
  updateMilestone();
}

function prevMilestone() {
  currentStep = (currentStep - 1 + milestones.length) % milestones.length;
  updateMilestone();
}

function toggleAutoPlay() {
  const icon = document.getElementById("playIcon");
  const text = document.getElementById("playText");

  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
    icon.className = "fas fa-play";
    text.textContent = "Auto-Play Story";
  } else {
    nextMilestone();
    autoTimer = setInterval(nextMilestone, 3200);
    icon.className = "fas fa-pause";
    text.textContent = "Pause Story";
  }
}

/* ==================== GALLERY FILTERING ==================== */
function filterGallery(cat, btn) {
  document.querySelectorAll(".g-filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  document.querySelectorAll(".gallery-card").forEach(card => {
    card.style.display = (cat === "all" || card.dataset.cat === cat) ? "block" : "none";
  });
}

/* ==================== FULL-SCREEN LIGHTBOX WITH PREV / NEXT ==================== */
function getVisibleGalleryCards() {
  return Array.from(document.querySelectorAll(".gallery-card")).filter(
    card => card.style.display !== "none"
  );
}

function openLightbox(card) {
  const visibleCards = getVisibleGalleryCards();
  currentGalleryIndex = visibleCards.indexOf(card);
  renderLightboxCard(card);

  document.getElementById("lightbox").classList.add("active");
  document.body.style.overflow = "hidden";
}

function renderLightboxCard(card) {
  if (!card) return;
  document.getElementById("lbImg").src = card.querySelector("img").src;
  document.getElementById("lbTitle").textContent = card.querySelector("h4").textContent;
  document.getElementById("lbDesc").textContent = card.querySelector("p").textContent;
}

function stepLightbox(dir) {
  const visibleCards = getVisibleGalleryCards();
  if (!visibleCards.length) return;
  currentGalleryIndex = (currentGalleryIndex + dir + visibleCards.length) % visibleCards.length;
  renderLightboxCard(visibleCards[currentGalleryIndex]);
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("active");
  document.body.style.overflow = "auto";
}

/* ==================== KEYBOARD & SCROLL ANIMATIONS ==================== */
document.addEventListener("keydown", (e) => {
  const lightboxOpen = document.getElementById("lightbox").classList.contains("active");

  if (lightboxOpen) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") stepLightbox(1);
    if (e.key === "ArrowLeft") stepLightbox(-1);
  } else {
    if (e.key === "ArrowRight") nextMilestone();
    if (e.key === "ArrowLeft") prevMilestone();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  updateMilestone();

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 750,
      once: true,
      offset: 50
    });
  }
});
