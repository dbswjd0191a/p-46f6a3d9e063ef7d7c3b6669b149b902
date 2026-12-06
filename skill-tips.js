const skillList = document.querySelector(".skills");

for (const detail of skillList.querySelectorAll(".skill-detail")) {
  const trigger = detail.querySelector("summary");
  detail.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") detail.open = true;
  });
  detail.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse" && !trigger.matches(":focus-visible")) detail.open = false;
  });
  trigger.addEventListener("focus", () => {
    if (trigger.matches(":focus-visible")) detail.open = true;
  });
  trigger.addEventListener("blur", () => { detail.open = false; });
}

function closeSkillTip() {
  const open = skillList.querySelector(".skill-detail[open]");
  if (open) open.open = false;
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSkillTip();
});
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".skill-detail")) closeSkillTip();
});
