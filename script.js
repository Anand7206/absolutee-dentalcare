// ==========================================
// ABSOLUTE DENTAL CARE & AESTHETIC STUDIO
// CLIENT-SIDE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  setupBookingForms();
  setupAutoWelcomePopup();
  setupDateLimits();
});

// 1. Auto 2-Second Welcome Popup Logic
function setupAutoWelcomePopup() {
  if (!sessionStorage.getItem("welcomePopupDismissed")) {
    setTimeout(() => {
      openModal("auto-welcome-modal");
    }, 2000);
  }
}

window.closeWelcomeModal = function() {
  sessionStorage.setItem("welcomePopupDismissed", "true");
  closeModal("auto-welcome-modal");
};

// 2. Modal Helper Functions
window.openModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("active");
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
};

// Close modal on background click
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("active");
    if (e.target.id === "auto-welcome-modal") {
      sessionStorage.setItem("welcomePopupDismissed", "true");
    }
  }
});

// Close modal on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const activeModals = document.querySelectorAll(".modal-overlay.active");
    activeModals.forEach(m => {
      m.classList.remove("active");
      if (m.id === "auto-welcome-modal") {
        sessionStorage.setItem("welcomePopupDismissed", "true");
      }
    });
  }
});

// 3. Testimonial Video Reels Carousel Slider
let currentReelIndex = 0;

window.slideReels = function(direction) {
  const track = document.getElementById("reels-slider-track");
  if (!track) return;
  
  const slides = track.querySelectorAll(".reel-slide");
  if (!slides.length) return;

  currentReelIndex += direction;
  if (currentReelIndex < 0) currentReelIndex = slides.length - 1;
  if (currentReelIndex >= slides.length) currentReelIndex = 0;

  const targetSlide = slides[currentReelIndex];
  track.scrollTo({
    left: targetSlide.offsetLeft - (track.offsetWidth - targetSlide.offsetWidth) / 2,
    behavior: "smooth"
  });

  updateSliderDots(currentReelIndex);
};

window.goToReelSlide = function(index) {
  const track = document.getElementById("reels-slider-track");
  if (!track) return;
  
  const slides = track.querySelectorAll(".reel-slide");
  if (!slides.length || index < 0 || index >= slides.length) return;

  currentReelIndex = index;
  const targetSlide = slides[currentReelIndex];
  track.scrollTo({
    left: targetSlide.offsetLeft - (track.offsetWidth - targetSlide.offsetWidth) / 2,
    behavior: "smooth"
  });

  updateSliderDots(currentReelIndex);
};

function updateSliderDots(activeIndex) {
  const dots = document.querySelectorAll(".slider-dot");
  dots.forEach((dot, idx) => {
    if (idx === activeIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

// 4. Google Reviews Card Slider Track
window.slideGoogleReviews = function(direction) {
  const track = document.getElementById("google-reviews-track");
  if (!track) return;

  const scrollAmount = 290 * direction;
  track.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
};

// 5. Select Category & Smooth Scroll to Booking Form
window.selectServiceCategory = function(catName) {
  const select = document.getElementById("booking-category");
  if (select) {
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value.toLowerCase().includes(catName.toLowerCase()) || catName.toLowerCase().includes(select.options[i].value.toLowerCase())) {
        select.selectedIndex = i;
        break;
      }
    }
  }
};

// 6. Setup Appointment Booking Form Handlers
function setupBookingForms() {
  const forms = [
    document.getElementById("appointment-form"),
    document.getElementById("auto-welcome-form")
  ];

  forms.forEach(form => {
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('input[type="text"]');
      const phoneInput = form.querySelector('input[type="tel"]');
      const serviceSelect = form.querySelector('select');

      const name = nameInput ? nameInput.value : "Patient";
      const phone = phoneInput ? phoneInput.value : "";
      const service = serviceSelect ? serviceSelect.value : "Dental Consultation";

      const refId = "ADC-" + Math.floor(100000 + Math.random() * 900000);

      const modalRef = document.getElementById("modal-ref-id");
      const modalName = document.getElementById("modal-patient-name");
      const modalDetails = document.getElementById("modal-slot-details");

      if (modalRef) modalRef.innerText = refId;
      if (modalName) modalName.innerText = name;
      if (modalDetails) modalDetails.innerText = `${service} (${phone})`;

      if (form.id === "auto-welcome-form") {
        closeWelcomeModal();
      }

      openModal("success-modal");
      form.reset();
    });
  });
}

// 7. Datepicker Min Date Constraint
function setupDateLimits() {
  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
}
