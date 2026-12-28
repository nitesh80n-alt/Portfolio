function toggleMenu() {
  document.getElementById("drawer").classList.toggle("open");
}

// CV file (Nitesh_Kumar_CV.pdf) isi folder me rakho
function downloadCV() {
  var link = document.createElement("a");
  link.href = "Nitesh_Kumar_CV.pdf";
  link.download = "Nitesh_Kumar_CV.pdf";
  link.click();
}

function showTime() {
  var now = new Date();
  document.getElementById("clock").innerHTML = "🕒 " + now.toDateString() + " • " + now.toLocaleTimeString();
}
showTime();
setInterval(showTime, 1000);
document.getElementById("year").innerHTML = new Date().getFullYear();

function startCounter(id, target) {
  var number = 0;
  var timer = setInterval(function () {
    number = number + 1;
    document.getElementById(id).innerHTML = number;
    if (number == target) clearInterval(timer);
  }, 50);
}
startCounter("count1", 40);
startCounter("count2", 25);
startCounter("count3", 4);

function readMore() {
  document.getElementById("more").classList.toggle("hidden");
}

function showTab(name) {
  var tabs = ["edu", "exp", "srv"];
  for (var i = 0; i < tabs.length; i++) {
    document.getElementById(tabs[i]).classList.remove("active");
    document.getElementById(tabs[i] + "Btn").classList.remove("active");
  }
  document.getElementById(name).classList.add("active");
  document.getElementById(name + "Btn").classList.add("active");
}

function toggleFaq(button) {
  button.parentElement.classList.toggle("open");
}

// ===== Testimonials =====
var reviews = [
  "The attention to detail and communication was excellent.",
  "Our new website is fast, clean and easy to use.",
  "Delivered on time and understood what we needed."
];
var names = ["Daniel Smith", "Priya Sharma", "Rahul Verma"];
var roles = ["Startup Founder", "Shop Owner", "Marketing Manager"];
var current = 0;

function showSlide() {
  document.getElementById("quote").innerHTML = reviews[current];
  document.getElementById("author").innerHTML = names[current];
  document.getElementById("role").innerHTML = roles[current];
}
function nextSlide() {
  current = (current + 1) % reviews.length;
  showSlide();
}
function prevSlide() {
  current = (current - 1 + reviews.length) % reviews.length;
  showSlide();
}
showSlide();

// ===== Form validation =====
function validateForm(event) {
  event.preventDefault(); // page reload hone se rokta hai
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var valid = true;

  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("messageError").innerHTML = "";
  document.getElementById("success").innerHTML = "";

  if (name == "") {
    document.getElementById("nameError").innerHTML = "Please enter your name.";
    valid = false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email.";
    valid = false;
  }
  if (message == "") {
    document.getElementById("messageError").innerHTML = "Please enter your message.";
    valid = false;
  }
  if (valid) {
    document.getElementById("success").innerHTML = "Form is valid! (Demo only)";
    document.getElementById("form").reset();
  }
}

// ===== Modal =====
function openModal() {
  document.getElementById("modal").classList.add("open");
}
function closeModal() {
  document.getElementById("modal").classList.remove("open");
}
function overlayClick(event) {
  if (event.target.id == "modal") closeModal();
}

// Scroll par navbar ka active link
window.onscroll = function () {
  var links = document.querySelectorAll(".nav a");
  for (var i = 0; i < links.length; i++) {
    var box = document.querySelector(links[i].getAttribute("href")).getBoundingClientRect();
    if (box.top <= 150 && box.bottom > 150) {
      for (var j = 0; j < links.length; j++) links[j].classList.remove("active");
      links[i].classList.add("active");
    }
  }
};

// ===== Yahan apne projects likho =====
// image: apni photo ka naam (photo index.html wale folder me rakho)
// link: "#" ki jagah apne project ka link likho
const myProjects = [
  { image: "project1.png", link: "https://cafe-brown-omega.vercel.app", icon: "☕" },  // pehla project (HTML wala)
  { image: "project2.png", link: "#", icon: "💻", type: "Cafe-Project", title: "My Portfolio Website", text: "HTML, CSS aur JavaScript se bana mera portfolio (abhi ka project)." },
  { image: "project3.jpg", link: "#", icon: "🏠", type: "Real Estate", title: "Real Estate Website", text: "Ghar, villa aur plot dikhane wali website." }
];

const first = document.querySelector("#projects .project");
const slider = document.createElement("div");
const track = document.createElement("div");
slider.className = "slider";
track.className = "track";
first.before(slider);
slider.append(track);
track.append(first);

const modalTitle = document.querySelector("#modal h3");
const modalText = document.querySelector("#modal .box p");
const projectLink = document.getElementById("projectLink");
const firstTitle = modalTitle.textContent;
const firstText = modalText.textContent;
first.querySelector("#openModal").addEventListener("click", () => {
  modalTitle.textContent = firstTitle;
  modalText.textContent = firstText;
  projectLink.href = myProjects[0].link;
});

// Image set karna; photo na mile to icon dikhega
function setImage(card, p) {
  const img = document.createElement("img");
  img.alt = card.querySelector("h3").textContent;
  img.onerror = () => img.replaceWith(p.icon);
  img.src = p.image;
  card.querySelector(".thumb").replaceChildren(img);
}
setImage(first, myProjects[0]);

myProjects.slice(1).forEach(p => {
  const card = document.createElement("div");
  card.className = "project";
  card.innerHTML = `<div class="thumb"></div><div><small>${p.type}</small><h3>${p.title}</h3><p>${p.text}</p><button class="btn dark">View Project</button></div>`;
  card.querySelector("button").addEventListener("click", () => {
    modalTitle.textContent = p.title;
    modalText.textContent = p.text;
    projectLink.href = p.link;
    openModal();
  });
  setImage(card, p);
  track.append(card);
});

// Auto right-left slide
let projectIndex = 0;
function goTo(n) {
  projectIndex = (n + myProjects.length) % myProjects.length;
  track.style.transform = `translateX(-${projectIndex * 100}%)`;
}

const controls = document.createElement("div");
controls.className = "slide-btns";
controls.innerHTML = '<button class="btn" aria-label="Previous project">←</button><button class="btn" aria-label="Next project">→</button>';
slider.after(controls);
controls.children[0].onclick = () => goTo(projectIndex - 1);
controls.children[1].onclick = () => goTo(projectIndex + 1);

let paused = false;
slider.onmouseenter = () => paused = true;
slider.onmouseleave = () => paused = false;
setInterval(() => {
  if (!paused) goTo(projectIndex + 1);
}, 3000);

// ===== Hero background: ghoomta hua 3D globe =====
const hero = document.getElementById("home");
const canvas = document.createElement("canvas");
canvas.id = "bgCanvas";
hero.append(canvas); // sirf hero section me
const ctx = canvas.getContext("2d");
const symbols = ["<", ">", "/", "{", "}", "+", "0", "1", "▪", "┬"];

// Gole (sphere) par 700 points
const points = [];
for (let i = 0; i < 700; i++) {
  const y = 1 - (i / 699) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  points.push({ x: Math.cos(a) * r, y: y, z: Math.sin(a) * r, s: symbols[i % symbols.length] });
}

let angle = 0;
// do globe: x, y = jagah; dx, dy = speed
const balls = [
  { x: 250, y: 250, dx: 1.5, dy: 1.2, color: "#22d3ee" },
  { x: 900, y: 350, dx: -1.3, dy: -1.4, color: "#a855f7" }
];

function drawGlobe() {
  if (canvas.width !== hero.clientWidth || canvas.height !== hero.clientHeight) {
    canvas.width = hero.clientWidth;
    canvas.height = hero.clientHeight;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "14px monospace";
  const size = Math.min(canvas.width, canvas.height) * 0.23;

  balls.forEach(b => {
    // aage badhao; kinare se takraye to disha ulti karo
    b.x += b.dx;
    b.y += b.dy;
    if (b.x - size < 0) b.dx = Math.abs(b.dx);
    if (b.x + size > canvas.width) b.dx = -Math.abs(b.dx);
    if (b.y - size < 0) b.dy = Math.abs(b.dy);
    if (b.y + size > canvas.height) b.dy = -Math.abs(b.dy);

    ctx.fillStyle = b.color;
    points.forEach(p => {
      const x = p.x * Math.cos(angle) - p.z * Math.sin(angle);
      const z = p.x * Math.sin(angle) + p.z * Math.cos(angle);
      ctx.globalAlpha = 0.08 + (z + 1) * 0.2; // aage wale points zyada chamkile
      ctx.fillText(p.s, b.x + x * size, b.y + p.y * size);
    });
  });
  angle += 0.003;
  requestAnimationFrame(drawGlobe);
}
drawGlobe();

// ===== Scroll par text animation =====
const items = document.querySelectorAll(".hero h1, .hero p, .hero .pill, .hero .btn, section h2, section .label, #about p, #about .btn, .about-photo, .stats > div, .skills > div, .tabs, .faq");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    // screen par aaye to dikhao, neeche chala jaye to dobara chhupao
    if (entry.isIntersecting) entry.target.classList.add("show");
    else if (entry.boundingClientRect.top > window.innerHeight) entry.target.classList.remove("show");
  });
});

items.forEach((item, i) => {
  item.classList.add("reveal");
  item.style.transitionDelay = (i % 4) * 0.12 + "s"; // ek ke baad ek aaye
  observer.observe(item);
});

// ===== Hero heading: shabd upar-neeche scroll hokar badalta hai =====
const word = document.querySelector(".hero h1 em");
const words = ["experiences", "websites", "interfaces", "products"];
let wordIndex = 0;

setInterval(function () {
  word.classList.add("out"); // purana shabd upar jaye
  setTimeout(function () {
    wordIndex = (wordIndex + 1) % words.length;
    word.textContent = words[wordIndex];
    word.classList.remove("out"); // naya shabd wapas neeche aaye
  }, 400);
}, 2500);
