const params = new URLSearchParams(window.location.search);
const course = params.get("course");

const video = document.getElementById("courseVideo");
const source = document.getElementById("videoSource");
const title = document.getElementById("courseTitle");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const certBtn = document.getElementById("certificateLink");

title.innerText = course.toUpperCase() + " VIDEO";
source.src = "videos/" + course + ".mp4";
video.load();

video.addEventListener("timeupdate", () => {
  let percent = Math.floor((video.currentTime / video.duration) * 100);
  let step = Math.floor(percent / 25) * 25;

  progressFill.style.width = step + "%";
  progressText.innerText = "Progress: " + step + "%";

  if (step === 100) {
    localStorage.setItem(course, "completed");
  }

  checkAllCompleted();
});

function checkAllCompleted() {
  if (
    localStorage.getItem("html") === "completed" &&
    localStorage.getItem("css") === "completed" &&
    localStorage.getItem("js") === "completed"
  ) {
    certBtn.href = "certificate.html";
    certBtn.classList.remove("disabled");
    certBtn.innerText = "🎓 Download Certificate";
  }
}
function check() {
  if (
    localStorage.getItem("html") === "done" &&
    localStorage.getItem("css") === "done" &&
    localStorage.getItem("js") === "done"
  ) {
    o.innerText = "Overall Progress: 100%";
    c.classList.remove("disabled");
    c.classList.add("unlocked");
  }
}

// 🔥 VERY IMPORTANT — page load la check call
check();
