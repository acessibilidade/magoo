"use strict";
const labs = {
  targets(root) {
    const [minus, plus] = root.querySelectorAll("button");
    const quantity = root.querySelector("output");
    root.querySelector("select").onchange = (e) =>
      (root.querySelector(".quantity").dataset.size = e.target.value);
    function adjust(delta) {
      quantity.value = Math.max(0, Number(quantity.value) + delta);
      minus.setAttribute("aria-disabled", String(quantity.value === "0"));
    }
    minus.onclick = () => adjust(-1);
    plus.onclick = () => adjust(1);
  },
  grayscale(root) {
    root.querySelector("input").onchange = (e) =>
      root
        .querySelector(".signals")
        .classList.toggle("monochrome", e.target.checked);
  },
  save(root) {
    const button = root.querySelector("button"),
      output = root.querySelector("output"),
      field = root.querySelector("textarea");
    button.onclick = () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      const failure = root.querySelector("input").checked;
      button.setAttribute("aria-disabled", "true");
      field.readOnly = true;
      output.value = root.querySelector("[data-pending]").textContent;
      setTimeout(() => {
        output.value = root.querySelector(
          failure ? "[data-error]" : "[data-saved]",
        ).textContent;
        field.readOnly = false;
        button.removeAttribute("aria-disabled");
      }, 900);
    };
  },
  motion(root) {
    const track = root.querySelector(".motion-track"),
      output = root.querySelector("output");
    const start = output.textContent;
    root.querySelector("input").onchange = (e) =>
      track.classList.toggle("reduced", e.target.checked);
    root.querySelector("button").onclick = () => {
      output.value = track.classList.toggle("at-end")
        ? root.querySelector("[data-end]").textContent
        : start;
    };
  },
  tips(root) {
    const [toggle, next] = root.querySelectorAll("button");
    const [start, pause] = toggle.children;
    const tips = [...root.querySelectorAll("p")];
    let index = 0,
      interval;
    function advance() {
      tips[index].hidden = true;
      index = (index + 1) % tips.length;
      tips[index].hidden = false;
    }
    function stop() {
      clearInterval(interval);
      interval = null;
      start.hidden = false;
      pause.hidden = true;
    }
    toggle.onclick = () => {
      if (interval) return stop();
      start.hidden = true;
      pause.hidden = false;
      interval = setInterval(advance, 5000);
    };
    next.onclick = () => {
      stop();
      advance();
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    new MutationObserver(() => {
      if (root.closest("[hidden]")) stop();
    }).observe(root.closest(".tab-pane"), {
      attributes: true,
      attributeFilter: ["hidden"],
    });
  },
  timer(root) {
    const [start, add, off] = root.querySelectorAll("button");
    const clock = root.querySelector('[role="timer"]'),
      output = root.querySelector("output");
    let deadline = 0,
      interval;
    function status(key) {
      output.value = root.querySelector("[data-" + key + "]").textContent;
      for (const button of [add, off])
        button.setAttribute("aria-disabled", String(!deadline));
    }
    function stop(key) {
      clearInterval(interval);
      deadline = 0;
      clock.textContent = key === "off" ? "—" : "0";
      status(key);
    }
    function render() {
      const seconds = Math.ceil((deadline - Date.now()) / 1000);
      if (seconds <= 0) return stop("expired");
      clock.textContent = seconds;
    }
    start.onclick = () => {
      clearInterval(interval);
      deadline = Date.now() + 30000;
      render();
      status("start");
      interval = setInterval(render, 250);
    };
    add.onclick = () => {
      if (!deadline) return;
      if (deadline <= Date.now()) return stop("expired");
      deadline += 30000;
      render();
      status("added");
      output.value += " (" + clock.textContent + " s)";
    };
    off.onclick = () => {
      if (deadline) stop("off");
    };
  },
  history(root) {
    const output = root.querySelector("output");
    let timeout;
    root.querySelector("button").onclick = () => {
      clearTimeout(timeout);
      output.value = root.querySelector("[data-report]").textContent;
      root.querySelector("details p").textContent = output.value;
      timeout = setTimeout(() => {
        output.value = "";
      }, 5000);
    };
  },
};
for (const [id, setup] of Object.entries(labs)) {
  const root = document.querySelector(".lab-" + id);
  if (root) setup(root);
}
