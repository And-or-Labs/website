// Client wiring for the DS scroll site (layouts/Site.astro): newsletter forms, share buttons and the
// "On the record" expander. No view transitions here, so everything runs once on load.
import { trackSiteEvent } from "./analytics";

type SubscribeReply = { ok?: boolean; error?: string };

// SubscribeBox: on success the form is replaced by the success line (DS SubscribeBox spec).
function wireSubscribe() {
  document.querySelectorAll<HTMLFormElement>("form[data-subscribe]").forEach(form => {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const box = form.closest(".f-subscribe");
      const msg = box?.querySelector<HTMLElement>("[data-sub-msg]");
      const input = form.querySelector("input");
      const button = form.querySelector("button");
      if (!input || !msg || !button || button.disabled) return;
      button.disabled = true;
      form.setAttribute("aria-busy", "true");
      msg.hidden = false; msg.style.color = ""; msg.textContent = "Sending...";
      try {
        const res = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: input.value, source: form.dataset.subscribe }), signal: AbortSignal.timeout(12000) });
        const data = (await res.json().catch(() => ({}))) as SubscribeReply;
        if (res.ok && data.ok === true) {
          form.hidden = true;
          msg.style.color = "var(--status-good-text)";
          msg.textContent = "✓ Subscribed. New notes only, weekly at most.";
          trackSiteEvent("newsletter_subscribed", { placement: form.dataset.subscribe });
        } else {
          msg.style.color = "var(--status-critical-text)";
          msg.textContent = data.error || "That didn't go through. Try again?";
        }
      } catch {
        // Timeouts and offline land here; the form stays so the reader can retry.
        msg.style.color = "var(--status-critical-text)";
        msg.textContent = "Network hiccup. Try again?";
      }
      button.disabled = false;
      form.removeAttribute("aria-busy");
    });
  });
}

function wireShare() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy-link]").forEach(b => {
    b.addEventListener("click", async () => {
      const label = b.textContent;
      try { await navigator.clipboard.writeText(location.href); b.textContent = "Link copied"; }
      catch { b.textContent = "Copy failed"; }
      setTimeout(() => { b.textContent = label; }, 1800);
    });
  });
}

// "On the record": the full press list is rendered server-side and hidden, so it works for crawlers
// and the button only toggles visibility.
function wireExpanders() {
  document.querySelectorAll<HTMLButtonElement>("[data-expand]").forEach(b => {
    const target = document.getElementById(b.getAttribute("aria-controls") ?? "");
    if (!target) return;
    b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      target.hidden = open;
      b.textContent = open ? b.dataset.more ?? "" : b.dataset.less ?? "";
    });
  });
}

wireSubscribe();
wireShare();
wireExpanders();
