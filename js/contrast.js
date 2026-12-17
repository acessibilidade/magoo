import { APCAcontrast, fontLookupAPCA, sRGBtoY } from "./vendor/apca-w3.js";

export function normalizeHex(value) {
  const hex = value.trim().replace(/^#/, "");
  if (!/^(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(hex)) return null;
  return (
    "#" + (hex.length === 3 ? hex.replace(/./g, "$&$&") : hex).toUpperCase()
  );
}

function luminance(rgb) {
  const [r, g, b] = rgb
    .map((x) => x / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function measureContrast(text, background) {
  const [fg, bg] = [text, background].map((value) =>
    normalizeHex(value)
      ?.slice(1)
      .match(/../g)
      .map((channel) => parseInt(channel, 16)),
  );
  if (!fg || !bg) return null;
  const a = luminance(fg),
    b = luminance(bg);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return {
    ratio,
    normal: ratio >= 4.5,
    large: ratio >= 3,
    lc: APCAcontrast(sRGBtoY(fg), sRGBtoY(bg)),
  };
}

export function fontGuidance(lc) {
  const magnitude = Math.abs(lc);
  // The lookup uses magnitude. Keep the signed Lc in the contrast result.
  const sizes = fontLookupAPCA(lc)
    .slice(1)
    .map((size) => (magnitude < 30 || size >= 400 ? null : size));
  const usage =
    magnitude < 30
      ? "low"
      : magnitude < 45
        ? "display"
        : magnitude < 60
          ? "heading"
          : magnitude < 75
            ? "short"
            : magnitude < 90
              ? "body"
              : "preferred";
  return { sizes, usage };
}

function init(root) {
  const presets = {
    primary: ["#345125", "#FFFFFF"],
    gray: ["#888888", "#FFFFFF"],
    inverse: ["#FFFFFF", "#345125"],
  };
  const select = root.querySelector("select");
  const output = root.querySelector("output");
  const swap = root.querySelector("#swap-colors");
  const sample = root.querySelector(".pair");
  // Update only the external stylesheet rule for this preview.
  const rule = Array.from(
    document.querySelector('link[href$="/css/focus.css"]').sheet.cssRules,
  ).find((r) => r.selectorText === ".lab .pair");
  const fields = ["text", "background"].map((id) => ({
    hex: root.querySelector("#" + id + "-hex"),
    picker: root.querySelector("#" + id + "-picker"),
    error: root.querySelector("#" + id + "-error"),
  }));
  const language = document.documentElement.lang;
  const label = (key) => root.querySelector("[data-" + key + "]").textContent;
  const decimal = (value, places) =>
    value.toLocaleString(language, { maximumFractionDigits: places });
  const typography = root.querySelector(".apca-type");
  const sizesList = typography.querySelector("fieldset");
  const options = Array.from(sizesList.querySelectorAll("input"));
  const caption = typography.querySelector(".sample-caption");
  let selectedWeight = 400;
  let currentSizes = [];
  function applyWeight() {
    const index = selectedWeight / 100 - 1;
    const px = currentSizes[index];
    rule.style.fontSize = px == null ? "1rem" : px + "px";
    rule.style.fontWeight = px == null ? "400" : String(selectedWeight);
    caption.textContent =
      px == null
        ? label("original")
        : "Barlow · " +
          options[index]
            .closest("label")
            .textContent.trim()
            .replace(/\s+/g, " ");
  }
  sizesList.addEventListener("change", (event) => {
    selectedWeight = Number(event.target.value);
    applyWeight();
  });
  function renderType(lc) {
    const { sizes, usage } = fontGuidance(lc);
    sizesList.hidden = usage === "low";
    currentSizes = sizes;
    if (sizes[selectedWeight / 100 - 1] === null && usage !== "low")
      selectedWeight = 700;
    options.forEach((option, index) => {
      option.disabled = sizes[index] === null;
      option.checked =
        !option.disabled && Number(option.value) === selectedWeight;
      const cell = option.closest("label").querySelector("[data-size]");
      const px = sizes[index];
      cell.textContent =
        px === null ? label("unavailable") : decimal(px, 3) + " px";
    });
    applyWeight();
    return label(usage);
  }
  let announcement;
  function update() {
    clearTimeout(announcement);
    const colors = fields.map(({ hex, picker, error }) => {
      const color = normalizeHex(hex.value);
      hex.setAttribute("aria-invalid", String(!color));
      error.hidden = Boolean(color);
      if (color) picker.value = color;
      return color;
    });
    const invalid = colors.includes(null);
    sample.hidden = invalid;
    typography.hidden = invalid;
    swap.disabled = invalid;
    if (invalid) {
      output.value = "";
      announcement = setTimeout(() => {
        output.value = label("invalid");
      }, 500);
      return;
    }
    const [text, background] = colors;
    rule.style.color = text;
    rule.style.backgroundColor = background;
    const { ratio, normal, large, lc } = measureContrast(text, background);
    const digits = [3, 4.5].some(
      (limit) => ratio < limit && Number(ratio.toFixed(2)) === limit,
    )
      ? 6
      : 2;
    const verdict = (key, pass, limit) =>
      label(key) +
      " · " +
      label(pass ? "pass" : "fail") +
      " (" +
      decimal(limit, 1) +
      ":1)";
    output.value = [
      "WCAG 2.2 · " + decimal(ratio, digits) + ":1",
      verdict("normal", normal, 4.5),
      verdict("large", large, 3),
      "APCA · Lc " +
        lc.toLocaleString(language, {
          signDisplay: "exceptZero",
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        }),
      renderType(lc),
    ].join("\n");
  }
  function setColors(colors) {
    fields.forEach(({ hex }, index) => {
      hex.value = colors[index];
    });
    update();
  }
  select.addEventListener("change", () => {
    if (select.value === "custom") return;
    setColors(presets[select.value]);
  });
  for (const { picker, hex } of fields) {
    picker.addEventListener("input", () => {
      select.value = "custom";
      hex.value = picker.value.toUpperCase();
      update();
    });
    hex.addEventListener("input", () => {
      select.value = "custom";
      update();
    });
    hex.addEventListener("blur", () => {
      const color = normalizeHex(hex.value);
      if (color) hex.value = color;
    });
  }
  swap.addEventListener("click", () => {
    select.value = "custom";
    setColors(fields.map(({ hex }) => normalizeHex(hex.value)).reverse());
  });
  update();
}

if (typeof document !== "undefined")
  init(document.querySelector(".lab-contrast"));
