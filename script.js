// Detect language and apply RTL layout when needed
// This keeps the layout the same but flips text flow and alignment
const rtlLanguages = [
  "ar", "he", "fa", "ur", "ps", "dv", "ku", "yi"
];

const isRtlLanguage = (lang) => {
  if (!lang) return false;
  const code = lang.toLowerCase().split("-")[0];
  return rtlLanguages.includes(code);
};

const applyDirection = () => {
  const html = document.documentElement;
  const htmlLang = html.getAttribute("lang");
  const browserLang = navigator.language || "en";
  const shouldRtl = isRtlLanguage(htmlLang) || isRtlLanguage(browserLang);
  const isSmallScreen = window.matchMedia("(max-width: 770px)").matches;

  html.setAttribute("dir", shouldRtl ? "rtl" : "ltr");
  html.classList.toggle("rtl", shouldRtl);

  // Ensure the timeline carousel starts from the right in RTL
  const track = document.querySelector(".timeline-track");
  if (track) {
    // Cache original order once
    if (!track.dataset.originalOrder) {
      const original = Array.from(track.children).map((el) => el.outerHTML);
      track.dataset.originalOrder = JSON.stringify(original);
    }

    if (shouldRtl && !isSmallScreen) {
      // Reverse order so the timeline starts from the end in RTL on large screens
      const original = JSON.parse(track.dataset.originalOrder);
      track.innerHTML = original.reverse().join("");
      track.scrollLeft = track.scrollWidth;
    } else {
      // Restore original order in LTR
      const original = JSON.parse(track.dataset.originalOrder);
      track.innerHTML = original.join("");
      track.scrollLeft = 0;
    }
  }
};

// Apply once on load
window.addEventListener("DOMContentLoaded", applyDirection);

// Re-apply on resize to keep small-screen order correct
window.addEventListener("resize", applyDirection);

// Watch for language changes (e.g., browser translation)
const observer = new MutationObserver(applyDirection);
observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
