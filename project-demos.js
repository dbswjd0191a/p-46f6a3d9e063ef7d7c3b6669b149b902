const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const demos = new Map();

function updatePlayback(demo) {
  const { video, details, button } = demo;
  const wantsMotion = demo.userChoice ?? !motionPreference.matches;
  const shouldPlay = wantsMotion && demo.inView && details.open && !document.hidden;
  button.dataset.state = wantsMotion ? "playing" : "paused";
  button.setAttribute("aria-label", video.getAttribute("aria-label") + (wantsMotion ? " 일시정지" : " 재생"));

  if (!shouldPlay) {
    video.pause();
    return;
  }

  if (video.paused) {
    video.play().catch(error => {
      if (error.name === "NotAllowedError" || error.name === "NotSupportedError") {
        demo.userChoice = false;
        updatePlayback(demo);
      }
    });
  }
}

const demoObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const demo = demos.get(entry.target);
    demo.inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
    updatePlayback(demo);
  }
}, { threshold: [0, 0.15] });

for (const video of document.querySelectorAll(".project-details video")) {
  const details = video.closest("details");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "demo-toggle";
  video.after(button);
  video.muted = true;
  video.controls = false;

  const demo = { video, details, button, inView: false, userChoice: null };
  demos.set(video, demo);
  button.addEventListener("click", () => {
    demo.userChoice = button.dataset.state === "paused";
    updatePlayback(demo);
  });
  details.addEventListener("toggle", () => updatePlayback(demo));
  updatePlayback(demo);
  demoObserver.observe(video);
}

document.addEventListener("visibilitychange", () => demos.forEach(updatePlayback));
motionPreference.addEventListener("change", () => {
  for (const demo of demos.values()) {
    demo.userChoice = null;
    updatePlayback(demo);
  }
});
