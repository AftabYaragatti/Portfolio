document.addEventListener("DOMContentLoaded", function () {
  // Open Certificate Modal
  const openButtons = document.querySelectorAll(".openModal");
  openButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const modalId = this.getAttribute("data-modal");
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  // Close Button (X)
  const closeButtons = document.querySelectorAll(".modal .close");
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const modal = this.closest(".modal");
      if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  });

  // Close when clicking outside modal box
  window.addEventListener("click", function (e) {
    if (e.target.classList.contains("modal")) {
      e.target.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.active").forEach((m) => {
        m.classList.remove("active");
      });
      document.body.style.overflow = "auto";
    }
  });

  // ScrollReveal Timeline Animation
  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      distance: "50px",
      duration: 800,
      reset: false
    });

    sr.reveal(".experience .container.left", { origin: "left", interval: 150 });
    sr.reveal(".experience .container.right", { origin: "right", interval: 150 });
  }
});
