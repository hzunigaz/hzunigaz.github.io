document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const emailBtn = document.getElementById("email-btn");
  const emailStatus = document.getElementById("email-status");
  const brandTop = document.getElementById("brand-top");

  const getScrollOffset = () => {
    const navHeight = navbar ? navbar.getBoundingClientRect().height : 72;
    return Math.round(navHeight + 24);
  };

  const scrollToTarget = (target, updateHash = true) => {
    if (!target) return;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - getScrollOffset()
    );
    window.scrollTo({ top, behavior: "smooth" });
    if (updateHash && target.id) {
      history.replaceState(null, "", `#${target.id}`);
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      if (hash === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        history.replaceState(null, "", "#top");
        return;
      }

      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      scrollToTarget(target, true);
    });
  });

  if (brandTop) {
    brandTop.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (window.location.hash && window.location.hash !== "#top") {
    const initialTarget = document.querySelector(window.location.hash);
    if (initialTarget) {
      requestAnimationFrame(() => scrollToTarget(initialTarget, false));
    }
  }

  document.querySelectorAll("img.zoomable, .contact-sheet img").forEach((img) => {
    img.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || "Expanded view";
      lightbox.classList.add("active");
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", () => {
      lightbox.classList.remove("active");
      if (lightboxImg) lightboxImg.src = "";
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("active")) {
      lightbox.classList.remove("active");
      if (lightboxImg) lightboxImg.src = "";
    }
  });

  if (emailBtn) {
    emailBtn.addEventListener("click", async () => {
      const email = emailBtn.dataset.email || "rev2load@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (emailStatus) {
          emailStatus.textContent = `Copied: ${email}`;
        }
      } catch {
        if (emailStatus) {
          emailStatus.textContent = `Email: ${email}`;
        }
      }
    });
  }
});