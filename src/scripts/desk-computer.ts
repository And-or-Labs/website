/**
 * The desk computer types the menu row you are on.
 *
 * The figure already listens for keydown on its stage, presses the matching keys and goes back to its own
 * idle phrases nine seconds after the last one. So this only sends it keys: no focus moves, nothing is
 * announced, and a visitor who switched the computer off keeps it off.
 *
 * Delegated on `document` because ClientRouter swaps the body without re-running module scripts.
 */
const INTENT_MS = 90; // a pointer crossing the list on its way elsewhere types nothing
const KEY_MS = 48; // the longest name lands in under a second

let timer = 0;
let typed = "";

const stage = () =>
  document.querySelector<HTMLIFrameElement>(".pc iframe")?.contentDocument?.querySelector("#fig")?.shadowRoot?.querySelector(".iso-stage");

function type(name: string) {
  const el = stage();
  if (!el) return;
  const press = (key: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key, cancelable: true }));
  press("Enter"); // clears the line
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const key of name) press(key);
    return;
  }
  let i = 0;
  const next = () => {
    press(name[i++]);
    if (i < name.length) timer = window.setTimeout(next, KEY_MS);
  };
  next();
}

function visit(target: EventTarget | null) {
  const row = target instanceof Element ? target.closest(".home-menu a") : null;
  const name = row?.querySelector(".t")?.textContent?.trim().toLowerCase() ?? "";
  if (name === typed) return;
  typed = name;
  clearTimeout(timer);
  if (name) timer = window.setTimeout(type, INTENT_MS, name);
}

document.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse") visit(e.target); });
document.addEventListener("focusin", (e) => { if (e.target instanceof Element && e.target.matches(":focus-visible")) visit(e.target); });
