$(document).ready(function () {
  $("#germanFlag, #de").click(function () {
    window.location.href = "index_de.html";
  });

  $("#britishFlag, #en").click(function () {
    window.location.href = "index.html";
  });

  $("#germanFlagResume, #ResumeDe").click(function () {
    window.location.href = "resume_de.html";
  });

  $("#britishFlagResume, #ResumeEn").click(function () {
    window.location.href = "resume.html";
  });

  $("#germanFlagWork, #workDe").click(function () {
    window.location.href = "work_de.html";
  });

  $("#britishFlagWork, #workEn").click(function () {
    window.location.href = "work.html";
  });

  $("#germanFlagEducation, #educationDe").click(function () {
    window.location.href = "education_de.html";
  });

  $("#britishFlagEducation, #educationEn").click(function () {
    window.location.href = "education.html";
  });

  $("#germanFlagProjects, #projectsDe").click(function () {
    window.location.href = "projects_de.html";
  });

  $("#britishFlagProjects, #projectsEn").click(function () {
    window.location.href = "projects.html";
  });

  $("#germanFlagContact, #contactDe").click(function () {
    window.location.href = "contact_de.html";
  });

  $("#britishFlagContact, #contactEn").click(function () {
    window.location.href = "contact.html";
  });

  $("#germanFlagReading, #readingDe").click(function () {
    window.location.href = "reading_de.html";
  });

  $("#britishFlagReading, #readingEn").click(function () {
    window.location.href = "reading.html";
  });
});

/* Scroll cue. Opt-in per page: only runs where a .scroll-cue element exists,
   and only shows it when there is genuinely something below the fold. */
document.addEventListener("DOMContentLoaded", function () {
  var cue = document.querySelector(".scroll-cue");
  if (!cue) return;

  var dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    cue.classList.add("is-hidden");
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", refresh);
  }

  function refresh() {
    if (dismissed) return;
    // Already scrolled - the visitor needs no hint. Covers the scroll
    // position Chrome restores on reload, which lands after DOMContentLoaded.
    if (window.pageYOffset > 20) {
      dismiss();
      return;
    }
    var overflow =
      document.documentElement.scrollHeight - window.innerHeight > 80;
    cue.classList.toggle("is-visible", overflow);
  }

  function onScroll() {
    refresh();
  }

  cue.addEventListener("click", function () {
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.85),
      left: 0,
      behavior: "smooth",
    });
    dismiss();
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", refresh);
  // Re-check after load: images and web fonts change the page height, and
  // any restored scroll position has settled by then.
  window.addEventListener("load", refresh);

  refresh();
});

function openModal(imgSrc) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  modal.style.display = "block";
  modalImg.src = imgSrc;
}

function closeModal() {
  document.getElementById("imageModal").style.display = "none";
}
