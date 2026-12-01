document.querySelectorAll(".copy").forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.closest(".panel").querySelector("code").innerText); b.textContent = "Copied"; } catch { b.textContent = "Select to copy"; }
  setTimeout(() => b.textContent = "Copy", 1400);
});

// Each step has its own tabs, so a click only changes the step it is in.
document.querySelectorAll("[data-tab]").forEach(t => t.onclick = () => {
  const step = t.closest(".setup");
  step.querySelectorAll("[data-tab]").forEach(x => x.setAttribute("aria-selected", x === t));
  step.querySelectorAll("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== t.dataset.tab);
});
