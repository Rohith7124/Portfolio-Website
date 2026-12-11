// Theme toggle (remembered when storage is available)
const root = document.documentElement;
const btn = document.getElementById("theme");
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
function applyTheme(t) { root.dataset.theme = t; btn.textContent = t === "dark" ? "☀" : "☾"; }
applyTheme(get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
btn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next); set("theme", next);
});

// Contact form: saves each message to a Google Form (responses appear in Google Forms / Google Sheets)
// Form ID and field IDs are set for the "Contact Form" (Name, Email, Message).
const GFORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxxpSW2dB-K4t26cXR1RHBxUTwNKQVMO5-YI0xNLc3TMdJ2A/formResponse";
const ENTRY = { name: "entry.195981372", email: "entry.542065606", message: "entry.247282110" };
const OWNER_EMAIL = "jittarohithreddy18@gmail.com"; // used only until the Google Form is configured

const status = document.getElementById("status");
const form = document.getElementById("form");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const msg = document.getElementById("c-msg").value.trim();
  if (!name || !msg) { status.textContent = "Please enter your name and a message."; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = "Please enter a valid email address."; return; }

  // Fallback while the Google Form is not set up yet
  if (GFORM_URL.includes("FORM_ID") || Object.values(ENTRY).some(v => v.startsWith("entry.000000000"))) {
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(msg + "\n\nFrom: " + name + " (" + email + ")");
    location.href = "mailto:" + OWNER_EMAIL + "?subject=" + subject + "&body=" + body;
    status.textContent = "Opening your email app. Press send there to deliver the message.";
    return;
  }

  const data = new URLSearchParams();
  data.append(ENTRY.name, name);
  data.append(ENTRY.email, email);
  data.append(ENTRY.message, msg);
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    // Google Forms does not allow reading the reply from another site, so the request is sent in no-cors mode
    await fetch(GFORM_URL, { method: "POST", mode: "no-cors", body: data });
    status.textContent = "Thank you, " + name + "! Your message has been sent.";
    form.reset();
  } catch {
    status.textContent = "Could not send your message. Please check your connection and try again.";
  }
  button.disabled = false;
});

// Highlight the current section in the menu
const links = document.querySelectorAll(".menu a");
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.hash === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section, #about").forEach(s => io.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();
