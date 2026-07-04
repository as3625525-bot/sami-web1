const root = document.body;
const clock = document.getElementById("clock");
const themeToggle = document.getElementById("themeToggle");

const facts = {
  skills:
    "Sami is a fast learner building skills in AI, Python, HTML, CSS, Java, GitHub, Codex, Claude, Perplexity, ChatGPT, Git, VS Code, and GitHub CLI.",
  projects:
    "Sami has worked on 3 to 4+ beginner projects with friends, including AI learning experiments, web component practice, trading notes, and collaboration builds.",
  education:
    "Sami studied science. His SSC GPA is 4.61 out of 5.00, and his HSC GPA is 3.00 out of 5.00.",
  contact:
    "You can contact Sami by email at sayeed3625525@gmail.com or visit GitHub at github.com/savior00099.",
  collaboration:
    "Sami is open to all forms of collaboration, regardless of location and language.",
};

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
}

updateClock();
setInterval(updateClock, 1000);

themeToggle.addEventListener("click", () => {
  root.classList.toggle("light");
  localStorage.setItem("sami-theme", root.classList.contains("light") ? "light" : "dark");
});

root.classList.remove("light");
localStorage.setItem("sami-theme", "dark");

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    }
  },
  { threshold: 0.16 }
);

document.querySelectorAll("section:not(.hero).view > *, .project-list article, .timeline article").forEach((item) => {
  item.classList.add("reveal");
  revealObserver.observe(item);
});

const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { threshold: [0.35, 0.55, 0.75] }
);

sections.forEach((section) => navObserver.observe(section));

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatLog = document.getElementById("chatLog");

function answerQuestion(text) {
  const query = text.toLowerCase();
  if (query.includes("skill") || query.includes("tool") || query.includes("tech")) return facts.skills;
  if (query.includes("project") || query.includes("build")) return facts.projects;
  if (query.includes("education") || query.includes("ssc") || query.includes("hsc") || query.includes("gpa")) return facts.education;
  if (query.includes("email") || query.includes("contact") || query.includes("github")) return facts.contact;
  if (query.includes("collab") || query.includes("work") || query.includes("available")) return facts.collaboration;
  if (query.includes("location") || query.includes("dhaka") || query.includes("bangladesh")) {
    return "Sami is based in Dhaka, Bangladesh, and is open to global collaboration.";
  }
  return "Sami is a vibe coder, stock trader, and future AI engineer who is learning by building real projects every day.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  chatLog.insertAdjacentHTML("beforeend", `<p><strong>You:</strong> ${escapeHtml(text)}</p>`);
  chatLog.insertAdjacentHTML("beforeend", `<p><strong>SamiBot:</strong> ${answerQuestion(text)}</p>`);
  chatInput.value = "";
  chatLog.scrollTop = chatLog.scrollHeight;
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }[char];
  });
}
