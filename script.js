const year = document.querySelector("#year");
const cursorDot = document.querySelector("#cursor-dot");
const cursorRing = document.querySelector("#cursor-ring");

if (year) {
  year.textContent = new Date().getFullYear();
}

document.querySelectorAll("h1, h2").forEach((heading) => {
  applyLetterHover(heading);
});

function applyLetterHover(element) {
  const words = element.textContent.trim().split(/\s+/);
  element.textContent = "";
  element.classList.add("letter-hover");

  words.forEach((word, wordIndex) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "word";
    wordSpan.setAttribute("aria-hidden", "true");

    [...word].forEach((character) => {
      const letterSpan = document.createElement("span");
      letterSpan.className = "letter";
      letterSpan.textContent = character;
      wordSpan.appendChild(letterSpan);
    });

    element.appendChild(wordSpan);
    if (wordIndex < words.length - 1) {
      element.append(" ");
    }
  });

  element.setAttribute("aria-label", words.join(" "));
}

const revealTargets = document.querySelectorAll(".section, .stats-band, .contact-section");
const counters = document.querySelectorAll("[data-count]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealTargets.forEach((target) => {
  target.classList.add("reveal");
  revealObserver.observe(target);
});

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      countObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => countObserver.observe(counter));

function animateCounter(counter) {
  const target = Number(counter.dataset.count || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 950;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.round(target * eased)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

window.addEventListener("pointermove", (event) => {
  document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
  document.body.classList.add("cursor-live");

  if (cursorDot && cursorRing) {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorRing.animate(
      { left: `${event.clientX}px`, top: `${event.clientY}px` },
      { duration: 420, fill: "forwards", easing: "cubic-bezier(.16,1,.32,1)" }
    );
  }
});

document.addEventListener("pointerover", (event) => {
  if (event.target.closest("a, button, .letter, article, .product-visual")) {
    document.body.classList.add("cursor-hover");
  }
});

document.addEventListener("pointerout", (event) => {
  if (event.target.closest("a, button, .letter, article, .product-visual")) {
    document.body.classList.remove("cursor-hover");
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
