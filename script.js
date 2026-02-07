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

  html.setAttribute("dir", shouldRtl ? "rtl" : "ltr");
  html.classList.toggle("rtl", shouldRtl);

  // Ensure the timeline carousel starts from the right in RTL
  const track = document.querySelector(".timeline-track");
  if (track && shouldRtl) {
    track.scrollLeft = track.scrollWidth;
  }
};

// Apply once on load
window.addEventListener("DOMContentLoaded", applyDirection);

// Watch for language changes (e.g., browser translation)
const observer = new MutationObserver(applyDirection);
observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
