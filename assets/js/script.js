$(document).ready(function () {

    // Mobile menu toggle
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // Close mobile menu on scroll & highlight active navbar section
    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        // Scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // Smooth scrolling for internal anchor links
    $('a[href^="#"]').on('click', function (e) {
        const target = $(this).attr('href');
        if (target.length > 1 && $(target).length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(target).offset().top,
            }, 500, 'linear');
        }
    });

    // Contact form validation
    $("#contact-form").submit(function (event) {
        event.preventDefault();

        let name = $("input[name='name']").val().trim();
        let email = $("input[name='email']").val().trim();
        let phone = $("input[name='phone']").val().trim();
        let message = $("textarea[name='message']").val().trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill all required fields.");
            return;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Enter a valid email address.");
            return;
        }

        if (phone !== "" && !/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number.");
            return;
        }

        alert("Your message has been submitted successfully!");
        $("#contact-form")[0].reset();
    });

});

// Tab title change on visibility change
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === "visible") {
        document.title = "Portfolio | Aftab Yaragatti";
        $("#favicon").attr("href", "assets/images/favicon.png");
    } else {
        document.title = "Come Back To Portfolio";
        $("#favicon").attr("href", "assets/images/favhand.png");
    }
});

// Typed.js hero text animation
if (document.querySelector(".typing-text")) {
    var typed = new Typed(".typing-text", {
        strings: [
            "Data Analyst",
            "Business Analyst",
            "Power BI Developer",
            "Python Developer",
            "Frontend Developer",
            "SQL Developer"
        ],
        loop: true,
        typeSpeed: 50,
        backSpeed: 25,
        backDelay: 500,
    });
}

// VanillaTilt effect (excluding .work .box so rotating border stays smooth)
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".about .tilt, .home .tilt"), {
        max: 15,
    });
}

/* ===== SCROLL REVEAL ANIMATION ===== */
if (typeof ScrollReveal !== "undefined") {
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 800,
        reset: false
    });

    /* SCROLL HOME */
    srtop.reveal('.home .content h3', { delay: 150 });
    srtop.reveal('.home .content p', { delay: 150 });
    srtop.reveal('.home .content .btn', { delay: 150 });
    srtop.reveal('.home .image', { delay: 300 });
    srtop.reveal('.home .social-icons li', { interval: 150 });

    /* SCROLL ABOUT */
    srtop.reveal('.about .content h3', { delay: 150 });
    srtop.reveal('.about .content .tag', { delay: 150 });
    srtop.reveal('.about .content p', { delay: 150 });
    srtop.reveal('.about .content .box-container', { delay: 150 });
    srtop.reveal('.about .content .resumebtn', { delay: 150 });

    /* SCROLL SKILLS */
    srtop.reveal('.skills .container', { delay: 150 });
    srtop.reveal('.skills .container .bar', { interval: 80 });

    /* SCROLL EDUCATION */
    srtop.reveal('.education .box', { interval: 150 });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 150 });

    /* SCROLL CERTIFICATION / EXPERIENCE */
    srtop.reveal('.certification .timeline', { delay: 200 });
    srtop.reveal('.certification .timeline .container.left', { origin: 'left', distance: '50px', interval: 180 });
    srtop.reveal('.certification .timeline .container.right', { origin: 'right', distance: '50px', interval: 180 });

    /* SCROLL EXPERIENCE */
    srtop.reveal('.experience .timeline', { delay: 200 });
    srtop.reveal('.experience .timeline .container', { interval: 200 });

    /* SCROLL CONTACT */
    srtop.reveal('.contact .container', { delay: 200 });
}

/* ===== SAME-PAGE EXPERIENCE MODAL ===== */
const homeExperienceData = {
  "self-learning": {
    category: "Technical Upskilling & Practice",
    title: "Data Analytics Practitioner (Independent)",
    company: "Self-Directed Learning & Portfolio Development",
    duration: "Nov 2026 – Present",
    location: "Belagavi Karnataka, India (Open to Relocation)",
    stipend: "Independent Practice / Actively Seeking Full-Time Role",
    workDone: [
      "Revising and practicing core <strong>SQL querying</strong> (Joins, Subqueries, CTEs, Window Functions) and business case problems daily.",
      "Building end-to-end <strong>Power BI dashboards</strong> with star-schema data modeling, DAX time-intelligence calculations, and interactive KPI storytelling."
    ],
    achievements: [
      "Maintained a consistent daily revision schedule covering SQL, Excel, Python, Statistics, and BI reporting concepts.",
      "Ready for immediate joining across Data Analyst, Business Analyst, and MIS/Reporting Analyst roles."
    ],
    skills: ["SQL", "Power BI & DAX", "Python (Pandas, NumPy, Matplotlib & Seaborn)", "Microsoft Excel", "Exploratory Data Analysis", "Data Visualization"],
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
      "Handled inbound and outbound diagnostic support queries for the <strong>Dr. Lal PathLabs</strong> healthcare process, assisting patients with test bookings, home sample collection scheduling, and report status.",
      "Logged accurate patient interactions, call dispositions, and escalations inside the enterprise CRM system.",
      "Coordinated between lab dispatch teams and customers to ensure timely sample pickup and query resolution."
    ],
    achievements: [
      "Consistently achieved <strong>95%+ Quality Assurance (QA)</strong> and customer satisfaction scores across daily diagnostic interactions.",
      "Met daily call handling and Average Handling Time (AHT) targets while maintaining zero critical CRM data-entry errors.",
      "Appreciated by team leads for clear, empathetic communication with patients during peak operational hours."
    ],
    skills: ["Client Communication", "Healthcare BPO Operations", "CRM Documentation", "SLA & KPI Adherence", "Active Listening", "Problem Resolution"],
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
    skills: ["Power BI & DAX", "SQL Querying", "Python (Pandas, NumPy)", "Matplotlib & Seaborn", "Advanced Excel", "Data Cleaning & EDA"],
    environment: "Collaborative, project-driven technical analytics lab with daily hands-on coding tasks, mentor code reviews, peer dashboard presentations, and structured problem-solving sprints.",
    reasonHeading: "Reason for Leaving",
    reason: "Successfully completed the 6-month Data Analyst internship program and moved into corporate industry exposure to strengthen real-world operational and client-handling experience."
  }
};

function openHomeExpModal(roleKey) {
  const r = homeExperienceData[roleKey];
  if (!r) return;

  document.getElementById("hmCategory").textContent = r.category;
  document.getElementById("hmRoleTitle").textContent = r.title;
  document.getElementById("hmCompany").textContent = r.company;
  document.getElementById("hmDuration").textContent = r.duration;
  document.getElementById("hmLocation").textContent = r.location;
  document.getElementById("hmStipend").textContent = r.stipend;
  document.getElementById("hmEnvironment").textContent = r.environment;
  document.getElementById("hmReasonHeading").innerHTML = `<i class="fas fa-sign-out-alt"></i> ${r.reasonHeading}`;
  document.getElementById("hmReason").innerHTML = r.reason;

  document.getElementById("hmWorkDone").innerHTML = r.workDone.map(item => `<li>${item}</li>`).join("");
  document.getElementById("hmAchievements").innerHTML = r.achievements.map(item => `<li>${item}</li>`).join("");
  document.getElementById("hmSkills").innerHTML = r.skills.map(skill => `<span>${skill}</span>`).join("");

  document.getElementById("homeExpModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeHomeExpModal() {
  document.getElementById("homeExpModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function closeHomeExpModalOutside(e) {
  if (e.target.id === "homeExpModal") closeHomeExpModal();
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeHomeExpModal();
});
