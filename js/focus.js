"use strict";

for (const button of document.querySelectorAll(".focus-demo [aria-pressed]")) {
  button.addEventListener("click", () => {
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("aria-pressed") !== "true"),
    );
  });
}

const field = document.querySelector("#demo-name");
const error = document.querySelector("#demo-error");
const requiredMessage = error?.textContent;
field?.addEventListener("input", () => {
  const invalid = !field.value.trim();
  field.setAttribute("aria-invalid", String(invalid));
  error.textContent = invalid ? requiredMessage : "";
});

// Only activation changes the panel. Arrow keys move focus independently.
const manualTabs = Array.from(
  document.querySelectorAll("[data-manual] [role=tab]"),
);
manualTabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    const next = {
      ArrowLeft: (index + manualTabs.length - 1) % manualTabs.length,
      ArrowRight: (index + 1) % manualTabs.length,
      Home: 0,
      End: manualTabs.length - 1,
    }[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    manualTabs[next].focus();
  });
  tab.addEventListener("click", () => {
    for (const item of manualTabs) {
      const active = tab === item;
      item.tabIndex = active ? 0 : -1;
      item.setAttribute("aria-selected", String(active));
      document.getElementById(item.getAttribute("aria-controls")).hidden =
        !active;
    }
    tab.focus();
  });
});

const filter = document.querySelector("#relation-filter");
filter.hidden = false;
const select = filter.querySelector("select");
function filterRelations() {
  let visible = 0;
  for (const group of document.querySelectorAll(".relation-group")) {
    for (const row of group.querySelectorAll("[data-relation]")) {
      row.hidden = Boolean(
        select.value && row.dataset.relation !== select.value,
      );
      if (!row.hidden) visible++;
    }
    group.hidden = !group.querySelector("li:not([hidden])");
  }
  document.querySelector("#relation-count").textContent =
    select.selectedOptions[0].textContent + " (" + visible + ")";
}
select.addEventListener("change", filterRelations);
filterRelations();

for (const table of document.querySelectorAll(".foundation table")) {
  for (const row of table.tBodies[0].rows) {
    for (const cell of row.querySelectorAll("td")) {
      cell.dataset.label =
        table.tHead.rows[0].cells[cell.cellIndex].textContent;
    }
  }
}
