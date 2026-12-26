
function toggleMenu() {
  document.getElementById("drawer").classList.toggle("open");
}

function downloadCV() {
  var link = document.createElement("a");
  link.href = "data:text/plain,Alex Morgan - Frontend Developer";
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
    if (number == target) {
      clearInterval(timer);
    }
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
  current = current + 1;
  if (current == reviews.length) {
    current = 0;
  }
  showSlide();
}
function prevSlide() {
  current = current - 1;
  if (current < 0) {
    current = reviews.length - 1;
  }
  showSlide();
}
showSlide();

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

function openModal() {
  document.getElementById("modal").classList.add("open");
}
function closeModal() {
  document.getElementById("modal").classList.remove("open");
}
function overlayClick(event) {
 
  if (event.target.id == "modal") {
    closeModal();
  }
}

window.onscroll = function () {
  var links = document.querySelectorAll(".nav a");
  for (var i = 0; i < links.length; i++) {
    var section = document.querySelector(links[i].getAttribute("href"));
    var box = section.getBoundingClientRect();
    if (box.top <= 150 && box.bottom > 150) {
      for (var j = 0; j < links.length; j++) {
        links[j].classList.remove("active");
      }
      links[i].classList.add("active");
    }
  }
};
