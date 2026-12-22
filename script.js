document.documentElement.classList.add("js");

const menuButton = document.querySelector(".nav__toggle");
const navigation = document.querySelector("#primary-navigation");
const navigationLinks = navigation ? navigation.querySelectorAll("a") : [];

function closeNavigation() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigationLinks.forEach((link) => link.addEventListener("click", closeNavigation));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeNavigation();
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const neuralCanvas = document.querySelector(".neural-canvas");
const heroVisual = document.querySelector(".hero__visual");
const canvasContext = neuralCanvas ? neuralCanvas.getContext("2d", { alpha: true }) : null;

if (neuralCanvas && heroVisual && canvasContext) {
  let canvasWidth = 0;
  let canvasHeight = 0;
  let rotation = 0;
  let lastFrame = 0;
  let animationFrame = 0;
  let isVisible = false;

  function drawNeuralSphere() {
    const context = canvasContext;
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    const radius = Math.min(canvasWidth, canvasHeight) * 0.34;
    const cameraDistance = radius * 4;

    context.clearRect(0, 0, canvasWidth, canvasHeight);

    const glow = context.createRadialGradient(centerX, centerY, radius * 0.12, centerX, centerY, radius * 1.28);
    glow.addColorStop(0, "rgba(34, 211, 238, 0.15)");
    glow.addColorStop(0.55, "rgba(37, 99, 235, 0.09)");
    glow.addColorStop(1, "rgba(8, 15, 31, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, canvasWidth, canvasHeight);

    const latitudeCount = 10;
    const longitudeCount = 26;
    const rings = [];

    for (let latitudeIndex = 0; latitudeIndex < latitudeCount; latitudeIndex += 1) {
      const latitude = -Math.PI / 2 + Math.PI * (latitudeIndex + 1) / (latitudeCount + 1);
      const latitudeRadius = Math.cos(latitude);
      const ring = [];

      for (let longitudeIndex = 0; longitudeIndex < longitudeCount; longitudeIndex += 1) {
        const longitude = longitudeIndex * Math.PI * 2 / longitudeCount + rotation;
        const x = radius * latitudeRadius * Math.cos(longitude);
        const y = radius * Math.sin(latitude);
        const z = radius * latitudeRadius * Math.sin(longitude);
        const scale = cameraDistance / (cameraDistance - z);
        ring.push({
          x: centerX + x * scale,
          y: centerY + y * scale,
          z,
          scale
        });
      }

      rings.push(ring);
    }

    context.lineWidth = 0.8;
    for (let latitudeIndex = 0; latitudeIndex < rings.length; latitudeIndex += 1) {
      for (let longitudeIndex = 0; longitudeIndex < longitudeCount; longitudeIndex += 1) {
        const point = rings[latitudeIndex][longitudeIndex];
        const nextLongitude = rings[latitudeIndex][(longitudeIndex + 1) % longitudeCount];
        const nextLatitude = latitudeIndex + 1 < rings.length ? rings[latitudeIndex + 1][longitudeIndex] : null;

        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(nextLongitude.x, nextLongitude.y);
        if (nextLatitude) {
          context.moveTo(point.x, point.y);
          context.lineTo(nextLatitude.x, nextLatitude.y);
        }
        context.strokeStyle = `rgba(77, 190, 235, ${0.035 + Math.max(0, point.z / radius) * 0.19})`;
        context.stroke();
      }
    }

    const points = rings.flat().sort((first, second) => first.z - second.z);
    points.forEach((point) => {
      const depth = (point.z / radius + 1) / 2;
      context.beginPath();
      context.arc(point.x, point.y, 0.8 + depth * 1.15, 0, Math.PI * 2);
      context.fillStyle = depth > 0.54
        ? `rgba(34, 211, 238, ${0.36 + depth * 0.58})`
        : `rgba(37, 99, 235, ${0.18 + depth * 0.3})`;
      context.fill();
    });

    context.beginPath();
    context.arc(centerX, centerY, 2.4, 0, Math.PI * 2);
    context.fillStyle = "rgba(207, 250, 254, 0.9)";
    context.shadowColor = "rgba(34, 211, 238, 0.85)";
    context.shadowBlur = 16;
    context.fill();
    context.shadowBlur = 0;
  }

  function resizeNeuralCanvas() {
    const bounds = neuralCanvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvasWidth = bounds.width;
    canvasHeight = bounds.height;
    neuralCanvas.width = Math.round(canvasWidth * pixelRatio);
    neuralCanvas.height = Math.round(canvasHeight * pixelRatio);
    canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawNeuralSphere();
  }

  function animateNeuralSphere(timestamp) {
    animationFrame = 0;
    if (!isVisible || document.hidden) return;

    if (timestamp - lastFrame >= 33) {
      const elapsed = lastFrame ? Math.min(timestamp - lastFrame, 50) : 33;
      lastFrame = timestamp;
      if (!prefersReducedMotion.matches) rotation += elapsed * 0.00012;
      drawNeuralSphere();
    }

    if (!prefersReducedMotion.matches) {
      animationFrame = window.requestAnimationFrame(animateNeuralSphere);
    }
  }

  function startNeuralSphere() {
    if (isVisible && !document.hidden && !animationFrame && !prefersReducedMotion.matches) {
      animationFrame = window.requestAnimationFrame(animateNeuralSphere);
    }
  }

  resizeNeuralCanvas();
  heroVisual.classList.add("has-neural-canvas");

  if ("ResizeObserver" in window) {
    new ResizeObserver(resizeNeuralCanvas).observe(neuralCanvas);
  } else {
    window.addEventListener("resize", resizeNeuralCanvas);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) startNeuralSphere();
      else if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }).observe(neuralCanvas);
  } else {
    isVisible = true;
    startNeuralSphere();
  }

  document.addEventListener("visibilitychange", startNeuralSphere);

  function updateMotionPreference() {
    if (prefersReducedMotion.matches) {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      drawNeuralSphere();
    } else {
      startNeuralSphere();
    }
  }

  if ("addEventListener" in prefersReducedMotion) {
    prefersReducedMotion.addEventListener("change", updateMotionPreference);
  } else {
    prefersReducedMotion.addListener(updateMotionPreference);
  }
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion.matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.classList.add("is-tilting");
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
      card.style.setProperty("--tilt-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((x - 0.5) * 5).toFixed(2)}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window && navigationLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-30% 0px -65% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}
