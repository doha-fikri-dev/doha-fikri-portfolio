// Set to e.g. "assets/Doha-Fikri-CV.pdf" after adding the file. The button stays hidden until then.
const CV_PATH = "";
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const cv = $("#cv");
if (CV_PATH) Object.assign(cv, { href: CV_PATH, download: "" });
else cv.hidden = true;

const menu = $("#menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a[href]")) setMenu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Active navigation indicator and back-to-top
const sections = [...$$("main section")];
const onScroll = () => {
  const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
  const current = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top < innerHeight * .4).pop() || sections[0];
  $$("#nav a:not(#cv)").forEach(a => a.classList.toggle("active", a.hash === "#" + current.id));
  $("#top").classList.toggle("show", scrollY > 600);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("hidden"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -60px" });
  $$(".reveal").forEach(el => { el.classList.add("hidden"); io.observe(el); });
}

$("#year").textContent = new Date().getFullYear();
