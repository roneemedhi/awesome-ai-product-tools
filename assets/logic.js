/* Pure logic for the showcase. No DOM, so node --test can cover the edges.
   The curated tool entries themselves live in app.js, unchanged. */
export const MAX_INPUT = 1000000;

/* Clamp any numeric input to 0..1,000,000 with a plain explanation.
   Zero stays zero, negatives become 0, over-cap becomes 1,000,000,
   and NaN/Infinity/blank never reach the page. */
export function clampNumber(raw, label = 'Value') {
  const n = typeof raw === 'number' ? raw : Number(String(raw ?? '').trim());
  if (!Number.isFinite(n)) {
    return { value: 0, clamped: true, message: `${label} was not a usable number, so it was treated as 0. Enter a number from 0 to 1,000,000.` };
  }
  if (n < 0) {
    return { value: 0, clamped: true, message: `${label} cannot be below 0, so ${formatNumber(n)} was treated as 0.` };
  }
  if (n > MAX_INPUT) {
    return { value: MAX_INPUT, clamped: true, message: `${label} is capped at 1,000,000, so ${formatNumber(n)} was treated as 1,000,000.` };
  }
  return { value: n, clamped: false, message: '' };
}

export function formatNumber(n) {
  if (!Number.isFinite(n)) return '0';
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);
}

/* Shortlist planner: about 5 minutes to try one tool properly. */
export function shortlistEstimate(rawMinutes, toolCount = 12) {
  const { value: minutes, clamped, message } = clampNumber(rawMinutes, 'Minutes you have');
  const total = Math.max(0, Math.floor(Number(toolCount) || 0));
  const tools = Math.min(total, Math.floor(minutes / 5));
  let summary;
  if (minutes === 0) {
    summary = 'No minutes set aside, so nothing is shortlisted. Even 5 minutes is enough to open one live demo.';
  } else if (tools === 0) {
    summary = `${formatNumber(minutes)} minutes is under the 5 minutes one tool takes to try properly. Pick the single card closest to your decision and skim it.`;
  } else if (tools >= total) {
    summary = `${formatNumber(minutes)} minutes covers all ${total} tools at about 5 minutes each. Start with the category closest to your decision.`;
  } else {
    summary = `${formatNumber(minutes)} minutes covers about ${tools} tool${tools === 1 ? '' : 's'} at 5 minutes each. Start with the category closest to your decision.`;
  }
  return { minutes, tools, clamped, message, summary };
}

export function edgeCaseExamples(toolCount = 12) {
  return [-50, 0, 1000000, 999999999].map((raw) => {
    const r = shortlistEstimate(raw, toolCount);
    return { raw, minutes: r.minutes, tools: r.tools, note: r.message || r.summary };
  });
}

export function filterTools(tools, query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return [...tools];
  return tools.filter((t) => `${t[0]} ${t[1]}`.toLowerCase().includes(q));
}
