import { filterTools, shortlistEstimate } from './logic.js';
import { createWalkthrough } from './walkthrough.js';

/* Curated entries, unchanged from the previous showcase page.
   Editorial changes belong in the README list, not in this UI file. */
const tools = [["AgentDesk", "Plan and track AI agent work", "https://agentdesk.productbyronee.me"], ["AI Product Audit Scorecard", "Score AI readiness and commercial impact", "https://audit.productbyronee.me"], ["AI Feature ROI Calculator", "Estimate cost, time saved and payback", "https://roi.productbyronee.me"], ["PM Interview Prep Studio", "Role based questions and STAR builder", "https://interview.productbyronee.me"], ["Product Roadmap Prioritiser", "Rank by impact, confidence and effort", "https://roadmap.productbyronee.me"], ["Housie Host", "Tambola tickets, voice caller, claim checker", "https://housie.productbyronee.me"], ["Leave Maximiser India", "Plan long weekends and holidays", "https://leave.productbyronee.me"], ["3D Property Builder", "Explore floors and apartments day and night", "https://property.productbyronee.me"], ["UtsavLink", "Digital invitations with RSVP", "https://invite.productbyronee.me"], ["Guwahati 30", "Demo websites for local businesses", "https://guwahati30.productbyronee.me"], ["ResumeMatch", "Check a resume against a job description", "https://ats.productbyronee.me"], ["TripBudget", "Plan a trip budget in minutes", "https://trip.productbyronee.me"]];

/* The six categories already used in the README Start here table. */
const stations = [
  { name: 'Agents', body: 'AgentDesk. Plan and track AI agent work, with approval points before anything sends.' },
  { name: 'Audit', body: 'AI Product Audit Scorecard. Score AI readiness, strategy, data, delivery and commercial impact.' },
  { name: 'ROI', body: 'AI Feature ROI Calculator. Estimate cost, time saved, revenue impact and payback for an AI feature.' },
  { name: 'Interview', body: 'PM Interview Prep Studio. Role based questions, a STAR story builder and answer scoring.' },
  { name: 'Planning', body: 'Product Roadmap Prioritiser. Rank initiatives by impact, confidence, effort and strategic fit.' },
  { name: 'Everyday', body: 'Housie Host and Leave Maximiser India. Tambola games, and long weekends with fixed, festival and company holidays.' }
];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('themeToggle').setAttribute('aria-pressed', String(dark));
  $('themeToggle').textContent = dark ? 'Light' : 'Dark';
}
if (!['light', 'dark'].includes(document.documentElement.dataset.theme)) {
  document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
syncThemeButton();
$('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('awesome-tools-theme', next); } catch { /* private mode */ }
  syncThemeButton();
});

createWalkthrough($('walkMount'), stations, { core: 'START HERE' });

function renderTools(list) {
  $('tools').innerHTML = list.length
    ? list.map((t) => `<article class="card"><h2>${esc(t[0])}</h2><p>${esc(t[1])}</p><a class="btn" href="${esc(t[2])}">Live product</a></article>`).join('')
    : '<article class="card"><h2>No match</h2><p>No tool matches that filter. Clear it to see the full curated list again.</p></article>';
  $('filterStatus').textContent = `Showing ${list.length} of ${tools.length} tools.`;
}
renderTools(tools);
$('filter').addEventListener('input', () => renderTools(filterTools(tools, $('filter').value)));

function renderMinutes(raw) {
  const r = shortlistEstimate(raw, tools.length);
  $('minutes').value = String(r.minutes);
  $('minutesOut').textContent = [r.message, r.summary].filter(Boolean).join(' ');
}
$('minutesBtn').addEventListener('click', () => renderMinutes($('minutes').value));
document.querySelectorAll('[data-edge]').forEach((b) => b.addEventListener('click', () => renderMinutes(b.dataset.edge)));
renderMinutes($('minutes').value);
