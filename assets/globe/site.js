const posts = Array.from(document.querySelectorAll("#articles li"));
const filters = document.querySelectorAll("[data-filter]");
const all = document.querySelector(".all-posts");
let topic = "all";
let expanded = false;
function updateArticles() {
  let matches = 0;
  posts.forEach((item) => {
    const matchesTopic = topic === "all" || topic === item.dataset.topic;
    if (matchesTopic) matches++;
    item.hidden = !matchesTopic || (!expanded && matches > 5);
  });
  filters.forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.filter === topic));
  all.hidden = topic !== "all" || matches <= 5;
  all.setAttribute("aria-expanded", expanded);
  all.textContent = expanded ? "Show fewer articles" : "Show all articles";
}
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    topic = btn.dataset.filter;
    expanded = topic !== "all";
    updateArticles();
  })
);
all.addEventListener("click", () => {
  expanded = !expanded;
  updateArticles();
  if (!expanded) document.querySelector("#writing").scrollIntoView();
});
updateArticles();
const domains = document.querySelector("dialog");
document.querySelector(".domains").addEventListener("click", () => domains.showModal());
domains.addEventListener("click", (event) => {
  if (event.target !== domains) return;
  const r = domains.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) domains.close();
});

// Archived screens tell the story without depending on the original project domains.
const screens = new URL("screens/", document.currentScript.src);
const collections = {
  sfcontext: {
    title: "SF Context · AI pricing",
    slides: [
      [
        "pricing",
        "Finding 1,000 matching companies cost an estimated $0.40 with SF Context and about $60 with conventional web search. I counted reported model and search fees, excluding indexing, hosting and review.",
      ],
    ],
  },
  exposure: {
    title: "Exposure",
    slides: [
      ["home", "In the December 2026 version of Exposure, you could describe a theme in your own words and choose which asset classes to include."],
      ["themes", "You could start with a suggested theme, like demand for electricity from AI data centers, and edit it to reflect your own view."],
      [
        "book",
        "What if AI data centers drove up electricity bills? This saved example shows a long/short model portfolio, the weight of each position and what could undermine the idea.",
      ],
      ["long", "The same theme in long-only mode. Exposure selected a new mix of holdings and recalculated the weights."],
    ],
  },
  disclosed: {
    title: "Disclosed",
    slides: [
      [
        "register",
        "My original study covered about 47,000 companies. By December 2026, I’d collected over 500,000 disclosures from roughly 60,000 companies. Some companies listed the same vendor more than once.",
      ],
      ["trends", "Vendor trends based on additions to and removals from public subprocessor lists."],
      [
        "notion",
        "Notion lists Vercel, which lists Stripe. These disclosures show vendor relationships. They don’t establish that Notion data reaches Stripe.",
      ],
    ],
  },
  openings: {
    title: "Openings",
    slides: [
      [
        "search",
        "Openings matched job descriptions to the work you wanted to do. I collected over 2 million listings across nearly 55,000 job boards in September 2026.",
      ],
      ["matches", "Demo search for engineers working on recommendation systems. The results are from an archived set of postings."],
      ["spotify", "A match from Spotify, with the passage from the job description that explains why it surfaced."],
    ],
  },
};
const gallery = document.querySelector("#gallery");
const shot = document.querySelector("#gallery-shot");
let demo, pageIndex;
function showScreen(idx) {
  const { title, slides } = collections[demo];
  gallery.classList.toggle("single-shot", slides.length === 1);
  pageIndex = (idx + slides.length) % slides.length;
  const [file, description] = slides[pageIndex];
  shot.alt = title + " – " + description;
  shot.src = new URL(demo + "-" + file + ".png", screens).href;
  gallery.querySelector(".archive-image").href = shot.src;
  gallery.querySelector(".full-size").href = shot.src;
  for (const links of gallery.querySelectorAll(".archive-links")) {
    links.hidden = links.dataset.for !== demo || (demo === "openings" && pageIndex !== 0);
  }
  gallery.querySelector("#gallery-title").textContent = title;
  gallery.querySelector("#gallery-description").textContent = description;
  gallery.querySelector("#gallery-position").textContent = pageIndex + 1 + " of " + slides.length;
}
for (const btn of document.querySelectorAll("[data-demo]")) {
  btn.addEventListener("click", () => {
    demo = btn.dataset.demo;
    showScreen(Number(btn.dataset.start || 0));
    if (!gallery.open) gallery.showModal();
    else gallery.querySelector("#next-shot").focus({ preventScroll: true });
  });
}
document.querySelector("#prev-shot").addEventListener("click", () => showScreen(pageIndex - 1));
document.querySelector("#next-shot").addEventListener("click", () => showScreen(pageIndex + 1));
gallery.addEventListener("keydown", (e) => {
  if (collections[demo].slides.length === 1) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    showScreen(pageIndex + (e.key === "ArrowRight" ? 1 : -1));
  }
});
gallery.addEventListener("click", (e) => {
  if (e.target !== gallery) return;
  const r = gallery.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) gallery.close();
});

const filmLink = document.querySelector(".film-link");
const filmDialog = document.querySelector("#exposure-film");
const film = filmDialog.querySelector("video");
filmLink.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !filmDialog.showModal) return;
  event.preventDefault();
  if (!film.hasAttribute("src")) film.src = filmLink.href;
  filmDialog.showModal();
  film.play().catch(() => {
    /* Keep native controls available if playback requires a second tap. */
  });
});
filmDialog.addEventListener("close", () => {
  film.pause();
  film.currentTime = 0;
});
filmDialog.addEventListener("click", (event) => {
  if (event.target !== filmDialog) return;
  const r = filmDialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) filmDialog.close();
});
