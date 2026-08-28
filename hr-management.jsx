import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Users, CalendarDays, Clock, Briefcase, Award, DollarSign,
  Plus, Check, X, ChevronRight, LayoutDashboard, Trash2,
  Search, AlertCircle, Star, LogIn, LogOut as LogOutIcon,
  BarChart3, Target, MessageSquare, LayoutGrid, List as ListIcon,
  Download, TrendingDown, CalendarClock, UserPlus, Building2,
  ClipboardList, ShieldCheck, PenTool, Package, CreditCard, FileText,
  Megaphone, Gift, LifeBuoy, AlertTriangle, Lock, Send, Cake, BarChart2, Database,
  Landmark, Receipt, Calculator, GraduationCap, BookOpen, Trophy, Layers, BadgeCheck,
  Wallet, Wrench, Monitor, RefreshCcw, Wand2, ArrowRight
} from "lucide-react";

/* ---------------------------------------------------------------
   FASTINFO HR MANAGEMENT SYSTEM
   Signature element: records rendered as "personnel cards" with a
   stub edge (like an index card / ID badge) and a rotated rubber-
   stamp status badge. Navy-and-gold palette throughout.
---------------------------------------------------------------- */

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

  .pl-root {
    --ink: #123A73;
    --ink-deep: #0B2C5C;
    --paper: #EEF4FD;
    --card: #FFFFFF;
    --ledger: #1E8A5F;
    --ledger-bg: #E1F1E8;
    --rust: #C1680E;
    --rust-bg: #FBEBDA;
    --steel: #4E6389;
    --steel-bg: #E6ECF7;
    --gold: #2F6FED;
    --gold-bg: #E4ECFD;
    --border: #D2DEF2;
    --danger: #B23A3A;
    --danger-bg: #F4E1DF;
    font-family: 'IBM Plex Sans', sans-serif;
    color: var(--ink);
    background: var(--paper);
    min-height: 100vh;
  }
  .pl-root * { box-sizing: border-box; }
  .pl-display { font-family: 'Roboto Slab', serif; }
  .pl-mono { font-family: 'IBM Plex Mono', monospace; }

  .pl-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
  .pl-scrollbar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  .pl-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 4px;
    box-shadow: 0 1px 2px rgba(18,58,115,0.05), 0 1px 8px rgba(18,58,115,0.03);
    position: relative;
  }

  .pl-logo-mark {
    width: 38px; height: 38px;
    border-radius: 9px;
    background: linear-gradient(135deg, #4B85F5 0%, #2F6FED 55%, #1B4FC4 100%);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 6px rgba(15,45,110,0.35), inset 0 1px 0 rgba(255,255,255,0.18);
    flex-shrink: 0;
  }
  .pl-logo-mark span {
    font-family: 'Roboto Slab', serif;
    font-weight: 700;
    font-size: 16px;
    color: #fff;
    letter-spacing: -0.01em;
  }

  /* stub edge — perforated index-card feel */
  .pl-stub {
    position: relative;
    padding-left: 22px;
  }
  .pl-stub::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 14px;
    background: repeating-linear-gradient(
      to bottom, var(--border) 0 2px, transparent 2px 9px
    );
  }

  .pl-stamp {
    display: inline-block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 3px 9px;
    border: 1.5px solid currentColor;
    border-radius: 3px;
    transform: rotate(-2deg);
    white-space: nowrap;
  }

  .pl-btn {
    font-family: 'IBM Plex Sans', sans-serif;
    font-weight: 500;
    font-size: 13.5px;
    border-radius: 2px;
    transition: background 0.12s ease, transform 0.05s ease;
    cursor: pointer;
  }
  .pl-btn:active { transform: translateY(1px); }
  .pl-btn-primary { background: var(--ink); color: var(--paper); }
  .pl-btn-primary:hover { background: #1B4FA0; }
  .pl-btn-ghost { background: transparent; color: var(--ink); border: 1px solid var(--border); }
  .pl-btn-ghost:hover { background: rgba(0,0,0,0.04); }

  .pl-input {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 13.5px;
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 7px 9px;
    width: 100%;
    color: var(--ink);
  }
  .pl-input:focus, .pl-btn:focus-visible, .pl-navitem:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 1px;
  }
  .pl-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--steel);
    display: block;
    margin-bottom: 4px;
  }

  .pl-navitem {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 14px;
    border-radius: 2px;
    font-size: 13.5px; font-weight: 500;
    color: #9DB2DE;
    cursor: pointer;
    border-left: 3px solid transparent;
  }
  .pl-navitem:hover { background: rgba(255,255,255,0.06); color: #fff; }
  .pl-navitem.active { background: rgba(255,255,255,0.09); color: #fff; border-left-color: var(--gold); }

  .pl-tab-enter { animation: pl-fade 0.15s ease; }
  @keyframes pl-fade { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }

  @media (prefers-reduced-motion: reduce) {
    .pl-tab-enter { animation: none; }
    .pl-btn { transition: none; }
  }
`;

/* ---------------- storage helpers ---------------- */

const KEYS = {
  employees: "hr-employees",
  leave: "hr-leave-requests",
  attendance: "hr-attendance",
  jobs: "hr-jobs",
  applicants: "hr-applicants",
  reviews: "hr-reviews",
  payroll: "hr-payroll",
  onboarding: "hr-onboarding",
  onboardingTemplates: "hr-onboarding-templates",
  hrDocuments: "hr-documents",
  requisitions: "hr-requisitions",
  workforcePlans: "hr-workforce-plans",
  announcements: "hr-announcements",
  recognitions: "hr-recognitions",
  surveys: "hr-surveys",
  polls: "hr-polls",
  tickets: "hr-tickets",
  expenseClaims: "hr-expense-claims",
  exits: "hr-exits",
  salaryRecs: "hr-salary-recommendations",
  loans: "hr-loans",
  challans: "hr-challans",
  gratuityPayouts: "hr-gratuity-payouts",
  bonusRecords: "hr-bonus-records",
  courses: "hr-courses",
  enrollments: "hr-enrollments",
  skills: "hr-skills",
  employeeSkills: "hr-employee-skills",
  holidays: "hr-holidays",
  leavePolicies: "hr-leave-policies",
  leaveBalances: "hr-leave-balances",
  expensePolicies: "hr-expense-policies",
  expenseAdvances: "hr-expense-advances",
  assets: "hr-assets",
};

function storageBackend() {
  if (typeof window !== "undefined" && window.storage && typeof window.storage.get === "function") {
    return window.storage; // Claude.ai artifact persistent storage
  }
  // Fallback for running this file outside a Claude.ai artifact (e.g. your own dev server / deployment).
  // Mirrors the same get/set/delete/list shape, backed by localStorage instead.
  const hasLS = typeof localStorage !== "undefined";
  return {
    async get(key, shared) {
      const k = (shared ? "shared:" : "priv:") + key;
      const raw = hasLS ? localStorage.getItem(k) : null;
      if (raw === null || raw === undefined) throw new Error("not found");
      return { key, value: raw, shared: !!shared };
    },
    async set(key, value, shared) {
      const k = (shared ? "shared:" : "priv:") + key;
      if (hasLS) localStorage.setItem(k, value);
      return { key, value, shared: !!shared };
    },
    async delete(key, shared) {
      const k = (shared ? "shared:" : "priv:") + key;
      if (hasLS) localStorage.removeItem(k);
      return { key, deleted: true, shared: !!shared };
    },
    async list(prefix, shared) {
      if (!hasLS) return { keys: [], prefix, shared: !!shared };
      const p = (shared ? "shared:" : "priv:") + (prefix || "");
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(p)) keys.push(k.slice((shared ? "shared:" : "priv:").length));
      }
      return { keys, prefix, shared: !!shared };
    },
  };
}

async function loadList(key) {
  try {
    const res = await storageBackend().get(key, true);
    if (!res || !res.value) return [];
    const parsed = JSON.parse(res.value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveList(key, list) {
  try {
    const res = await storageBackend().set(key, JSON.stringify(list), true);
    return !!res;
  } catch {
    return false;
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
}
function fmtMoney(n) {
  const v = Number(n) || 0;
  return "₹" + v.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
function daysBetween(a, b) {
  const d1 = new Date(a), d2 = new Date(b);
  const diff = Math.round((d2 - d1) / 86400000) + 1;
  return diff > 0 ? diff : 0;
}
function monthLabel(m) {
  const [y, mm] = m.split("-");
  return new Date(Number(y), Number(mm) - 1, 1).toLocaleString(undefined, { month: "long", year: "numeric" });
}
function currentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function avg(nums) {
  const vals = nums.filter((n) => typeof n === "number" && !isNaN(n));
  if (!vals.length) return 0;
  return vals.reduce((s, n) => s + n, 0) / vals.length;
}
function round1(n) {
  return Math.round((Number(n) || 0) * 10) / 10;
}
function initials(name) {
  return (name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}
function pct(n, d) {
  if (!d) return 0;
  return Math.round((n / d) * 1000) / 10;
}
function goalsScore(goals) {
  const withWeight = (goals || []).filter((g) => g.rating);
  if (!withWeight.length) return null;
  const totalWeight = withWeight.reduce((s, g) => s + (Number(g.weight) || 1), 0) || 1;
  return withWeight.reduce((s, g) => s + g.rating * ((Number(g.weight) || 1) / totalWeight), 0);
}
function competencyScore(competencies) {
  const rated = (competencies || []).filter((c) => c.rating);
  if (!rated.length) return null;
  return avg(rated.map((c) => c.rating));
}
function reviewOverallRating(r) {
  const gs = goalsScore(r.goals);
  const cs = competencyScore(r.competencies);
  const mr = Number(r.managerRating) || null;
  const parts = [];
  if (gs !== null) parts.push([gs, 0.5]);
  if (cs !== null) parts.push([cs, 0.3]);
  if (mr !== null) parts.push([mr, 0.2]);
  if (!parts.length) return 0;
  const totalW = parts.reduce((s, [, w]) => s + w, 0);
  return round1(parts.reduce((s, [v, w]) => s + v * w, 0) / totalW);
}
function monthsBack(n) {
  const out = [];
  const d = new Date();
  d.setDate(1);
  for (let i = n - 1; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push(m.toISOString().slice(0, 7));
  }
  return out;
}

function downloadCSV(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escape = (v) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ---------------- small shared UI ---------------- */

function StatusStamp({ status }) {
  const map = {
    Active: { color: "var(--ledger)" },
    "On Leave": { color: "var(--rust)" },
    Resigned: { color: "var(--steel)" },
    Terminated: { color: "var(--danger)" },
    Pending: { color: "var(--rust)" },
    Approved: { color: "var(--ledger)" },
    Rejected: { color: "var(--danger)" },
    Open: { color: "var(--ledger)" },
    Closed: { color: "var(--steel)" },
    Applied: { color: "var(--steel)" },
    Screening: { color: "var(--gold)" },
    Interview: { color: "var(--gold)" },
    Offer: { color: "var(--ledger)" },
    Hired: { color: "var(--ledger)" },
    Draft: { color: "var(--steel)" },
    "In Progress": { color: "var(--gold)" },
    Submitted: { color: "var(--gold)" },
    "Manager Review": { color: "var(--gold)" },
    Calibrated: { color: "var(--ledger)" },
    Completed: { color: "var(--ledger)" },
    Paid: { color: "var(--ledger)" },
    PIP: { color: "var(--danger)" },
    "Not Started": { color: "var(--steel)" },
    Verified: { color: "var(--ledger)" },
    Clear: { color: "var(--ledger)" },
    "Discrepancy Found": { color: "var(--danger)" },
    Issued: { color: "var(--gold)" },
    Acknowledged: { color: "var(--ledger)" },
    Requested: { color: "var(--steel)" },
    "In Recruitment": { color: "var(--gold)" },
    Filled: { color: "var(--ledger)" },
    "On File": { color: "var(--ledger)" },
    Missing: { color: "var(--danger)" },
    Expired: { color: "var(--danger)" },
    Escalated: { color: "var(--danger)" },
    Resolved: { color: "var(--ledger)" },
    "Notice Period": { color: "var(--gold)" },
    Processed: { color: "var(--gold)" },
    Involuntary: { color: "var(--danger)" },
    Voluntary: { color: "var(--steel)" },
    Declined: { color: "var(--danger)" },
    Joined: { color: "var(--ledger)" },
    "Did Not Join": { color: "var(--danger)" },
    Filed: { color: "var(--gold)" },
    Provisioned: { color: "var(--gold)" },
    "In Stock": { color: "var(--steel)" },
    Assigned: { color: "var(--ledger)" },
    "Under Repair": { color: "var(--rust)" },
    Retired: { color: "var(--danger)" },
    Settled: { color: "var(--ledger)" },
    Scheduled: { color: "var(--gold)" },
    "No-show": { color: "var(--danger)" },
    Rescheduled: { color: "var(--rust)" },
    Cancelled: { color: "var(--steel)" },
    "Pending (overdue)": { color: "var(--danger)" },
    "Due Soon": { color: "var(--rust)" },
    Overdue: { color: "var(--danger)" },
    "In Process": { color: "var(--gold)" },
    "On Hold": { color: "var(--steel)" },
    Selected: { color: "var(--ledger)" },
  };
  const c = (map[status] || { color: "var(--steel)" }).color;
  return <span className="pl-stamp" style={{ color: c }}>{status}</span>;
}

function EmptyState({ icon: Icon, title, hint }) {
  return (
    <div className="pl-card flex flex-col items-center justify-center text-center py-14 px-6">
      <Icon size={28} color="var(--steel)" strokeWidth={1.5} />
      <p className="pl-display font-semibold mt-3 text-[15px]">{title}</p>
      <p className="text-[13px] mt-1" style={{ color: "var(--steel)" }}>{hint}</p>
    </div>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-5 flex-wrap gap-3">
      <div>
        <h2 className="pl-display font-semibold text-[21px]">{title}</h2>
        {subtitle && <p className="text-[13px] mt-0.5" style={{ color: "var(--steel)" }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="pl-label">{label}</label>
      {children}
    </div>
  );
}

function IconBtn({ onClick, title, children, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="pl-btn pl-btn-ghost"
      style={{ padding: "5px 8px", color: danger ? "var(--danger)" : "var(--ink)" }}
    >
      {children}
    </button>
  );
}

function HBar({ label, value, max, color, suffix }) {
  const w = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
  return (
    <div className="flex items-center gap-3">
      <p className="text-[12px] truncate" style={{ width: 130, color: "var(--steel)" }} title={label}>{label}</p>
      <div className="flex-1" style={{ background: "var(--steel-bg)", borderRadius: 2, height: 16, position: "relative" }}>
        <div style={{ width: `${w}%`, background: color || "var(--ledger)", height: "100%", borderRadius: 2, transition: "width 0.2s ease" }} />
      </div>
      <p className="pl-mono text-[12px] text-right" style={{ width: 54, color: "var(--ink)" }}>{value}{suffix || ""}</p>
    </div>
  );
}

function MiniStars({ value, size = 13, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-0.5">
      {stars.map((n) => (
        <button
          type="button"
          key={n}
          disabled={!onChange}
          onClick={() => onChange && onChange(n)}
          className="pl-btn"
          style={{ padding: 1, cursor: onChange ? "pointer" : "default" }}
        >
          <Star size={size} strokeWidth={1.5} fill={n <= Math.round(value) ? "var(--gold)" : "none"} color="var(--gold)" />
        </button>
      ))}
    </div>
  );
}

function TrendLine({ points, color, height = 60, width = 320 }) {
  // points: array of numbers
  if (!points.length) return null;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const range = max - min || 1;
  const stepX = width / Math.max(points.length - 1, 1);
  const coords = points.map((p, i) => {
    const x = i * stepX;
    const y = height - ((p - min) / range) * (height - 6) - 3;
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none">
      <polyline points={coords.join(" ")} fill="none" stroke={color || "var(--ledger)"} strokeWidth="2" />
      {points.map((p, i) => {
        const [x, y] = coords[i].split(",");
        return <circle key={i} cx={x} cy={y} r="2.5" fill={color || "var(--ledger)"} />;
      })}
    </svg>
  );
}

/* ================= MAIN APP ================= */

/* ================= SAMPLE DATA (for QA / demoing all modules) ================= */

function mmdd(offsetDays) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dateYearsAgo(years, offsetDays = 0) {
  return `${new Date().getFullYear() - years}-${mmdd(offsetDays)}`;
}
function offsetDate(days) {
  return new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
}
function addMonths(monthStr, n) {
  const [y, m] = monthStr.split("-").map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function buildSampleData() {
  const e = {
    ava: "e-ava", marcus: "e-marcus", priya: "e-priya", tomas: "e-tomas",
    grace: "e-grace", daniel: "e-daniel", sofia: "e-sofia", liam: "e-liam",
    noah: "e-noah", emma: "e-emma",
    olivia: "e-olivia", ben: "e-ben", zara: "e-zara", raj: "e-raj",
    chloe: "e-chloe", victor: "e-victor",
  };

  const employees = [
    { id: e.ava, name: "Aditi Sharma", employeeId: "EMP-0001", email: "aditi@fastinfo.example", department: "Leadership", jobTitle: "Chief Executive Officer", managerId: "", status: "Active", joinDate: "2019-01-15", birthDate: "1985-03-22", salary: 6500000, customFields: [{ id: uid(), key: "LinkedIn", value: "linkedin.com/in/aditisharma" }], documents: [{ id: uid(), name: "Photo ID", category: "Identity", status: "On File", uploadedDate: "2019-01-15" }], history: [{ id: uid(), date: "2019-01-15", type: "Joined", toDept: "Leadership", toTitle: "Chief Executive Officer", notes: "Founding CEO" }] },
    { id: e.marcus, name: "Arjun Mehta", employeeId: "EMP-0002", email: "arjun@fastinfo.example", department: "Engineering", jobTitle: "Engineering Manager", managerId: e.ava, status: "Active", joinDate: "2020-02-10", birthDate: "1988-07-14", salary: 4200000, customFields: [], documents: [{ id: uid(), name: "Degree Certificate", category: "Education", status: "On File", uploadedDate: "2020-02-10" }], history: [{ id: uid(), date: "2020-02-10", type: "Joined", toDept: "Engineering", toTitle: "Senior Software Engineer", notes: "" }, { id: uid(), date: "2022-06-01", type: "Promotion", fromDept: "Engineering", toDept: "Engineering", fromTitle: "Senior Software Engineer", toTitle: "Engineering Manager", notes: "Promoted to lead the platform team" }] },
    { id: e.priya, name: "Priya Nandakumar", employeeId: "EMP-0003", email: "priya@fastinfo.example", department: "Engineering", jobTitle: "Senior Software Engineer", managerId: e.marcus, status: "Active", joinDate: "2021-04-05", birthDate: dateYearsAgo(36, 11), salary: 3200000, customFields: [{ id: uid(), key: "Tech stack", value: "Go, React, Postgres" }], documents: [], history: [{ id: uid(), date: "2021-04-05", type: "Joined", toDept: "Engineering", toTitle: "Senior Software Engineer", notes: "" }] },
    { id: e.tomas, name: "Rohan Verma", employeeId: "EMP-0004", email: "rohan@fastinfo.example", department: "Engineering", jobTitle: "Software Engineer", managerId: e.marcus, status: "Active", joinDate: "2022-08-19", birthDate: "1994-01-09", salary: 1800000, customFields: [], documents: [], history: [{ id: uid(), date: "2022-08-19", type: "Joined", toDept: "Engineering", toTitle: "Software Engineer", notes: "" }] },
    { id: e.grace, name: "Kavita Iyer", employeeId: "EMP-0005", email: "kavita@fastinfo.example", department: "Sales", jobTitle: "Sales Director", managerId: e.ava, status: "Active", joinDate: "2020-06-01", birthDate: "1983-09-30", salary: 4500000, customFields: [], documents: [], history: [{ id: uid(), date: "2020-06-01", type: "Joined", toDept: "Sales", toTitle: "Sales Director", notes: "" }] },
    { id: e.daniel, name: "Rahul Desai", employeeId: "EMP-0006", email: "rahul@fastinfo.example", department: "Sales", jobTitle: "Account Executive", managerId: e.grace, status: "Active", joinDate: "2023-01-23", birthDate: "1996-05-17", salary: 1400000, customFields: [], documents: [], history: [{ id: uid(), date: "2023-01-23", type: "Joined", toDept: "Sales", toTitle: "Account Executive", notes: "" }] },
    { id: e.sofia, name: "Neha Kapoor", employeeId: "EMP-0007", email: "neha@fastinfo.example", department: "People", jobTitle: "HR Manager", managerId: e.ava, status: "Active", joinDate: "2020-11-11", birthDate: "1987-12-25", salary: 2200000, customFields: [], documents: [], history: [{ id: uid(), date: "2020-11-11", type: "Joined", toDept: "People", toTitle: "HR Manager", notes: "" }] },
    { id: e.liam, name: "Karan Bhatt", employeeId: "EMP-0008", email: "karan@fastinfo.example", department: "People", jobTitle: "Talent Acquisition Specialist", managerId: e.sofia, status: "Active", joinDate: dateYearsAgo(3, 12), birthDate: "1998-03-11", salary: 1200000, customFields: [], documents: [], history: [{ id: uid(), date: dateYearsAgo(3, 12), type: "Joined", toDept: "People", toTitle: "Talent Acquisition Specialist", notes: "" }] },
    { id: e.noah, name: "Aman Joshi", employeeId: "EMP-0009", email: "aman@fastinfo.example", department: "People", jobTitle: "Support Specialist", managerId: e.sofia, status: "Active", joinDate: "2023-03-01", birthDate: "1992-06-30", salary: 800000, customFields: [], documents: [{ id: uid(), name: "Address Proof", category: "Address", status: "Missing", uploadedDate: "" }], history: [{ id: uid(), date: "2023-03-01", type: "Joined", toDept: "People", toTitle: "Support Specialist", notes: "" }] },
    { id: e.emma, name: "Ritu Menon", employeeId: "EMP-0010", email: "ritu@fastinfo.example", department: "Engineering", jobTitle: "Product Designer", managerId: e.marcus, status: "Resigned", joinDate: "2021-01-10", birthDate: "1991-02-14", salary: 2000000, exitDate: offsetDate(-30), customFields: [], documents: [], history: [{ id: uid(), date: "2021-01-10", type: "Joined", toDept: "Engineering", toTitle: "Product Designer", notes: "" }] },
    { id: e.olivia, name: "Divya Reddy", employeeId: "EMP-0011", email: "divya@fastinfo.example", department: "Marketing", jobTitle: "Marketing Manager", managerId: e.ava, status: "Active", joinDate: "2021-09-13", birthDate: "1986-04-19", salary: 2400000, customFields: [{ id: uid(), key: "Focus area", value: "Brand & demand gen" }], documents: [{ id: uid(), name: "Photo ID", category: "Identity", status: "On File", uploadedDate: "2021-09-13" }], history: [{ id: uid(), date: "2021-09-13", type: "Joined", toDept: "Marketing", toTitle: "Marketing Manager", notes: "" }] },
    { id: e.ben, name: "Vikram Nair", employeeId: "EMP-0012", email: "vikram@fastinfo.example", department: "Marketing", jobTitle: "Marketing Specialist", managerId: e.olivia, status: "Active", joinDate: dateYearsAgo(1, 40), birthDate: "1997-10-02", salary: 950000, customFields: [], documents: [], history: [{ id: uid(), date: dateYearsAgo(1, 40), type: "Joined", toDept: "Marketing", toTitle: "Marketing Specialist", notes: "" }] },
    { id: e.zara, name: "Zara Ahmed", employeeId: "EMP-0013", email: "zara@fastinfo.example", department: "Finance", jobTitle: "Finance Manager", managerId: e.ava, status: "Active", joinDate: "2019-11-04", birthDate: "1984-08-08", salary: 2600000, customFields: [], documents: [{ id: uid(), name: "Degree Certificate", category: "Education", status: "On File", uploadedDate: "2019-11-04" }], history: [{ id: uid(), date: "2019-11-04", type: "Joined", toDept: "Finance", toTitle: "Finance Manager", notes: "" }] },
    { id: e.raj, name: "Raj Malhotra", employeeId: "EMP-0014", email: "raj@fastinfo.example", department: "Finance", jobTitle: "Financial Analyst", managerId: e.zara, status: "On Leave", joinDate: "2022-05-16", birthDate: "1993-12-05", salary: 1300000, customFields: [], documents: [], history: [{ id: uid(), date: "2022-05-16", type: "Joined", toDept: "Finance", toTitle: "Financial Analyst", notes: "" }] },
    { id: e.chloe, name: "Ananya Pillai", employeeId: "EMP-0015", email: "ananya@fastinfo.example", department: "Engineering", jobTitle: "QA Engineer", managerId: e.marcus, status: "Active", joinDate: offsetDate(-70), birthDate: "1995-06-21", salary: 1500000, customFields: [], documents: [], history: [{ id: uid(), date: offsetDate(-70), type: "Joined", toDept: "Engineering", toTitle: "QA Engineer", notes: "" }] },
    { id: e.victor, name: "Vivek Chatterjee", employeeId: "EMP-0016", email: "vivek@fastinfo.example", department: "Sales", jobTitle: "Sales Development Rep", managerId: e.grace, status: "Terminated", joinDate: "2022-02-14", birthDate: "1990-11-27", salary: 750000, exitDate: offsetDate(-60), customFields: [], documents: [], history: [{ id: uid(), date: "2022-02-14", type: "Joined", toDept: "Sales", toTitle: "Sales Development Rep", notes: "" }] },
  ];

  const leave = [
    { id: uid(), employeeId: e.priya, employeeName: "Priya Nandakumar", type: "Planned", startDate: offsetDate(20), endDate: offsetDate(22), reason: "Family trip", days: 3, status: "Approved", createdAt: Date.now() - 5 * 86400000 },
    { id: uid(), employeeId: e.tomas, employeeName: "Rohan Verma", type: "Sick", startDate: offsetDate(-3), endDate: offsetDate(-2), reason: "Flu", days: 2, status: "Approved", createdAt: Date.now() - 4 * 86400000 },
    { id: uid(), employeeId: e.daniel, employeeName: "Rahul Desai", type: "Casual", startDate: offsetDate(4), endDate: offsetDate(4), reason: "Personal errand", days: 1, status: "Pending", createdAt: Date.now() - 86400000 },
    { id: uid(), employeeId: e.liam, employeeName: "Karan Bhatt", type: "Bereavement", startDate: offsetDate(-16), endDate: offsetDate(-14), reason: "Family bereavement", days: 3, status: "Approved", createdAt: Date.now() - 20 * 86400000 },
    { id: uid(), employeeId: e.noah, employeeName: "Aman Joshi", type: "Planned", startDate: offsetDate(10), endDate: offsetDate(14), reason: "Vacation", days: 5, status: "Pending", createdAt: Date.now() - 2 * 86400000 },
    { id: uid(), employeeId: e.olivia, employeeName: "Divya Reddy", type: "Sick", startDate: offsetDate(-1), endDate: offsetDate(0), reason: "Migraine", days: 2, status: "Approved", createdAt: Date.now() - 86400000 },
    { id: uid(), employeeId: e.ben, employeeName: "Vikram Nair", type: "Casual", startDate: offsetDate(7), endDate: offsetDate(7), reason: "Moving apartments", days: 1, status: "Rejected", createdAt: Date.now() - 3 * 86400000 },
    { id: uid(), employeeId: e.raj, employeeName: "Raj Malhotra", type: "Planned", startDate: offsetDate(-6), endDate: offsetDate(6), reason: "Extended medical leave", days: 13, status: "Approved", createdAt: Date.now() - 10 * 86400000 },
    { id: uid(), employeeId: e.zara, employeeName: "Zara Ahmed", type: "Bereavement", startDate: offsetDate(-40), endDate: offsetDate(-38), reason: "Family bereavement", days: 3, status: "Approved", createdAt: Date.now() - 41 * 86400000 },
    { id: uid(), employeeId: e.chloe, employeeName: "Ananya Pillai", type: "Casual", startDate: offsetDate(2), endDate: offsetDate(2), reason: "RTO appointment", days: 1, status: "Pending", createdAt: Date.now() - 43200000 },
  ];

  const attendance = [];
  [e.marcus, e.priya, e.tomas, e.grace, e.daniel, e.sofia, e.liam, e.noah, e.olivia, e.ben, e.zara, e.chloe].forEach((id, i) => {
    attendance.push({ id: uid(), employeeId: id, date: offsetDate(0), clockIn: "09:0" + (i % 6), clockOut: i % 4 === 0 ? "" : "18:1" + (i % 5) });
    attendance.push({ id: uid(), employeeId: id, date: offsetDate(-1), clockIn: "09:1" + (i % 5), clockOut: "17:5" + (i % 6) });
    attendance.push({ id: uid(), employeeId: id, date: offsetDate(-2), clockIn: "08:5" + (i % 5), clockOut: "19:0" + (i % 4) });
  });

  const jobs = [
    { id: "job-1", title: "Senior Backend Engineer", department: "Engineering", positions: 2, status: "Open", postedDate: offsetDate(-25) },
    { id: "job-2", title: "Enterprise Account Executive", department: "Sales", positions: 1, status: "Closed", postedDate: offsetDate(-60) },
    { id: "job-3", title: "People Ops Coordinator", department: "People", positions: 1, status: "Open", postedDate: offsetDate(-10) },
    { id: "job-4", title: "Content Marketing Specialist", department: "Marketing", positions: 1, status: "Open", postedDate: offsetDate(-6) },
    { id: "job-5", title: "Financial Analyst II", department: "Finance", positions: 1, status: "Closed", postedDate: offsetDate(-18) },
  ];

  const applicants = [
    { id: uid(), jobId: "job-1", name: "Aarav Kulkarni", email: "aarav.kulkarni@example.com", phone: "+91 98450 10101", source: "Referral", stage: "Hired", appliedDate: offsetDate(-58), resumeNotes: "linkedin.com/in/jordanblake", scorecards: [{ id: uid(), interviewer: "Arjun Mehta", date: offsetDate(-50), scores: [{ name: "Technical skill", score: 5 }, { name: "Communication", score: 4 }, { name: "Culture fit", score: 5 }, { name: "Problem solving", score: 5 }], overallScore: 4.8, recommendation: "Strong yes", notes: "Excellent systems design round." }], rejectReason: "", offer: { salary: "4200000", startDate: offsetDate(-20), notes: "" } },
    { id: uid(), jobId: "job-1", name: "Ishaan Bose", email: "ishaan.bose@example.com", phone: "+91 98450 10102", source: "LinkedIn", stage: "Interview", appliedDate: offsetDate(-14), resumeNotes: "", scorecards: [{ id: uid(), interviewer: "Priya Nandakumar", date: offsetDate(-6), roundId: "r1-ishaan", scores: [{ name: "Technical skill", score: 4 }, { name: "Communication", score: 4 }, { name: "Culture fit", score: 3 }, { name: "Problem solving", score: 4 }], overallScore: 3.8, recommendation: "Proceed", notes: "Solid, a bit junior on distributed systems." }], rejectReason: "", offer: null, interviewRounds: [
      { id: "r1-ishaan", roundNumber: 1, roundType: "Round 1", scheduledDate: offsetDate(-6), scheduledTime: "10:00", interviewer: "Priya Nandakumar", status: "Completed", rescheduleHistory: [], noShowType: "", scorecardId: "r1-ishaan" },
      { id: uid(), roundNumber: 2, roundType: "Round 2 (Panel/TL)", scheduledDate: offsetDate(3), scheduledTime: "14:00", interviewer: "Arjun Mehta", status: "Scheduled", rescheduleHistory: [], noShowType: "", scorecardId: null },
    ] },
    { id: uid(), jobId: "job-1", name: "Aditya Rao", email: "aditya.rao@example.com", phone: "+91 98450 10103", source: "Job Portal", stage: "Screening", appliedDate: offsetDate(-4), resumeNotes: "5 yrs Go experience", scorecards: [], rejectReason: "", offer: null },
    { id: uid(), jobId: "job-1", name: "Sneha Deshmukh", email: "sneha.d@example.com", phone: "+91 98450 10104", source: "Careers Page", stage: "Applied", appliedDate: offsetDate(-1), resumeNotes: "", scorecards: [], rejectReason: "", offer: null },
    { id: uid(), jobId: "job-1", name: "Rakesh Pillai", email: "rakesh.p@example.com", phone: "+91 98450 10105", source: "Agency", stage: "Rejected", appliedDate: offsetDate(-30), resumeNotes: "", scorecards: [{ id: uid(), interviewer: "Arjun Mehta", date: offsetDate(-24), scores: [{ name: "Technical skill", score: 2 }, { name: "Communication", score: 3 }, { name: "Culture fit", score: 2 }, { name: "Problem solving", score: 2 }], overallScore: 2.3, recommendation: "No", notes: "Weak on system design fundamentals." }], rejectReason: "Did not meet the technical bar for this role.", offer: null },
    { id: uid(), jobId: "job-2", name: "Meera Krishnan", email: "meera.k@example.com", phone: "+91 98450 10106", source: "Referral", stage: "Hired", appliedDate: offsetDate(-70), resumeNotes: "", scorecards: [], rejectReason: "", offer: { salary: "1450000", startDate: offsetDate(-45), notes: "" }, joiningOutcome: "Joined", noShowReason: "" },
    { id: uid(), jobId: "job-2", name: "Tanvi Shah", email: "tanvi.s@example.com", phone: "+91 98450 10109", source: "Job Portal", stage: "Hired", appliedDate: offsetDate(-65), resumeNotes: "", scorecards: [{ id: uid(), interviewer: "Kavita Iyer", date: offsetDate(-58), scores: [{ name: "Technical skill", score: 4 }, { name: "Communication", score: 5 }, { name: "Culture fit", score: 4 }, { name: "Problem solving", score: 4 }], overallScore: 4.3, recommendation: "Strong yes", notes: "Great sales instincts." }], rejectReason: "", offer: { salary: "1500000", startDate: offsetDate(-38), notes: "" }, joiningOutcome: "Did Not Join", noShowReason: "Accepted a counter-offer from their current employer two days before the start date." },
    { id: uid(), jobId: "job-3", name: "Ritika Chandran", email: "ritika.chandran@example.com", phone: "+91 98450 10107", source: "Job Portal", stage: "Offer", appliedDate: offsetDate(-12), resumeNotes: "", scorecards: [{ id: uid(), interviewer: "Neha Kapoor", date: offsetDate(-5), scores: [{ name: "Technical skill", score: 4 }, { name: "Communication", score: 5 }, { name: "Culture fit", score: 5 }, { name: "Problem solving", score: 4 }], overallScore: 4.5, recommendation: "Strong yes", notes: "Great communicator, strong HR ops background." }], rejectReason: "", offer: { salary: "900000", startDate: offsetDate(14), notes: "Includes standard benefits package." } },
    { id: uid(), jobId: "job-3", name: "Dev Saxena", email: "dev.s@example.com", phone: "+91 98450 10108", source: "Walk-in", stage: "Applied", appliedDate: offsetDate(-2), resumeNotes: "", scorecards: [], rejectReason: "", offer: null },
    { id: uid(), jobId: "job-3", name: "Karan Malhotra", email: "karan.m@example.com", phone: "+91 98450 10114", source: "Job Portal", stage: "Screening", appliedDate: offsetDate(-7), resumeNotes: "Walk-in candidate, called for HR round", scorecards: [], rejectReason: "", offer: null, interviewRounds: [
      { id: uid(), roundNumber: 1, roundType: "HR Screening", scheduledDate: offsetDate(-3), scheduledTime: "15:00", interviewer: "Neha Kapoor", status: "No-show", rescheduleHistory: [], noShowType: "Candidate", scorecardId: null },
    ] },
    { id: uid(), jobId: "job-4", name: "Harshita Rao", email: "harshita.rao@example.com", phone: "+91 98450 10110", source: "LinkedIn", stage: "Interview", appliedDate: offsetDate(-9), resumeNotes: "3 yrs B2B content marketing", scorecards: [{ id: uid(), interviewer: "Divya Reddy", date: offsetDate(-2), roundId: "r1-harshita", scores: [{ name: "Technical skill", score: 4 }, { name: "Communication", score: 5 }, { name: "Culture fit", score: 4 }, { name: "Problem solving", score: 4 }], overallScore: 4.3, recommendation: "Proceed", notes: "Strong portfolio, great writing samples." }], rejectReason: "", offer: null, interviewRounds: [
      { id: "r1-harshita", roundNumber: 1, roundType: "Round 1", scheduledDate: offsetDate(-2), scheduledTime: "10:00", interviewer: "Divya Reddy", status: "Completed", rescheduleHistory: [], noShowType: "", scorecardId: "r1-harshita" },
      // Round 2 was scheduled for 2 days ago but nobody has logged an outcome —
      // this is the exact "sat silently as Pending" case being demoed.
      { id: uid(), roundNumber: 2, roundType: "Round 2 (Panel/TL)", scheduledDate: offsetDate(-2), scheduledTime: "11:00", interviewer: "Rohan Verma (TL)", status: "Scheduled", rescheduleHistory: [{ date: offsetDate(-4), time: "11:00" }], noShowType: "", scorecardId: null },
    ] },
    { id: uid(), jobId: "job-4", name: "Nisha Prabhu", email: "nisha.p@example.com", phone: "+91 98450 10111", source: "Careers Page", stage: "Screening", appliedDate: offsetDate(-3), resumeNotes: "", scorecards: [], rejectReason: "", offer: null },
    { id: uid(), jobId: "job-4", name: "Om Bhattacharya", email: "om.b@example.com", phone: "+91 98450 10112", source: "Job Portal", stage: "Rejected", appliedDate: offsetDate(-20), resumeNotes: "", scorecards: [{ id: uid(), interviewer: "Divya Reddy", date: offsetDate(-15), scores: [{ name: "Technical skill", score: 2 }, { name: "Communication", score: 3 }, { name: "Culture fit", score: 2 }, { name: "Problem solving", score: 2 }], overallScore: 2.3, recommendation: "No", notes: "Limited channel-marketing experience." }], rejectReason: "Not enough hands-on campaign experience for the level.", offer: null },
    { id: uid(), jobId: "job-5", name: "Ishita Mukherjee", email: "ishita.m@example.com", phone: "+91 98450 10113", source: "Referral", stage: "Applied", appliedDate: offsetDate(-1), resumeNotes: "", scorecards: [], rejectReason: "", offer: null },
  ];

  const reviews = [
    {
      id: uid(), employeeId: e.priya, employeeName: "Priya Nandakumar", cycleType: "Quarterly", period: "Q2 2026", status: "Completed",
      selfRating: 4, managerRating: 5,
      goals: [{ id: uid(), title: "Ship the new billing service", weight: 50, target: "Launch by Jun 30", actual: "Launched Jun 24", rating: 5 }, { id: uid(), title: "Mentor 2 junior engineers", weight: 30, target: "2 mentees", actual: "2 mentees, both promoted-track", rating: 5 }, { id: uid(), title: "Reduce API latency 20%", weight: 20, target: "-20% p95 latency", actual: "-15% p95 latency", rating: 4 }],
      competencies: [{ name: "Communication", rating: 5 }, { name: "Technical skill", rating: 5 }, { name: "Collaboration", rating: 5 }, { name: "Ownership", rating: 5 }, { name: "Leadership", rating: 4 }],
      feedback360: [{ id: uid(), reviewer: "Rohan Verma", relation: "Peer", rating: 5, comment: "Priya is an incredible mentor and always makes time to unblock the team." }, { id: uid(), reviewer: "Arjun Mehta", relation: "Manager", rating: 5, comment: "One of our strongest engineers — ready for a tech lead track." }],
      pip: false, pipNotes: "", notes: "Recommend for Staff Engineer track next cycle.",
    },
    {
      id: uid(), employeeId: e.tomas, employeeName: "Rohan Verma", cycleType: "Quarterly", period: "Q2 2026", status: "Manager Review",
      selfRating: 3, managerRating: 3,
      goals: [{ id: uid(), title: "Complete onboarding to platform team", weight: 40, target: "Fully ramped by May", actual: "Ramped, still learning deploy tooling", rating: 3 }, { id: uid(), title: "Close 15 sprint tickets/quarter", weight: 60, target: "15 tickets", actual: "12 tickets", rating: 3 }],
      competencies: [{ name: "Communication", rating: 3 }, { name: "Technical skill", rating: 3 }, { name: "Collaboration", rating: 4 }, { name: "Ownership", rating: 3 }, { name: "Leadership", rating: 0 }],
      feedback360: [{ id: uid(), reviewer: "Priya Nandakumar", relation: "Peer", rating: 3, comment: "Good progress, still building confidence with the deploy pipeline." }],
      pip: false, pipNotes: "", notes: "On track, revisit velocity next quarter.",
    },
    {
      id: uid(), employeeId: e.daniel, employeeName: "Rahul Desai", cycleType: "Quarterly", period: "Q2 2026", status: "Completed",
      selfRating: 2, managerRating: 2,
      goals: [{ id: uid(), title: "Hit ₹3.2Cr pipeline", weight: 70, target: "₹3,20,00,000", actual: "₹1,68,00,000", rating: 2 }, { id: uid(), title: "5 new logo closes", weight: 30, target: "5 closes", actual: "2 closes", rating: 2 }],
      competencies: [{ name: "Communication", rating: 3 }, { name: "Technical skill", rating: 2 }, { name: "Collaboration", rating: 3 }, { name: "Ownership", rating: 2 }, { name: "Leadership", rating: 0 }],
      feedback360: [],
      pip: true, pipNotes: "30-day plan: weekly pipeline reviews with Kavita, shadow 3 senior AE calls, revisit in Q3.",
      notes: "Missed target significantly; placing on a formal improvement plan.",
    },
    {
      id: uid(), employeeId: e.liam, employeeName: "Karan Bhatt", cycleType: "Annual", period: "FY2025", status: "Draft",
      selfRating: 0, managerRating: 0, goals: [], competencies: DEFAULT_COMPETENCIES.map((n) => ({ name: n, rating: 0 })), feedback360: [], pip: false, pipNotes: "", notes: "",
    },
    {
      id: uid(), employeeId: e.olivia, employeeName: "Divya Reddy", cycleType: "Quarterly", period: "Q2 2026", status: "Completed",
      selfRating: 5, managerRating: 4,
      goals: [{ id: uid(), title: "Relaunch brand website", weight: 60, target: "Live by Jun 15", actual: "Launched Jun 10, +18% conversion", rating: 5 }, { id: uid(), title: "Grow qualified pipeline from marketing 25%", weight: 40, target: "+25%", actual: "+19%", rating: 4 }],
      competencies: [{ name: "Communication", rating: 5 }, { name: "Technical skill", rating: 4 }, { name: "Collaboration", rating: 5 }, { name: "Ownership", rating: 5 }, { name: "Leadership", rating: 4 }],
      feedback360: [{ id: uid(), reviewer: "Vikram Nair", relation: "Direct report", rating: 5, comment: "Divya gives clear direction and always has time to coach." }],
      pip: false, pipNotes: "", notes: "Ready for a broader marketing leadership scope.",
    },
    {
      id: uid(), employeeId: e.ben, employeeName: "Vikram Nair", cycleType: "Quarterly", period: "Q2 2026", status: "Submitted",
      selfRating: 4, managerRating: 0,
      goals: [{ id: uid(), title: "Publish 12 blog posts", weight: 50, target: "12 posts", actual: "14 posts", rating: 5 }, { id: uid(), title: "Grow newsletter list 10%", weight: 50, target: "+10%", actual: "+8%", rating: 4 }],
      competencies: [{ name: "Communication", rating: 4 }, { name: "Technical skill", rating: 4 }, { name: "Collaboration", rating: 4 }, { name: "Ownership", rating: 4 }, { name: "Leadership", rating: 0 }],
      feedback360: [], pip: false, pipNotes: "", notes: "",
    },
    {
      id: uid(), employeeId: e.zara, employeeName: "Zara Ahmed", cycleType: "Annual", period: "FY2025", status: "Completed",
      selfRating: 5, managerRating: 5,
      goals: [{ id: uid(), title: "Close books 2 days faster each month-end", weight: 50, target: "-2 days", actual: "-3 days", rating: 5 }, { id: uid(), title: "Implement new expense approval workflow", weight: 50, target: "Rolled out company-wide", actual: "Rolled out, adoption 96%", rating: 5 }],
      competencies: [{ name: "Communication", rating: 5 }, { name: "Technical skill", rating: 5 }, { name: "Collaboration", rating: 4 }, { name: "Ownership", rating: 5 }, { name: "Leadership", rating: 5 }],
      feedback360: [{ id: uid(), reviewer: "Raj Malhotra", relation: "Direct report", rating: 5, comment: "Zara sets a high bar and is always fair about it." }],
      pip: false, pipNotes: "", notes: "Top performer in Finance this cycle.",
    },
  ];

  const payroll = [];
  [e.ava, e.marcus, e.priya, e.tomas, e.grace, e.daniel, e.sofia, e.liam, e.noah, e.olivia, e.ben, e.zara, e.chloe].forEach((id, i) => {
    const emp = employees.find((x) => x.id === id);
    [offsetDate(-30).slice(0, 7), offsetDate(0).slice(0, 7)].forEach((month, mi) => {
      const ctc = ctcBreakup(emp.salary);
      const gross = ctc.basic + ctc.hra + ctc.specialAllowance;
      const pf = Math.round(ctc.basic * 0.12);
      const pt = gross > 15000 ? 200 : gross > 10000 ? 150 : 0;
      const tds = Math.round(gross * 0.1);
      const earnings = { basic: ctc.basic, hra: ctc.hra, specialAllowance: ctc.specialAllowance, variablePay: 0, bonus: id === e.grace && mi === 1 ? 5000 : 0, arrears: 0, reimbursements: 0 };
      const deductions = { pf, professionalTax: pt, tds, loanEmi: id === e.liam ? 300 : 0, other: 0 };
      payroll.push(recomputePayrollRecord({ id: uid(), employeeId: id, month, earnings, deductions, status: mi === 0 ? "Paid" : (i % 3 === 0 ? "Pending" : "Paid"), isFnF: false }));
    });
  });
  // Full & final settlement for Ritu Menon
  {
    const rec = recomputePayrollRecord({
      id: uid(), employeeId: e.emma, month: offsetDate(-30).slice(0, 7), isFnF: true, status: "Paid",
      earnings: { basic: 0, hra: 0, specialAllowance: 0, variablePay: 0, bonus: 0, arrears: 0, reimbursements: 420, leaveEncashment: 1850 },
      deductions: { pf: 0, professionalTax: 0, tds: 0, loanEmi: 0, other: 0 },
    });
    payroll.push(rec);
  }

  const onboardingTemplates = [
    { department: "Engineering", documents: DEFAULT_DOCS, induction: [...DEFAULT_INDUCTION, "Repo & dev environment setup", "Code review guidelines walkthrough"] },
    { department: "Marketing", documents: DEFAULT_DOCS, induction: [...DEFAULT_INDUCTION, "Brand & style guide walkthrough", "Marketing tools access setup"] },
    { department: "Finance", documents: [...DEFAULT_DOCS, "Bank verification letter"], induction: [...DEFAULT_INDUCTION, "Finance systems & approvals training"] },
  ];

  const onboarding = [
    {
      id: uid(), employeeId: e.noah, department: "People", status: "In Progress", startedDate: "2023-02-20",
      joiningForm: { aadhaar: "XXXX-XXXX-4821", pan: "ABCDE1234F", bankAccountNumber: "0091827364", ifsc: "FAST0001234", bankName: "Fastinfo Union Bank", emergencyContactName: "Sunita Joshi", emergencyContactPhone: "+91 98450 20199", address: "44, MG Road, Bengaluru, Karnataka 560001" },
      documents: [{ id: uid(), name: "Photo ID proof", status: "Verified" }, { id: uid(), name: "Address proof", status: "Missing" }, { id: uid(), name: "Educational certificates", status: "Submitted" }, { id: uid(), name: "Previous employment relieving letter", status: "Pending" }, { id: uid(), name: "Passport-size photo", status: "Verified" }],
      bgv: { status: "In Progress", vendor: "ClearCheck BGV", notes: "Awaiting previous employer confirmation." },
      assets: [{ id: uid(), name: "Laptop — MacBook Air", allocatedDate: "2023-03-01", acknowledged: true }, { id: uid(), name: "Access badge", allocatedDate: "2023-03-01", acknowledged: true }],
      induction: [{ id: uid(), task: "HR policy briefing", done: true, date: "2023-03-02" }, { id: uid(), task: "IT & systems setup", done: true, date: "2023-03-02" }, { id: uid(), task: "Team introduction", done: false, date: "" }, { id: uid(), task: "Workstation & tools setup", done: false, date: "" }, { id: uid(), task: "Department-specific training", done: false, date: "" }],
      esign: { signedName: "", signedDate: "", acknowledged: false },
    },
    {
      id: uid(), employeeId: e.chloe, department: "Engineering", status: "Completed", startedDate: offsetDate(-70),
      joiningForm: { aadhaar: "XXXX-XXXX-3390", pan: "BXCDE5678K", bankAccountNumber: "0075839201", ifsc: "FAST0001234", bankName: "Fastinfo Union Bank", emergencyContactName: "Lakshmi Pillai", emergencyContactPhone: "+91 98450 20177", address: "12, Koramangala 5th Block, Bengaluru, Karnataka 560095" },
      documents: [{ id: uid(), name: "Photo ID proof", status: "Verified" }, { id: uid(), name: "Address proof", status: "Verified" }, { id: uid(), name: "Educational certificates", status: "Verified" }, { id: uid(), name: "Previous employment relieving letter", status: "Verified" }, { id: uid(), name: "Passport-size photo", status: "Verified" }],
      bgv: { status: "Cleared", vendor: "ClearCheck BGV", notes: "No discrepancies found." },
      assets: [{ id: uid(), name: "Laptop — MacBook Pro", allocatedDate: offsetDate(-69), acknowledged: true }, { id: uid(), name: "Access badge", allocatedDate: offsetDate(-69), acknowledged: true }, { id: uid(), name: "Monitor", allocatedDate: offsetDate(-68), acknowledged: true }],
      induction: [{ id: uid(), task: "HR policy briefing", done: true, date: offsetDate(-69) }, { id: uid(), task: "IT & systems setup", done: true, date: offsetDate(-69) }, { id: uid(), task: "Team introduction", done: true, date: offsetDate(-68) }, { id: uid(), task: "Workstation & tools setup", done: true, date: offsetDate(-68) }, { id: uid(), task: "Repo & dev environment setup", done: true, date: offsetDate(-67) }, { id: uid(), task: "Code review guidelines walkthrough", done: true, date: offsetDate(-66) }],
      esign: { signedName: "Ananya Pillai", signedDate: offsetDate(-69), acknowledged: true },
    },
    {
      id: uid(), employeeId: e.ben, department: "Marketing", status: "In Progress", startedDate: dateYearsAgo(1, 40),
      joiningForm: { aadhaar: "XXXX-XXXX-7712", pan: "CXCDE9012L", bankAccountNumber: "0062718349", ifsc: "FAST0001234", bankName: "Fastinfo Union Bank", emergencyContactName: "Meenakshi Nair", emergencyContactPhone: "+91 98450 20188", address: "8, Andheri West, Mumbai, Maharashtra 400058" },
      documents: [{ id: uid(), name: "Photo ID proof", status: "Verified" }, { id: uid(), name: "Address proof", status: "Submitted" }, { id: uid(), name: "Educational certificates", status: "Verified" }, { id: uid(), name: "Previous employment relieving letter", status: "Pending" }, { id: uid(), name: "Passport-size photo", status: "Verified" }],
      bgv: { status: "In Progress", vendor: "ClearCheck BGV", notes: "Reference checks underway." },
      assets: [{ id: uid(), name: "Laptop — MacBook Air", allocatedDate: dateYearsAgo(1, 41), acknowledged: true }],
      induction: [{ id: uid(), task: "HR policy briefing", done: true, date: dateYearsAgo(1, 41) }, { id: uid(), task: "IT & systems setup", done: true, date: dateYearsAgo(1, 41) }, { id: uid(), task: "Team introduction", done: false, date: "" }, { id: uid(), task: "Workstation & tools setup", done: false, date: "" }, { id: uid(), task: "Brand & style guide walkthrough", done: false, date: "" }, { id: uid(), task: "Marketing tools access setup", done: false, date: "" }],
      esign: { signedName: "", signedDate: "", acknowledged: false },
    },
  ];

  const hrDocuments = [
    { id: uid(), employeeId: e.priya, type: "increment", typeLabel: "Increment Letter", fields: { newSalary: "145000", effectiveDate: offsetDate(-40), reason: "Strong Q1/Q2 performance" }, generatedDate: offsetDate(-40), status: "Acknowledged", signedName: "Priya Nandakumar", signedDate: offsetDate(-38) },
    { id: uid(), employeeId: e.marcus, type: "promotion", typeLabel: "Promotion Letter", fields: { newTitle: "Engineering Manager", effectiveDate: "2022-06-01", newSalary: "165000" }, generatedDate: "2022-06-01", status: "Issued", signedName: "", signedDate: "" },
    { id: uid(), employeeId: e.daniel, type: "warning", typeLabel: "Warning Letter", fields: { incidentDate: offsetDate(-10), reason: "Missed quarterly pipeline target significantly.", nextSteps: "Follow the PIP plan outlined by Sales leadership." }, generatedDate: offsetDate(-9), status: "Draft", signedName: "", signedDate: "" },
    { id: uid(), employeeId: e.chloe, type: "appointment", typeLabel: "Appointment Letter", fields: { startDate: offsetDate(-70), reportingManager: "Arjun Mehta" }, generatedDate: offsetDate(-70), status: "Acknowledged", signedName: "Ananya Pillai", signedDate: offsetDate(-69) },
    { id: uid(), employeeId: e.olivia, type: "increment", typeLabel: "Increment Letter", fields: { newSalary: "138000", effectiveDate: offsetDate(-60), reason: "Annual merit increase" }, generatedDate: offsetDate(-60), status: "Issued", signedName: "", signedDate: "" },
    { id: uid(), employeeId: e.emma, type: "experience", typeLabel: "Experience Letter", fields: { lastWorkingDay: offsetDate(-30), conduct: "satisfactory" }, generatedDate: offsetDate(-29), status: "Issued", signedName: "", signedDate: "" },
  ];

  const requisitions = [
    { id: uid(), department: "Engineering", jobTitle: "Senior Backend Engineer", positionsRequested: 2, priority: "High", justification: "Scaling the platform team ahead of Q4 roadmap.", raisedDate: offsetDate(-25), targetDate: offsetDate(5), status: "In Recruitment", linkedJobId: "job-1", requestedBy: "Arjun Mehta", filledDate: "" },
    { id: uid(), department: "Sales", jobTitle: "Sales Development Rep", positionsRequested: 1, priority: "Medium", justification: "Support outbound pipeline growth.", raisedDate: offsetDate(-8), targetDate: offsetDate(37), status: "Requested", linkedJobId: "", requestedBy: "Kavita Iyer", filledDate: "" },
    // Deliberately past its target date with no linked job yet — this is the
    // "requisition sat open past its TAT" case the Overdue flag exists for.
    { id: uid(), department: "Marketing", jobTitle: "Content Marketing Specialist", positionsRequested: 1, priority: "Medium", justification: "Need dedicated content owner ahead of the product launch.", raisedDate: offsetDate(-26), targetDate: offsetDate(-6), status: "In Recruitment", linkedJobId: "job-4", requestedBy: "Divya Reddy", filledDate: "" },
    { id: uid(), department: "Finance", jobTitle: "Financial Analyst II", positionsRequested: 1, priority: "Low", justification: "Backfill for anticipated growth in FY2027.", raisedDate: offsetDate(-18), targetDate: offsetDate(72), status: "Approved", linkedJobId: "job-5", requestedBy: "Zara Ahmed", filledDate: "" },
    { id: uid(), department: "Sales", jobTitle: "Account Executive", positionsRequested: 1, priority: "High", justification: "Backfill for Taylor Whitmore's declined offer.", raisedDate: offsetDate(-70), targetDate: offsetDate(-10), status: "Filled", linkedJobId: "job-2", requestedBy: "Kavita Iyer", filledDate: offsetDate(-45) },
  ];

  const workforcePlans = [
    { id: uid(), department: "Engineering", approvedHeadcount: 6, salaryBudgetAnnual: 22000000, period: "FY2026" },
    { id: uid(), department: "Sales", approvedHeadcount: 4, salaryBudgetAnnual: 11000000, period: "FY2026" },
    { id: uid(), department: "People", approvedHeadcount: 4, salaryBudgetAnnual: 8500000, period: "FY2026" },
    { id: uid(), department: "Marketing", approvedHeadcount: 3, salaryBudgetAnnual: 6500000, period: "FY2026" },
    { id: uid(), department: "Finance", approvedHeadcount: 3, salaryBudgetAnnual: 7200000, period: "FY2026" },
  ];

  const announcements = [
    { id: uid(), title: "Welcome to Fastinfo HR Management", body: "This is your new home for everything people-related — profiles, leave, payroll, and more.", date: offsetDate(-2), pinned: true },
    { id: uid(), title: "Q3 All-Hands scheduled", body: "Company all-hands is set for the last Friday of the quarter. Calendar invite to follow.", date: offsetDate(-1), pinned: false },
    { id: uid(), title: "New Marketing & Finance teams onboard", body: "Please join us in welcoming the new Marketing and Finance teams, now fully staffed and ready to partner across the business.", date: offsetDate(-14), pinned: false },
    { id: uid(), title: "Open enrollment closes Friday", body: "Benefits open enrollment closes this Friday at 5pm. Reach out to HR with any questions before then.", date: offsetDate(-3), pinned: true },
  ];

  const recognitions = [
    { id: uid(), fromId: e.marcus, toId: e.priya, badge: "Above & Beyond", message: "Shipped the billing service a week early and helped two teammates unblock along the way.", date: offsetDate(-6) },
    { id: uid(), fromId: e.sofia, toId: e.liam, badge: "Team Player", message: "Jumped in to help close out three reqs during a busy sprint.", date: offsetDate(-3) },
    { id: uid(), fromId: e.ava, toId: e.grace, badge: "Customer First", message: "Turned around a tough renewal conversation into our biggest logo this year.", date: offsetDate(-15) },
    { id: uid(), fromId: e.olivia, toId: e.ben, badge: "Above & Beyond", message: "Hit the newsletter growth target while covering two open reqs.", date: offsetDate(-8) },
    { id: uid(), fromId: e.zara, toId: e.raj, badge: "Team Player", message: "Stepped in to close the books while I was out — flawless handoff.", date: offsetDate(-20) },
  ];

  const enpsQ = { id: uid(), text: "How likely are you to recommend working here to a friend or colleague?", kind: "scale10" };
  const pulseQ = { id: uid(), text: "How satisfied are you with your work this month?", kind: "scale5" };
  const surveys = [
    { id: uid(), title: "Q2 eNPS Pulse", type: "eNPS", questions: [enpsQ], status: "Active", responses: [
      { id: uid(), employeeId: e.priya, answers: { [enpsQ.id]: 9 }, date: offsetDate(-5) },
      { id: uid(), employeeId: e.tomas, answers: { [enpsQ.id]: 7 }, date: offsetDate(-5) },
      { id: uid(), employeeId: e.daniel, answers: { [enpsQ.id]: 5 }, date: offsetDate(-4) },
      { id: uid(), employeeId: e.liam, answers: { [enpsQ.id]: 10 }, date: offsetDate(-3) },
      { id: uid(), employeeId: e.olivia, answers: { [enpsQ.id]: 8 }, date: offsetDate(-3) },
      { id: uid(), employeeId: e.zara, answers: { [enpsQ.id]: 9 }, date: offsetDate(-2) },
    ] },
    { id: uid(), title: "August Pulse Check", type: "Pulse", questions: [pulseQ], status: "Closed", responses: [
      { id: uid(), employeeId: e.marcus, answers: { [pulseQ.id]: 4 }, date: offsetDate(-12) },
      { id: uid(), employeeId: e.grace, answers: { [pulseQ.id]: 5 }, date: offsetDate(-12) },
      { id: uid(), employeeId: e.sofia, answers: { [pulseQ.id]: 4 }, date: offsetDate(-11) },
      { id: uid(), employeeId: e.ben, answers: { [pulseQ.id]: 3 }, date: offsetDate(-11) },
    ] },
    { id: uid(), title: "Remote Work Preferences", type: "Custom", status: "Draft", questions: [{ id: uid(), text: "How many days a week would you like to work from the office?", kind: "text" }, { id: uid(), text: "Rate your satisfaction with current flexibility", kind: "scale5" }], responses: [] },
  ];

  const polls = [
    { id: uid(), question: "Preferred team offsite location?", status: "Open", createdDate: offsetDate(-4), options: [
      { id: uid(), label: "Mountains", voters: [e.priya, e.tomas, e.marcus] },
      { id: uid(), label: "Beach", voters: [e.grace, e.daniel] },
      { id: uid(), label: "City retreat", voters: [e.sofia] },
    ] },
    { id: uid(), question: "Best day for the monthly all-hands?", status: "Closed", createdDate: offsetDate(-25), options: [
      { id: uid(), label: "Monday", voters: [e.olivia] },
      { id: uid(), label: "Wednesday", voters: [e.marcus, e.zara, e.ben, e.chloe] },
      { id: uid(), label: "Friday", voters: [e.raj, e.daniel] },
    ] },
  ];

  const tickets = [
    { id: uid(), employeeId: e.tomas, category: "IT & Systems", subject: "VPN keeps dropping", description: "VPN disconnects every ~20 minutes since the update.", priority: "High", status: "In Progress", confidential: false, createdAt: new Date(Date.now() - 2 * 86400000).toISOString(), assignedTo: "IT Team", escalatedTo: "", escalatedDate: "", resolutionNotes: "", resolvedDate: "", comments: [{ id: uid(), author: "IT Team", text: "Investigating — looks like a client version mismatch.", date: offsetDate(-1) }] },
    { id: uid(), employeeId: e.daniel, category: "Payroll", subject: "Question about TDS deduction", description: "My TDS deduction looks higher than last month's payslip.", priority: "Medium", status: "Resolved", confidential: false, createdAt: new Date(Date.now() - 6 * 86400000).toISOString(), assignedTo: "Neha Kapoor", escalatedTo: "", escalatedDate: "", resolutionNotes: "Confirmed correct — bonus payout pushed you into a higher withholding this cycle.", resolvedDate: new Date(Date.now() - 4 * 86400000).toISOString(), comments: [{ id: uid(), author: "Sofia", text: "Checked with payroll — this is expected given the bonus.", date: offsetDate(-5) }] },
    { id: uid(), employeeId: e.noah, category: "Grievance", subject: "Workplace concern", description: "Would like to discuss a scheduling conflict with my manager privately.", priority: "High", status: "Escalated", confidential: true, createdAt: new Date(Date.now() - 3 * 86400000).toISOString(), assignedTo: "", escalatedTo: "Neha Kapoor (HR Manager)", escalatedDate: offsetDate(-1), resolutionNotes: "", resolvedDate: "", comments: [] },
    { id: uid(), employeeId: e.liam, category: "Benefits", subject: "Enrolling in dental plan", description: "How do I add dental coverage mid-year?", priority: "Low", status: "Open", confidential: false, createdAt: new Date().toISOString(), assignedTo: "", escalatedTo: "", escalatedDate: "", resolutionNotes: "", resolvedDate: "", comments: [] },
    { id: uid(), employeeId: e.ben, category: "HR Policy", subject: "Remote work policy clarification", description: "Can I work from another state for two weeks this summer?", priority: "Low", status: "Closed", confidential: false, createdAt: new Date(Date.now() - 9 * 86400000).toISOString(), assignedTo: "Neha Kapoor", escalatedTo: "", escalatedDate: "", resolutionNotes: "Approved up to 14 days per the remote-work policy; confirmed in writing.", resolvedDate: new Date(Date.now() - 7 * 86400000).toISOString(), comments: [{ id: uid(), author: "Sofia", text: "Confirmed with policy doc section 4.2 — you're good to go.", date: offsetDate(-8) }] },
    { id: uid(), employeeId: e.zara, category: "Facilities", subject: "AC not working in Finance bay", description: "The AC vent above our desks has been out for two days.", priority: "Medium", status: "In Progress", confidential: false, createdAt: new Date(Date.now() - 1 * 86400000).toISOString(), assignedTo: "Facilities Team", escalatedTo: "", escalatedDate: "", resolutionNotes: "", resolvedDate: "", comments: [] },
    { id: uid(), employeeId: e.raj, category: "Other", subject: "Parking permit renewal", description: "My annual parking permit expires this month, how do I renew?", priority: "Low", status: "Open", confidential: false, createdAt: new Date().toISOString(), assignedTo: "", escalatedTo: "", escalatedDate: "", resolutionNotes: "", resolvedDate: "", comments: [] },
  ];

  const expenseClaims = [
    { id: uid(), employeeId: e.grace, category: "Travel", amount: 420, description: "Flight for client visit — Denver", date: offsetDate(-8), status: "Approved", receiptNote: "" },
    { id: uid(), employeeId: e.priya, category: "Training", amount: 199, description: "Conference ticket — SysConf 2026", date: offsetDate(-15), status: "Approved", receiptNote: "" },
    { id: uid(), employeeId: e.tomas, category: "Meals", amount: 38, description: "Team lunch — sprint retro", date: offsetDate(-2), status: "Pending", receiptNote: "" },
    { id: uid(), employeeId: e.olivia, category: "Office Supplies", amount: 145, description: "Trade show booth materials", date: offsetDate(-18), status: "Approved", receiptNote: "" },
    { id: uid(), employeeId: e.ben, category: "Client Entertainment", amount: 610, description: "Dinner with influencer partners", date: offsetDate(-6), status: "Rejected", receiptNote: "Exceeds per-event entertainment cap; resubmit with prior approval." },
    { id: uid(), employeeId: e.zara, category: "Training", amount: 350, description: "CPA continuing education course", date: offsetDate(-25), status: "Approved", receiptNote: "" },
  ];

  const exits = [
    {
      id: uid(), employeeId: e.noah, resignationDate: offsetDate(-5), lastWorkingDay: offsetDate(25),
      reason: "Relocating out of state", reasonType: "Voluntary", status: "Notice Period",
      clearance: { it: false, finance: false, hr: true, manager: false, notes: "HR exit checklist walkthrough completed." },
      assets: [{ id: uid(), name: "Laptop — MacBook Air", returned: false }, { id: uid(), name: "Access badge", returned: false }],
      exitInterview: { conducted: false, date: "", feedback: "", rating: 0 },
      fnf: { status: "Pending", amount: "", notes: "" }, relievingIssued: false, experienceIssued: false, rehireEligible: true,
    },
    {
      id: uid(), employeeId: e.emma, resignationDate: offsetDate(-55), lastWorkingDay: offsetDate(-30),
      reason: "Accepted an offer closer to family", reasonType: "Voluntary", status: "Completed",
      clearance: { it: true, finance: true, hr: true, manager: true, notes: "All clear." },
      assets: [{ id: uid(), name: "Laptop — MacBook Pro", returned: true }, { id: uid(), name: "Access badge", returned: true }, { id: uid(), name: "Monitor", returned: true }],
      exitInterview: { conducted: true, date: offsetDate(-32), feedback: "Positive experience overall; would have liked more design-team headcount.", rating: 4 },
      fnf: { status: "Processed", amount: 2270, notes: "Auto-computed from leave encashment, reimbursements, and loan recovery." },
      relievingIssued: true, experienceIssued: true, rehireEligible: true,
    },
    {
      id: uid(), employeeId: e.victor, resignationDate: offsetDate(-65), lastWorkingDay: offsetDate(-60),
      reason: "Performance did not meet role expectations after PIP", reasonType: "Involuntary", status: "Completed",
      clearance: { it: true, finance: true, hr: true, manager: true, notes: "Standard involuntary-exit checklist completed." },
      assets: [{ id: uid(), name: "Laptop — Dell Latitude", returned: true }, { id: uid(), name: "Access badge", returned: true }],
      exitInterview: { conducted: true, date: offsetDate(-61), feedback: "Felt targets were unrealistic given territory changes mid-quarter.", rating: 2 },
      fnf: { status: "Paid", amount: 1180, notes: "Final settlement paid, no outstanding loan balance." },
      relievingIssued: true, experienceIssued: false, rehireEligible: false,
    },
  ];

  const salaryRecs = [
    { id: uid(), employeeId: e.tomas, managerId: e.marcus, currentSalary: 118000, recommendedSalary: 128000, justification: "Stepped up significantly on the billing service launch.", status: "Pending", date: offsetDate(-3) },
    { id: uid(), employeeId: e.daniel, managerId: e.grace, currentSalary: 95000, recommendedSalary: 98000, justification: "Cost-of-living adjustment.", status: "Approved", date: offsetDate(-90) },
    { id: uid(), employeeId: e.ben, managerId: e.olivia, currentSalary: 71000, recommendedSalary: 84000, justification: "Requesting early promotion band adjustment.", status: "Declined", date: offsetDate(-14) },
    { id: uid(), employeeId: e.chloe, managerId: e.marcus, currentSalary: 104000, recommendedSalary: 112000, justification: "Took on release-quality ownership across two squads.", status: "Pending", date: offsetDate(-1) },
  ];

  const loans = [
    { id: uid(), employeeId: e.liam, type: "Advance", principal: 3000, emiAmount: 300, remainingBalance: 1800, purpose: "Relocation advance", issuedDate: offsetDate(-120), status: "Active" },
    { id: uid(), employeeId: e.daniel, type: "Loan", principal: 1500, emiAmount: 500, remainingBalance: 0, purpose: "Laptop purchase", issuedDate: offsetDate(-200), status: "Closed" },
    { id: uid(), employeeId: e.raj, type: "Advance", principal: 2000, emiAmount: 400, remainingBalance: 2000, purpose: "Medical expense advance", issuedDate: offsetDate(-15), status: "Active" },
  ];

  const lastMonth = offsetDate(-30).slice(0, 7);
  const thisMonth = offsetDate(0).slice(0, 7);
  const challans = [
    { id: uid(), type: "PF", month: lastMonth, dueDate: `${addMonths(lastMonth, 1)}-15`, amount: 18400, status: "Paid", challanNumber: "PF-TRRN-88213904", filedDate: offsetDate(-18), notes: "" },
    { id: uid(), type: "ESI", month: lastMonth, dueDate: `${addMonths(lastMonth, 1)}-15`, amount: 4120, status: "Paid", challanNumber: "ESI-77213-2026", filedDate: offsetDate(-18), notes: "" },
    { id: uid(), type: "PT", month: lastMonth, dueDate: `${lastMonth}-20`, amount: 1800, status: "Paid", challanNumber: "PT-STATE-55210", filedDate: offsetDate(-28), notes: "" },
    { id: uid(), type: "TDS", month: lastMonth, dueDate: `${addMonths(lastMonth, 1)}-07`, amount: 21600, status: "Paid", challanNumber: "ITNS281-90021144", filedDate: offsetDate(-25), notes: "" },
    { id: uid(), type: "PF", month: thisMonth, dueDate: `${addMonths(thisMonth, 1)}-15`, amount: 18900, status: "Pending", challanNumber: "", filedDate: "", notes: "" },
    { id: uid(), type: "TDS", month: thisMonth, dueDate: `${addMonths(thisMonth, 1)}-07`, amount: 22100, status: "Pending", challanNumber: "", filedDate: "", notes: "" },
    { id: uid(), type: "PT", month: thisMonth, dueDate: `${thisMonth}-20`, amount: 1800, status: "Filed", challanNumber: "PT-STATE-55298", filedDate: offsetDate(-1), notes: "Awaiting bank confirmation." },
  ];

  const gratuityPayouts = [
    { id: uid(), employeeId: e.emma, yearsOfService: 5, lastDrawnBasic: Math.round((132000 / 12) * 0.4), amount: 12692, status: "Paid", paidDate: offsetDate(-28), notes: "Included in F&F settlement." },
  ];

  const bonusRecords = [
    { id: uid(), employeeId: e.tomas, financialYear: "FY2025-26", basicAnnual: ctcBreakup(118000).basic * 12, bonusPct: 8.33, bonusAmount: Math.round(ctcBreakup(118000).basic * 12 * 0.0833), status: "Provisioned", paidDate: "" },
    { id: uid(), employeeId: e.daniel, financialYear: "FY2025-26", basicAnnual: ctcBreakup(98000).basic * 12, bonusPct: 8.33, bonusAmount: Math.round(ctcBreakup(98000).basic * 12 * 0.0833), status: "Provisioned", paidDate: "" },
    { id: uid(), employeeId: e.noah, financialYear: "FY2025-26", basicAnnual: ctcBreakup(76000).basic * 12, bonusPct: 8.33, bonusAmount: Math.round(ctcBreakup(76000).basic * 12 * 0.0833), status: "Paid", paidDate: offsetDate(-60) },
    { id: uid(), employeeId: e.ben, financialYear: "FY2025-26", basicAnnual: ctcBreakup(71000).basic * 12, bonusPct: 8.33, bonusAmount: Math.round(ctcBreakup(71000).basic * 12 * 0.0833), status: "Paid", paidDate: offsetDate(-60) },
  ];

  const courses = [
    { id: "course-1", title: "Workplace Harassment Prevention", category: "Compliance", description: "Annual mandatory training on maintaining a respectful, harassment-free workplace.", mandatory: true, durationHours: 1, provider: "Fastinfo L&D", passingScore: 80, quiz: [
      { id: uid(), question: "Who should you report a harassment concern to?", options: ["Any manager or HR", "Only your direct manager", "No one, handle it yourself", "Post about it publicly"], correctIndex: 0 },
      { id: uid(), question: "Retaliation against someone who files a good-faith complaint is:", options: ["Acceptable if subtle", "Prohibited", "Only prohibited for managers", "Allowed after 30 days"], correctIndex: 1 },
      { id: uid(), question: "Harassment training is required:", options: ["Only for new hires", "Annually for all employees", "Only for managers", "Never"], correctIndex: 1 },
    ] },
    { id: "course-2", title: "Information Security Basics", category: "Compliance", description: "Password hygiene, phishing awareness, and data handling essentials.", mandatory: true, durationHours: 1.5, provider: "Fastinfo L&D", passingScore: 70, quiz: [
      { id: uid(), question: "What should you do with a suspicious email attachment?", options: ["Open it to check", "Report it, don't open it", "Forward it to a friend", "Ignore it silently"], correctIndex: 1 },
      { id: uid(), question: "A strong password should:", options: ["Be reused everywhere", "Be short and memorable", "Be unique and use a password manager", "Be written on a sticky note"], correctIndex: 2 },
      { id: uid(), question: "Customer data should be shared:", options: ["Freely within the team chat", "Only via approved, access-controlled systems", "Over personal email if urgent", "On public drives for convenience"], correctIndex: 1 },
    ] },
    { id: "course-3", title: "Effective Feedback & Coaching", category: "Management", description: "Practical frameworks for giving actionable feedback and coaching direct reports.", mandatory: false, durationHours: 2, provider: "LeadWell Institute", passingScore: 70, quiz: [
      { id: uid(), question: "The SBI feedback model stands for:", options: ["Situation-Behavior-Impact", "Speed-Balance-Insight", "Strategy-Build-Improve", "Structure-Belief-Intent"], correctIndex: 0 },
      { id: uid(), question: "Feedback is most effective when it is:", options: ["Vague and general", "Timely and specific", "Saved for the annual review", "Delivered only in writing"], correctIndex: 1 },
    ] },
    { id: "course-4", title: "Advanced React Patterns", category: "Engineering", description: "Deep dive into composition patterns, performance, and state architecture.", mandatory: false, durationHours: 4, provider: "Frontend Masters", passingScore: 0, quiz: [] },
    { id: "course-5", title: "Sales Negotiation Fundamentals", category: "Sales", description: "Core negotiation tactics for closing enterprise deals.", mandatory: false, durationHours: 3, provider: "RevGrowth Academy", passingScore: 70, quiz: [
      { id: uid(), question: "Anchoring in a negotiation means:", options: ["Waiting for the other side to open", "Setting the first reference point", "Refusing to negotiate", "Always accepting the first offer"], correctIndex: 1 },
      { id: uid(), question: "A win-win outcome typically requires:", options: ["One side losing", "Understanding the other party's real interests", "Rushing to close", "Avoiding any concessions"], correctIndex: 1 },
    ] },
  ];

  const enrollments = [
    { id: uid(), employeeId: e.priya, courseId: "course-2", status: "Completed", progressPct: 100, quizScore: 100, quizAttempts: 1, enrolledDate: offsetDate(-40), completedDate: offsetDate(-35), certificateIssued: true },
    { id: uid(), employeeId: e.tomas, courseId: "course-1", status: "In Progress", progressPct: 60, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-10), completedDate: "", certificateIssued: false },
    { id: uid(), employeeId: e.marcus, courseId: "course-4", status: "Completed", progressPct: 100, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-50), completedDate: offsetDate(-20), certificateIssued: true },
    { id: uid(), employeeId: e.daniel, courseId: "course-5", status: "Completed", progressPct: 100, quizScore: 90, quizAttempts: 1, enrolledDate: offsetDate(-30), completedDate: offsetDate(-22), certificateIssued: true },
    { id: uid(), employeeId: e.grace, courseId: "course-3", status: "In Progress", progressPct: 40, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-8), completedDate: "", certificateIssued: false },
    { id: uid(), employeeId: e.sofia, courseId: "course-1", status: "Completed", progressPct: 100, quizScore: 90, quizAttempts: 1, enrolledDate: offsetDate(-45), completedDate: offsetDate(-40), certificateIssued: true },
    { id: uid(), employeeId: e.liam, courseId: "course-1", status: "Not Started", progressPct: 0, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-2), completedDate: "", certificateIssued: false },
    { id: uid(), employeeId: e.noah, courseId: "course-2", status: "Not Started", progressPct: 0, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-2), completedDate: "", certificateIssued: false },
    { id: uid(), employeeId: e.olivia, courseId: "course-3", status: "Completed", progressPct: 100, quizScore: 85, quizAttempts: 1, enrolledDate: offsetDate(-60), completedDate: offsetDate(-52), certificateIssued: true },
    { id: uid(), employeeId: e.chloe, courseId: "course-4", status: "In Progress", progressPct: 20, quizScore: null, quizAttempts: 0, enrolledDate: offsetDate(-5), completedDate: "", certificateIssued: false },
  ];

  const skills = [
    { id: "sk-js", name: "JavaScript / TypeScript", category: "Engineering" },
    { id: "sk-sys", name: "System Design", category: "Engineering" },
    { id: "sk-sql", name: "SQL & Data Modeling", category: "Engineering" },
    { id: "sk-nego", name: "Negotiation", category: "Sales" },
    { id: "sk-lead", name: "People Leadership", category: "Management" },
    { id: "sk-fin", name: "Financial Modeling", category: "Finance" },
  ];

  const employeeSkills = [
    { id: uid(), employeeId: e.priya, skillId: "sk-js", level: 5 }, { id: uid(), employeeId: e.priya, skillId: "sk-sys", level: 5 }, { id: uid(), employeeId: e.priya, skillId: "sk-sql", level: 4 },
    { id: uid(), employeeId: e.tomas, skillId: "sk-js", level: 3 }, { id: uid(), employeeId: e.tomas, skillId: "sk-sys", level: 2 }, { id: uid(), employeeId: e.tomas, skillId: "sk-sql", level: 3 },
    { id: uid(), employeeId: e.marcus, skillId: "sk-js", level: 4 }, { id: uid(), employeeId: e.marcus, skillId: "sk-sys", level: 5 }, { id: uid(), employeeId: e.marcus, skillId: "sk-lead", level: 4 },
    { id: uid(), employeeId: e.chloe, skillId: "sk-js", level: 3 }, { id: uid(), employeeId: e.chloe, skillId: "sk-sql", level: 2 },
    { id: uid(), employeeId: e.daniel, skillId: "sk-nego", level: 3 },
    { id: uid(), employeeId: e.grace, skillId: "sk-nego", level: 5 }, { id: uid(), employeeId: e.grace, skillId: "sk-lead", level: 4 },
    { id: uid(), employeeId: e.zara, skillId: "sk-fin", level: 5 },
    { id: uid(), employeeId: e.raj, skillId: "sk-fin", level: 3 },
    { id: uid(), employeeId: e.sofia, skillId: "sk-lead", level: 4 },
    { id: uid(), employeeId: e.olivia, skillId: "sk-lead", level: 3 },
  ];

  return {
    employees, leave, attendance, jobs, applicants, reviews, payroll,
    onboarding, onboardingTemplates, hrDocuments, requisitions, workforcePlans,
    announcements, recognitions, surveys, polls, tickets,
    expenseClaims, exits, salaryRecs, loans,
    challans, gratuityPayouts, bonusRecords, courses, enrollments, skills, employeeSkills,
  };
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("dashboard");
  const [role, setRole] = useState("Admin"); // Admin | Employee (view filter only, not real security)

  const [employees, setEmployees] = useState([]);
  const [leave, setLeave] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [onboarding, setOnboarding] = useState([]);
  const [onboardingTemplates, setOnboardingTemplates] = useState([]);
  const [hrDocuments, setHrDocuments] = useState([]);
  const [requisitions, setRequisitions] = useState([]);
  const [workforcePlans, setWorkforcePlans] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [recognitions, setRecognitions] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [polls, setPolls] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [expenseClaims, setExpenseClaims] = useState([]);
  const [exits, setExits] = useState([]);
  const [salaryRecs, setSalaryRecs] = useState([]);
  const [loans, setLoans] = useState([]);
  const [challans, setChallans] = useState([]);
  const [gratuityPayouts, setGratuityPayouts] = useState([]);
  const [bonusRecords, setBonusRecords] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [skills, setSkills] = useState([]);
  const [employeeSkills, setEmployeeSkills] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [leavePolicies, setLeavePolicies] = useState([]);
  const [leaveBalances, setLeaveBalances] = useState([]);
  const [expensePolicies, setExpensePolicies] = useState([]);
  const [expenseAdvances, setExpenseAdvances] = useState([]);
  const [assets, setAssets] = useState([]);

  const [viewingAs, setViewingAs] = useState(""); // employee id, for "Employee" role view

  useEffect(() => {
    (async () => {
      const [e, l, a, j, ap, r, p, ob, obt, hd, req, wp, an, rc, sv, pl, tk, ec, ex, sr, ln, ch, gp, br, co, en, sk, es, hol, lp, lb, ep, ea, ast] = await Promise.all([
        loadList(KEYS.employees), loadList(KEYS.leave), loadList(KEYS.attendance),
        loadList(KEYS.jobs), loadList(KEYS.applicants), loadList(KEYS.reviews), loadList(KEYS.payroll),
        loadList(KEYS.onboarding), loadList(KEYS.onboardingTemplates), loadList(KEYS.hrDocuments),
        loadList(KEYS.requisitions), loadList(KEYS.workforcePlans),
        loadList(KEYS.announcements), loadList(KEYS.recognitions), loadList(KEYS.surveys),
        loadList(KEYS.polls), loadList(KEYS.tickets),
        loadList(KEYS.expenseClaims), loadList(KEYS.exits), loadList(KEYS.salaryRecs), loadList(KEYS.loans),
        loadList(KEYS.challans), loadList(KEYS.gratuityPayouts), loadList(KEYS.bonusRecords),
        loadList(KEYS.courses), loadList(KEYS.enrollments), loadList(KEYS.skills), loadList(KEYS.employeeSkills),
        loadList(KEYS.holidays), loadList(KEYS.leavePolicies), loadList(KEYS.leaveBalances),
        loadList(KEYS.expensePolicies), loadList(KEYS.expenseAdvances), loadList(KEYS.assets),
      ]);
      setEmployees(e); setLeave(l); setAttendance(a); setJobs(j);
      setApplicants(ap); setReviews(r); setPayroll(p);
      setOnboarding(ob); setOnboardingTemplates(obt); setHrDocuments(hd);
      setRequisitions(req); setWorkforcePlans(wp);
      setAnnouncements(an); setRecognitions(rc); setSurveys(sv); setPolls(pl); setTickets(tk);
      setExpenseClaims(ec); setExits(ex); setSalaryRecs(sr); setLoans(ln);
      setChallans(ch); setGratuityPayouts(gp); setBonusRecords(br);
      setCourses(co); setEnrollments(en); setSkills(sk); setEmployeeSkills(es);
      setHolidays(hol); setLeavePolicies(lp); setLeaveBalances(lb);
      setExpensePolicies(ep); setExpenseAdvances(ea); setAssets(ast);
      if (e.length) setViewingAs(e[0].id);
      setLoading(false);
    })();
  }, []);

  // persist helpers bound to each collection
  const persist = {
    employees: async (next) => { setEmployees(next); await saveList(KEYS.employees, next); },
    leave: async (next) => { setLeave(next); await saveList(KEYS.leave, next); },
    attendance: async (next) => { setAttendance(next); await saveList(KEYS.attendance, next); },
    jobs: async (next) => { setJobs(next); await saveList(KEYS.jobs, next); },
    applicants: async (next) => { setApplicants(next); await saveList(KEYS.applicants, next); },
    reviews: async (next) => { setReviews(next); await saveList(KEYS.reviews, next); },
    payroll: async (next) => { setPayroll(next); await saveList(KEYS.payroll, next); },
    onboarding: async (next) => { setOnboarding(next); await saveList(KEYS.onboarding, next); },
    onboardingTemplates: async (next) => { setOnboardingTemplates(next); await saveList(KEYS.onboardingTemplates, next); },
    hrDocuments: async (next) => { setHrDocuments(next); await saveList(KEYS.hrDocuments, next); },
    requisitions: async (next) => { setRequisitions(next); await saveList(KEYS.requisitions, next); },
    workforcePlans: async (next) => { setWorkforcePlans(next); await saveList(KEYS.workforcePlans, next); },
    announcements: async (next) => { setAnnouncements(next); await saveList(KEYS.announcements, next); },
    recognitions: async (next) => { setRecognitions(next); await saveList(KEYS.recognitions, next); },
    surveys: async (next) => { setSurveys(next); await saveList(KEYS.surveys, next); },
    polls: async (next) => { setPolls(next); await saveList(KEYS.polls, next); },
    tickets: async (next) => { setTickets(next); await saveList(KEYS.tickets, next); },
    expenseClaims: async (next) => { setExpenseClaims(next); await saveList(KEYS.expenseClaims, next); },
    exits: async (next) => { setExits(next); await saveList(KEYS.exits, next); },
    salaryRecs: async (next) => { setSalaryRecs(next); await saveList(KEYS.salaryRecs, next); },
    loans: async (next) => { setLoans(next); await saveList(KEYS.loans, next); },
    challans: async (next) => { setChallans(next); await saveList(KEYS.challans, next); },
    gratuityPayouts: async (next) => { setGratuityPayouts(next); await saveList(KEYS.gratuityPayouts, next); },
    bonusRecords: async (next) => { setBonusRecords(next); await saveList(KEYS.bonusRecords, next); },
    courses: async (next) => { setCourses(next); await saveList(KEYS.courses, next); },
    enrollments: async (next) => { setEnrollments(next); await saveList(KEYS.enrollments, next); },
    skills: async (next) => { setSkills(next); await saveList(KEYS.skills, next); },
    employeeSkills: async (next) => { setEmployeeSkills(next); await saveList(KEYS.employeeSkills, next); },
    holidays: async (next) => { setHolidays(next); await saveList(KEYS.holidays, next); },
    leavePolicies: async (next) => { setLeavePolicies(next); await saveList(KEYS.leavePolicies, next); },
    leaveBalances: async (next) => { setLeaveBalances(next); await saveList(KEYS.leaveBalances, next); },
    expensePolicies: async (next) => { setExpensePolicies(next); await saveList(KEYS.expensePolicies, next); },
    expenseAdvances: async (next) => { setExpenseAdvances(next); await saveList(KEYS.expenseAdvances, next); },
    assets: async (next) => { setAssets(next); await saveList(KEYS.assets, next); },
  };

  const empName = (id) => employees.find((e) => e.id === id)?.name || "—";
  const empById = (id) => employees.find((e) => e.id === id);

  const [seeding, setSeeding] = useState(false);
  async function loadSampleData() {
    if (employees.length > 0) {
      const ok = window.confirm("This adds sample records across every module (employees, leave, payroll, recruitment, performance, and more) alongside anything already here. Continue?");
      if (!ok) return;
    }
    setSeeding(true);
    const sample = buildSampleData();
    await Promise.all([
      persist.employees([...sample.employees, ...employees]),
      persist.leave([...sample.leave, ...leave]),
      persist.attendance([...sample.attendance, ...attendance]),
      persist.jobs([...sample.jobs, ...jobs]),
      persist.applicants([...sample.applicants, ...applicants]),
      persist.reviews([...sample.reviews, ...reviews]),
      persist.payroll([...sample.payroll, ...payroll]),
      persist.onboarding([...sample.onboarding, ...onboarding]),
      persist.onboardingTemplates([...sample.onboardingTemplates, ...onboardingTemplates]),
      persist.hrDocuments([...sample.hrDocuments, ...hrDocuments]),
      persist.requisitions([...sample.requisitions, ...requisitions]),
      persist.workforcePlans([...sample.workforcePlans, ...workforcePlans]),
      persist.announcements([...sample.announcements, ...announcements]),
      persist.recognitions([...sample.recognitions, ...recognitions]),
      persist.surveys([...sample.surveys, ...surveys]),
      persist.polls([...sample.polls, ...polls]),
      persist.tickets([...sample.tickets, ...tickets]),
      persist.expenseClaims([...sample.expenseClaims, ...expenseClaims]),
      persist.exits([...sample.exits, ...exits]),
      persist.salaryRecs([...sample.salaryRecs, ...salaryRecs]),
      persist.loans([...sample.loans, ...loans]),
      persist.challans([...sample.challans, ...challans]),
      persist.gratuityPayouts([...sample.gratuityPayouts, ...gratuityPayouts]),
      persist.bonusRecords([...sample.bonusRecords, ...bonusRecords]),
      persist.courses([...sample.courses, ...courses]),
      persist.enrollments([...sample.enrollments, ...enrollments]),
      persist.skills([...sample.skills, ...skills]),
      persist.employeeSkills([...sample.employeeSkills, ...employeeSkills]),
    ]);
    setViewingAs(sample.employees[0].id);
    setSeeding(false);
  }

  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "employees", label: "Employees", icon: Users },
    { id: "leave", label: "Leave", icon: CalendarDays },
    { id: "attendance", label: "Attendance", icon: Clock },
    { id: "recruitment", label: "Recruitment", icon: Briefcase },
    { id: "airecruitment", label: "AI Recruitment", icon: Wand2 },
    { id: "onboarding", label: "Onboarding", icon: UserPlus },
    { id: "performance", label: "Performance", icon: Award },
    { id: "payroll", label: "Payroll", icon: DollarSign },
    { id: "compliance", label: "Statutory Compliance", icon: Landmark },
    { id: "expenses", label: "Expense Management", icon: Wallet },
    { id: "assets", label: "Asset Management", icon: Monitor },
    { id: "documents", label: "HR Documents", icon: FileText },
    { id: "workforce", label: "Workforce Planning", icon: Building2 },
    { id: "engagement", label: "Engagement", icon: Megaphone },
    { id: "helpdesk", label: "Helpdesk", icon: LifeBuoy },
    { id: "lms", label: "Learning (LMS)", icon: GraduationCap },
    { id: "ess", label: "Employee Self-Service", icon: UserPlus },
    { id: "mss", label: "Manager Self-Service", icon: Users },
    { id: "exit", label: "Exit Management", icon: LogOutIcon },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  if (loading) {
    return (
      <div className="pl-root flex items-center justify-center" style={{ minHeight: 400 }}>
        <style>{STYLES}</style>
        <p className="pl-mono text-sm" style={{ color: "var(--steel)" }}>Loading Fastinfo HR Management System…</p>
      </div>
    );
  }

  return (
    <div className="pl-root flex" style={{ minHeight: "100vh" }}>
      <style>{STYLES}</style>

      {/* Sidebar */}
      <aside style={{ width: 220, background: "linear-gradient(180deg, var(--ink) 0%, var(--ink-deep) 100%)", color: "#fff" }} className="flex-shrink-0 flex flex-col py-5 px-3">
        <div className="px-3 mb-6 flex items-center gap-2.5">
          <div className="pl-logo-mark"><span>Fi</span></div>
          <div>
            <p className="pl-display font-bold text-[15px] leading-tight" style={{ color: "#fff" }}>Fastinfo</p>
            <p className="pl-mono text-[9.5px] mt-0.5" style={{ color: "#8FA5D6", letterSpacing: "0.04em" }}>HR MANAGEMENT SYSTEM</p>
          </div>
        </div>
        <nav className="flex flex-col gap-0.5">
          {nav.map((n) => (
            <div
              key={n.id}
              tabIndex={0}
              className={`pl-navitem ${tab === n.id ? "active" : ""}`}
              onClick={() => setTab(n.id)}
              onKeyDown={(e) => e.key === "Enter" && setTab(n.id)}
            >
              <n.icon size={15} strokeWidth={1.75} />
              {n.label}
            </div>
          ))}
        </nav>
        <div className="mt-auto px-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <p className="pl-label" style={{ color: "#8FA5D6" }}>Viewing as</p>
          <select
            className="pl-input pl-mono"
            style={{ background: "rgba(255,255,255,0.06)", color: "#fff", borderColor: "rgba(255,255,255,0.15)", fontSize: 12 }}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>Admin</option>
            <option>Employee</option>
          </select>
          <button
            className="pl-btn flex items-center gap-1.5 mt-2.5 w-full justify-center"
            style={{ padding: "8px 10px", fontSize: 11.5, background: "rgba(47,111,237,0.18)", color: "#8FB4FF", border: "1px solid rgba(47,111,237,0.4)" }}
            onClick={loadSampleData}
            disabled={seeding}
          >
            <Database size={12} /> {seeding ? "Loading sample data…" : "Load sample data"}
          </button>
          <p className="text-[10px] mt-1.5 leading-snug" style={{ color: "#6D80A3" }}>
            Populates every module with linked demo records — employees, leave, payroll, recruitment, performance, and more — for a quick end-to-end check.
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 pl-scrollbar" style={{ overflowY: "auto", maxHeight: "100vh" }}>
        <div className="px-8 py-7 max-w-[1100px] mx-auto pl-tab-enter" key={tab}>
          {tab === "dashboard" && (
            <Dashboard
              employees={employees} leave={leave} jobs={jobs} payroll={payroll} attendance={attendance}
              applicants={applicants} tickets={tickets} expenseClaims={expenseClaims} challans={challans}
              announcements={announcements} setTab={setTab} requisitions={requisitions}
            />
          )}
          {tab === "employees" && (
            <EmployeesTab
              employees={employees} setEmployees={persist.employees}
              leave={leave} attendance={attendance} reviews={reviews} payroll={payroll}
            />
          )}
          {tab === "leave" && (
            <LeaveTab
              leave={leave} setLeave={persist.leave} employees={employees} empName={empName} role={role}
              holidays={holidays} setHolidays={persist.holidays}
              leavePolicies={leavePolicies} setLeavePolicies={persist.leavePolicies}
              leaveBalances={leaveBalances} setLeaveBalances={persist.leaveBalances}
            />
          )}
          {tab === "attendance" && (
            <AttendanceTab attendance={attendance} setAttendance={persist.attendance} employees={employees} empName={empName} />
          )}
          {tab === "recruitment" && (
            <RecruitmentTab jobs={jobs} setJobs={persist.jobs} applicants={applicants} setApplicants={persist.applicants} employees={employees} setEmployees={persist.employees} />
          )}
          {tab === "airecruitment" && (
            <AIRecruitmentTab applicants={applicants} setApplicants={persist.applicants} jobs={jobs} />
          )}
          {tab === "onboarding" && (
            <OnboardingTab
              onboarding={onboarding} setOnboarding={persist.onboarding}
              templates={onboardingTemplates} setTemplates={persist.onboardingTemplates}
              employees={employees}
            />
          )}
          {tab === "performance" && (
            <PerformanceTab reviews={reviews} setReviews={persist.reviews} employees={employees} empName={empName} />
          )}
          {tab === "payroll" && (
            <PayrollTab
              payroll={payroll} setPayroll={persist.payroll} employees={employees} empName={empById}
              loans={loans} setLoans={persist.loans}
              expenseClaims={expenseClaims} setExpenseClaims={persist.expenseClaims}
              leave={leave} exits={exits} setExits={persist.exits}
              leavePolicies={leavePolicies} leaveBalances={leaveBalances}
            />
          )}
          {tab === "compliance" && (
            <ComplianceTab
              payroll={payroll} employees={employees} empById={empById}
              challans={challans} setChallans={persist.challans}
              gratuityPayouts={gratuityPayouts} setGratuityPayouts={persist.gratuityPayouts}
              bonusRecords={bonusRecords} setBonusRecords={persist.bonusRecords}
              exits={exits}
            />
          )}
          {tab === "expenses" && (
            <ExpenseManagementTab
              expenseClaims={expenseClaims} setExpenseClaims={persist.expenseClaims}
              expensePolicies={expensePolicies} setExpensePolicies={persist.expensePolicies}
              expenseAdvances={expenseAdvances} setExpenseAdvances={persist.expenseAdvances}
              employees={employees} empById={empById}
            />
          )}
          {tab === "assets" && (
            <AssetManagementTab
              assets={assets} setAssets={persist.assets}
              employees={employees} empById={empById}
            />
          )}
          {tab === "documents" && (
            <HRDocumentsTab
              documents={hrDocuments} setDocuments={persist.hrDocuments}
              employees={employees} empById={empById}
            />
          )}
          {tab === "workforce" && (
            <WorkforcePlanningTab
              plans={workforcePlans} setPlans={persist.workforcePlans}
              requisitions={requisitions} setRequisitions={persist.requisitions}
              employees={employees} payroll={payroll} jobs={jobs} setJobs={persist.jobs}
              applicants={applicants} onboarding={onboarding}
            />
          )}
          {tab === "engagement" && (
            <EngagementTab
              announcements={announcements} setAnnouncements={persist.announcements}
              recognitions={recognitions} setRecognitions={persist.recognitions}
              surveys={surveys} setSurveys={persist.surveys}
              polls={polls} setPolls={persist.polls}
              employees={employees} empById={empById}
            />
          )}
          {tab === "helpdesk" && (
            <HelpdeskTab tickets={tickets} setTickets={persist.tickets} employees={employees} empById={empById} />
          )}
          {tab === "lms" && (
            <LmsTab
              courses={courses} setCourses={persist.courses}
              enrollments={enrollments} setEnrollments={persist.enrollments}
              skills={skills} setSkills={persist.skills}
              employeeSkills={employeeSkills} setEmployeeSkills={persist.employeeSkills}
              employees={employees} empById={empById}
            />
          )}
          {tab === "ess" && (
            <EmployeeSelfServiceTab
              employeeId={viewingAs} setEmployeeId={setViewingAs}
              employees={employees} setEmployees={persist.employees}
              leave={leave} setLeave={persist.leave}
              attendance={attendance} setAttendance={persist.attendance}
              payroll={payroll}
              tickets={tickets} setTickets={persist.tickets}
              expenseClaims={expenseClaims} setExpenseClaims={persist.expenseClaims}
              exits={exits} setExits={persist.exits}
              holidays={holidays} leavePolicies={leavePolicies} leaveBalances={leaveBalances}
            />
          )}
          {tab === "mss" && (
            <ManagerSelfServiceTab
              employees={employees} setEmployees={persist.employees}
              leave={leave} setLeave={persist.leave}
              attendance={attendance} reviews={reviews}
              expenseClaims={expenseClaims} setExpenseClaims={persist.expenseClaims}
              requisitions={requisitions} setRequisitions={persist.requisitions}
              salaryRecs={salaryRecs} setSalaryRecs={persist.salaryRecs}
            />
          )}
          {tab === "exit" && (
            <ExitManagementTab
              exits={exits} setExits={persist.exits}
              employees={employees} setEmployees={persist.employees}
              onboarding={onboarding} empById={empById}
            />
          )}
          {tab === "analytics" && (
            <AnalyticsTab
              employees={employees} leave={leave} attendance={attendance}
              applicants={applicants} reviews={reviews} payroll={payroll}
            />
          )}
        </div>
      </main>
    </div>
  );
}

/* ================= DASHBOARD ================= */

function Dashboard({ employees, leave, jobs, payroll, attendance, applicants, tickets, expenseClaims, challans, announcements, setTab, requisitions = [] }) {
  const active = employees.filter((e) => e.status === "Active").length;
  const onLeave = employees.filter((e) => e.status === "On Leave").length;
  const pendingLeave = leave.filter((l) => l.status === "Pending").length;
  const openJobs = jobs.filter((j) => j.status === "Open").length;
  const pendingPayroll = payroll.filter((p) => p.status === "Pending").length;
  const today = todayISO();
  const todaysClockIns = attendance.filter((a) => a.date === today).length;
  const thisMonthPayroll = payroll.filter((p) => p.month === currentMonth()).reduce((s, p) => s + (p.netPay || 0), 0);

  const heroStats = [
    { label: "Active employees", value: active, icon: Users, tab: "employees", tint: "var(--gold)", tintBg: "var(--gold-bg)" },
    { label: "Open positions", value: openJobs, icon: Briefcase, tab: "recruitment", tint: "var(--ledger)", tintBg: "var(--ledger-bg)" },
    { label: "Pending approvals", value: pendingLeave + expenseClaims.filter((c) => c.status === "Pending").length, icon: AlertCircle, tab: "leave", tint: "var(--rust)", tintBg: "var(--rust-bg)" },
    { label: "Net payroll this month", value: fmtMoney(thisMonthPayroll), icon: DollarSign, tab: "payroll", tint: "var(--gold)", tintBg: "var(--gold-bg)" },
  ];
  const smallStats = [
    { label: "On leave today", value: onLeave, icon: CalendarDays, tab: "employees" },
    { label: "Clocked in today", value: todaysClockIns, icon: Clock, tab: "attendance" },
    { label: "Payroll pending", value: pendingPayroll, icon: Receipt, tab: "payroll" },
  ];

  // Needs attention: pulls actionable items from across modules
  const attentionItems = [];
  if (pendingLeave > 0) attentionItems.push({ label: `${pendingLeave} leave request${pendingLeave > 1 ? "s" : ""} awaiting approval`, tab: "leave", icon: CalendarDays });
  const pendingExpenses = expenseClaims.filter((c) => c.status === "Pending").length;
  if (pendingExpenses > 0) attentionItems.push({ label: `${pendingExpenses} expense claim${pendingExpenses > 1 ? "s" : ""} awaiting approval`, tab: "expenses", icon: Wallet });
  const overdueTickets = tickets.filter((t) => t.status !== "Resolved" && t.status !== "Closed" && new Date() > new Date(new Date(t.createdAt).getTime() + ({ Urgent: 4, High: 24, Medium: 48, Low: 120 }[t.priority] || 48) * 3600000)).length;
  if (overdueTickets > 0) attentionItems.push({ label: `${overdueTickets} helpdesk ticket${overdueTickets > 1 ? "s" : ""} past SLA`, tab: "helpdesk", icon: LifeBuoy });
  const overdueChallans = challans.filter((c) => c.status !== "Paid" && c.dueDate && c.dueDate < today).length;
  if (overdueChallans > 0) attentionItems.push({ label: `${overdueChallans} statutory challan${overdueChallans > 1 ? "s" : ""} overdue`, tab: "compliance", icon: Landmark });
  const allRounds = applicants.flatMap((a) => (a.interviewRounds || []).map((r) => ({ ...r, candidate: a.name })));
  const interviewsToday = allRounds.filter((r) => r.scheduledDate === today && r.status === "Scheduled").length;
  if (interviewsToday > 0) attentionItems.push({ label: `${interviewsToday} interview${interviewsToday > 1 ? "s" : ""} scheduled today`, tab: "recruitment", icon: Briefcase });
  // Rounds that were scheduled but never marked Completed / No-show / Cancelled once
  // their date passed — the "did the interview actually happen?" gap.
  const overdueInterviews = allRounds.filter((r) => isRoundOverdue(r, today)).length;
  if (overdueInterviews > 0) attentionItems.push({ label: `${overdueInterviews} interview${overdueInterviews > 1 ? "s" : ""} overdue — no outcome recorded`, tab: "recruitment", icon: AlertTriangle });
  const overdueRequisitions = requisitions.filter((r) => tatStatusFor(r) === "Overdue").length;
  if (overdueRequisitions > 0) attentionItems.push({ label: `${overdueRequisitions} requisition${overdueRequisitions > 1 ? "s" : ""} past target close date`, tab: "workforce", icon: ClipboardList });

  // Upcoming birthdays & anniversaries (next 14 days)
  const upcoming = [];
  employees.forEach((e) => {
    if (e.birthDate) {
      const occ = nextOccurrence(e.birthDate);
      if (occ && occ.daysAway <= 14) upcoming.push({ type: "Birthday", name: e.name, daysAway: occ.daysAway, icon: Cake });
    }
    if (e.joinDate) {
      const occ = nextOccurrence(e.joinDate);
      if (occ && occ.daysAway <= 14 && occ.years >= 1) upcoming.push({ type: `${occ.years}yr anniversary`, name: e.name, daysAway: occ.daysAway, icon: Gift });
    }
  });
  upcoming.sort((a, b) => a.daysAway - b.daysAway);

  // Attendance trend, last 7 days
  const last7 = Array.from({ length: 7 }, (_, i) => offsetDate(i - 6));
  const attendancePoints = last7.map((d) => attendance.filter((a) => a.date === d).length);

  // Hiring funnel snapshot
  const funnelStages = ["Applied", "Screening", "Interview", "Offer", "Hired"];
  const funnelCounts = funnelStages.map((s) => applicants.filter((a) => a.stage === s).length);

  const recentLeave = [...leave].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 5);
  const pinnedAnnouncement = [...announcements].sort((a, b) => (b.pinned - a.pinned) || (b.date < a.date ? -1 : 1))[0];

  return (
    <div>
      {/* Hero band */}
      <div
        className="p-6 mb-7"
        style={{ background: "linear-gradient(120deg, var(--ink) 0%, var(--ink-deep) 100%)", borderRadius: 6, boxShadow: "0 4px 20px rgba(18,58,115,0.18)" }}
      >
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="pl-mono text-[11px]" style={{ color: "#8FA5D6", letterSpacing: "0.05em" }}>
              {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </p>
            <p className="pl-display font-bold text-[24px] mt-1" style={{ color: "#fff" }}>Welcome back</p>
            <p className="text-[13px] mt-1" style={{ color: "#B7C6E8" }}>Here's what's happening across Fastinfo today.</p>
          </div>
          <div className="pl-logo-mark" style={{ width: 52, height: 52 }}><span style={{ fontSize: 22 }}>Fi</span></div>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-5">
          {heroStats.map((s) => (
            <button
              key={s.label}
              onClick={() => setTab(s.tab)}
              className="pl-btn text-left p-3.5"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 5, cursor: "pointer" }}
            >
              <div className="flex items-center justify-between">
                <div style={{ width: 28, height: 28, borderRadius: 6, background: s.tintBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <s.icon size={14} color={s.tint} strokeWidth={2} />
                </div>
              </div>
              <p className="pl-display font-bold text-[22px] mt-2.5 leading-none" style={{ color: "#fff" }}>{s.value}</p>
              <p className="text-[11.5px] mt-1.5" style={{ color: "#B7C6E8" }}>{s.label}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-7">
        {smallStats.map((s) => (
          <button key={s.label} onClick={() => setTab(s.tab)} className="pl-card text-left p-4 pl-btn" style={{ cursor: "pointer" }}>
            <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
            <p className="pl-display font-bold text-[22px] mt-2 leading-none">{s.value}</p>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-7">
        {/* Needs attention */}
        <div>
          <SectionHeader title="Needs your attention" />
          {attentionItems.length === 0 ? (
            <div className="pl-card p-4 flex items-center gap-2.5">
              <Check size={15} color="var(--ledger)" />
              <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>All caught up — nothing urgent right now.</p>
            </div>
          ) : (
            <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
              {attentionItems.map((item, i) => (
                <button key={i} onClick={() => setTab(item.tab)} className="pl-btn flex items-center justify-between w-full px-4 py-3" style={{ borderColor: "var(--border)" }}>
                  <span className="flex items-center gap-2.5 text-[12.5px]">
                    <item.icon size={14} color="var(--rust)" />
                    {item.label}
                  </span>
                  <ArrowRight size={13} color="var(--steel)" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming + announcement */}
        <div>
          <SectionHeader title="Upcoming" />
          <div className="pl-card p-4">
            {pinnedAnnouncement && (
              <div className="mb-3 pb-3" style={{ borderBottom: "1px solid var(--border)" }}>
                <p className="text-[11px] font-semibold" style={{ color: "var(--gold)" }}>
                  <Megaphone size={11} className="inline mr-1" />{pinnedAnnouncement.pinned ? "PINNED ANNOUNCEMENT" : "LATEST ANNOUNCEMENT"}
                </p>
                <p className="text-[13px] font-medium mt-1">{pinnedAnnouncement.title}</p>
              </div>
            )}
            {upcoming.length === 0 ? (
              <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No birthdays or anniversaries in the next 14 days.</p>
            ) : (
              <div className="space-y-2">
                {upcoming.slice(0, 4).map((u, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[12.5px]"><u.icon size={13} color="var(--gold)" />{u.name} <span style={{ color: "var(--steel)" }}>· {u.type}</span></span>
                    <span className="pl-mono text-[11px]" style={{ color: "var(--steel)" }}>{u.daysAway === 0 ? "Today" : `${u.daysAway}d`}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-7">
        <div>
          <SectionHeader title="Attendance, last 7 days" />
          <div className="pl-card p-4">
            <TrendLine points={attendancePoints} color="var(--gold)" height={70} />
            <div className="flex justify-between mt-1">
              {last7.map((d) => <span key={d} className="pl-mono text-[10px]" style={{ color: "var(--steel)" }}>{d.slice(5)}</span>)}
            </div>
          </div>
        </div>
        <div>
          <SectionHeader title="Hiring pipeline" />
          <div className="pl-card p-4">
            {applicants.length === 0 ? (
              <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No candidates in the pipeline yet.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {funnelStages.map((s, i) => <HBar key={s} label={s} value={funnelCounts[i]} max={Math.max(...funnelCounts, 1)} color="var(--gold)" />)}
              </div>
            )}
          </div>
        </div>
      </div>

      <SectionHeader title="Recent leave activity" />
      {recentLeave.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No leave activity yet" hint="Requests will appear here once employees submit them." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {recentLeave.map((l) => (
            <div key={l.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
              <div>
                <p className="text-[13.5px] font-medium">{l.employeeName}</p>
                <p className="text-[12px]" style={{ color: "var(--steel)" }}>{l.type} · {l.startDate} → {l.endDate} ({l.days}d)</p>
              </div>
              <StatusStamp status={l.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= EMPLOYEES ================= */

function EmployeesTab({ employees, setEmployees, leave, attendance, reviews, payroll }) {
  const [showForm, setShowForm] = useState(false);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(blankEmployee());
  const [view, setView] = useState("cards"); // cards | org
  const [deptFilter, setDeptFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [detailId, setDetailId] = useState(null);

  function nextEmployeeId() {
    const nums = employees
      .map((e) => (e.employeeId || "").match(/(\d+)$/))
      .filter(Boolean)
      .map((m) => parseInt(m[1], 10));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `EMP-${String(next).padStart(4, "0")}`;
  }

  function blankEmployee() {
    return {
      id: uid(), name: "", employeeId: nextEmployeeId(), email: "", department: "", jobTitle: "",
      managerId: "", status: "Active", joinDate: todayISO(), birthDate: "", salary: "",
      customFields: [], documents: [], history: [],
    };
  }

  async function addEmployee(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.employeeId.trim()) return;
    const joined = {
      ...form,
      history: [{ id: uid(), date: form.joinDate || todayISO(), type: "Joined", toDept: form.department, toTitle: form.jobTitle, notes: "Employee record created" }],
    };
    await setEmployees([...employees, joined]);
    setForm(blankEmployee());
    setShowForm(false);
  }

  async function updateStatus(id, status) {
    const isExit = status === "Resigned" || status === "Terminated";
    await setEmployees(employees.map((e) => {
      if (e.id !== id) return e;
      const next = { ...e, status };
      if (isExit && !e.exitDate) next.exitDate = todayISO();
      if (!isExit) next.exitDate = "";
      return next;
    }));
  }

  async function removeEmployee(id) {
    await setEmployees(employees.filter((e) => e.id !== id));
    if (detailId === id) setDetailId(null);
  }

  const departments = [...new Set(employees.map((e) => e.department).filter(Boolean))].sort();

  const filtered = employees.filter((e) => {
    const matchesQuery = (e.name + e.department + e.jobTitle + e.employeeId).toLowerCase().includes(query.toLowerCase());
    const matchesDept = !deptFilter || e.department === deptFilter;
    const matchesStatus = !statusFilter || e.status === statusFilter;
    return matchesQuery && matchesDept && matchesStatus;
  });

  function exportCSV() {
    downloadCSV(
      "employees.csv",
      filtered.map((e) => ({
        employeeId: e.employeeId, name: e.name, email: e.email, department: e.department,
        jobTitle: e.jobTitle, manager: employees.find((m) => m.id === e.managerId)?.name || "",
        status: e.status, joinDate: e.joinDate, annualSalary: e.salary,
      }))
    );
  }

  const detailEmployee = employees.find((e) => e.id === detailId);

  return (
    <div>
      <SectionHeader
        title="Employees"
        subtitle={`${employees.length} on record`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
              {["cards", "org"].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="pl-btn"
                  style={{ padding: "7px 12px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}
                >
                  {v === "cards" ? "Cards" : "Org chart"}
                </button>
              ))}
            </div>
            <button className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={exportCSV} disabled={filtered.length === 0}>Export CSV</button>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
              <Plus size={14} /> Add employee
            </button>
          </div>
        }
      />

      {showForm && (
        <div className="pl-card p-5 mb-6 grid grid-cols-3 gap-3.5">
          <Field label="Full name"><input className="pl-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Employee ID"><input className="pl-input pl-mono" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} placeholder="EMP-0001" required /></Field>
          <Field label="Email"><input type="text" inputMode="email" className="pl-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Department"><input className="pl-input" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></Field>
          <Field label="Job title"><input className="pl-input" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} /></Field>
          <Field label="Manager">
            <select className="pl-input" value={form.managerId} onChange={(e) => setForm({ ...form, managerId: e.target.value })}>
              <option value="">None</option>
              {employees.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </Field>
          <Field label="Join date"><input type="date" className="pl-input" value={form.joinDate} onChange={(e) => setForm({ ...form, joinDate: e.target.value })} /></Field>
          <Field label="Birth date (optional)"><input type="date" className="pl-input" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} /></Field>
          <Field label="Annual salary (₹)"><input type="number" min="0" className="pl-input" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} /></Field>
          <div className="flex items-end gap-2">
            <button type="button" onClick={addEmployee} className="pl-btn pl-btn-primary px-4 py-2">Save record</button>
            <button type="button" className="pl-btn pl-btn-ghost px-4 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5 mb-4 flex-wrap">
        <div className="relative" style={{ maxWidth: 240, flex: 1, minWidth: 180 }}>
          <Search size={14} style={{ position: "absolute", left: 9, top: 10 }} color="var(--steel)" />
          <input className="pl-input" style={{ paddingLeft: 28 }} placeholder="Search employees…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="pl-input" style={{ width: 160 }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="">All departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select className="pl-input" style={{ width: 140 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {["Active", "On Leave", "Resigned", "Terminated"].map((s) => <option key={s}>{s}</option>)}
        </select>
        {(deptFilter || statusFilter || query) && (
          <button className="pl-btn pl-btn-ghost px-3 py-2" style={{ fontSize: 12 }} onClick={() => { setDeptFilter(""); setStatusFilter(""); setQuery(""); }}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No employees found" hint="Add your first employee record, or adjust your filters." />
      ) : view === "org" ? (
        <OrgChart employees={filtered} onSelect={setDetailId} />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((e) => (
            <div key={e.id} className="pl-card pl-stub p-4">
              <div className="flex items-start justify-between cursor-pointer" onClick={() => setDetailId(e.id)}>
                <div>
                  <p className="pl-display font-semibold text-[15px]" style={{ textDecoration: "underline", textDecorationColor: "var(--border)", textUnderlineOffset: 3 }}>{e.name}</p>
                  <p className="pl-mono text-[11px] mt-0.5" style={{ color: "var(--steel)" }}>{e.employeeId}</p>
                </div>
                <StatusStamp status={e.status} />
              </div>
              <div className="mt-3 text-[12.5px] space-y-1" style={{ color: "var(--ink)" }}>
                {e.jobTitle && <p>{e.jobTitle}{e.department ? ` · ${e.department}` : ""}</p>}
                {e.email && <p style={{ color: "var(--steel)" }}>{e.email}</p>}
                {e.managerId && <p style={{ color: "var(--steel)" }}>Reports to {employees.find((m) => m.id === e.managerId)?.name || "—"}</p>}
                {e.salary && <p className="pl-mono">{fmtMoney(e.salary)}/yr</p>}
              </div>
              <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                {["Active", "On Leave", "Resigned", "Terminated"].map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(e.id, s)}
                    className="pl-btn"
                    style={{
                      fontSize: 11, padding: "3px 8px", borderRadius: 2,
                      border: "1px solid var(--border)",
                      background: e.status === s ? "var(--ink)" : "transparent",
                      color: e.status === s ? "#fff" : "var(--steel)",
                    }}
                  >
                    {s}
                  </button>
                ))}
                <span className="flex-1" />
                <IconBtn title="View profile" onClick={() => setDetailId(e.id)}><ChevronRight size={13} /></IconBtn>
                <IconBtn title="Remove" danger onClick={() => removeEmployee(e.id)}><Trash2 size={13} /></IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}

      {detailEmployee && (
        <EmployeeDetailPanel
          employee={detailEmployee}
          employees={employees}
          leave={leave} attendance={attendance} reviews={reviews} payroll={payroll}
          onPatch={(patch) => setEmployees(employees.map((e) => (e.id === detailEmployee.id ? { ...e, ...patch } : e)))}
          onClose={() => setDetailId(null)}
        />
      )}
    </div>
  );
}

/* ---- Org chart (recursive tree by managerId) ---- */

function OrgChart({ employees, onSelect }) {
  const byManager = {};
  const roots = [];
  const idsInSet = new Set(employees.map((e) => e.id));
  employees.forEach((e) => {
    if (e.managerId && idsInSet.has(e.managerId)) {
      byManager[e.managerId] = byManager[e.managerId] || [];
      byManager[e.managerId].push(e);
    } else {
      roots.push(e);
    }
  });

  function Node({ e, depth }) {
    const reports = byManager[e.id] || [];
    return (
      <div style={{ marginLeft: depth ? 22 : 0 }}>
        <div
          onClick={() => onSelect(e.id)}
          className="pl-card flex items-center justify-between px-3.5 py-2.5 mb-1.5 cursor-pointer"
          style={{ maxWidth: 420, borderLeft: depth ? "2px solid var(--border)" : "1px solid var(--border)" }}
        >
          <div>
            <p className="text-[13.5px] font-medium">{e.name}</p>
            <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>{e.jobTitle || "—"}{e.department ? ` · ${e.department}` : ""}</p>
          </div>
          <StatusStamp status={e.status} />
        </div>
        {reports.map((r) => <Node key={r.id} e={r} depth={depth + 1} />)}
      </div>
    );
  }

  if (roots.length === 0) return <EmptyState icon={Users} title="No org structure yet" hint="Assign managers to employees to build the chart." />;

  return <div>{roots.map((r) => <Node key={r.id} e={r} depth={0} />)}</div>;
}

/* ---- Employee detail drawer: pulls records from every module ---- */

function EmployeeDetailPanel({ employee, employees, leave, attendance, reviews, payroll, onPatch, onClose }) {
  const myLeave = leave.filter((l) => l.employeeId === employee.id).slice(0, 6);
  const myAttendance = attendance.filter((a) => a.employeeId === employee.id).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const myReviews = reviews.filter((r) => r.employeeId === employee.id);
  const myPayroll = payroll.filter((p) => p.employeeId === employee.id).sort((a, b) => (a.month < b.month ? 1 : -1)).slice(0, 6);
  const manager = employees.find((m) => m.id === employee.managerId);
  const reports = employees.filter((e) => e.managerId === employee.id);

  const [newField, setNewField] = useState({ key: "", value: "" });
  const [newDoc, setNewDoc] = useState({ name: "", category: "Identity" });
  const [showTransfer, setShowTransfer] = useState(false);
  const [transferForm, setTransferForm] = useState({ type: "Transfer", toDept: employee.department, toTitle: employee.jobTitle, newSalary: employee.salary, effectiveDate: todayISO(), notes: "" });

  const customFields = employee.customFields || [];
  const documents = employee.documents || [];
  const history = employee.history || [];

  async function addCustomField() {
    if (!newField.key.trim()) return;
    await onPatch({ customFields: [...customFields, { id: uid(), key: newField.key, value: newField.value }] });
    setNewField({ key: "", value: "" });
  }
  async function removeCustomField(id) {
    await onPatch({ customFields: customFields.filter((f) => f.id !== id) });
  }

  async function addDocument() {
    if (!newDoc.name.trim()) return;
    await onPatch({ documents: [...documents, { id: uid(), name: newDoc.name, category: newDoc.category, status: "On File", uploadedDate: todayISO() }] });
    setNewDoc({ name: "", category: "Identity" });
  }
  async function cycleDocStatus(id) {
    const order = ["On File", "Missing", "Expired"];
    await onPatch({ documents: documents.map((d) => (d.id === id ? { ...d, status: order[(order.indexOf(d.status) + 1) % order.length] } : d)) });
  }
  async function removeDocument(id) {
    await onPatch({ documents: documents.filter((d) => d.id !== id) });
  }

  async function submitTransfer() {
    const entry = {
      id: uid(), date: transferForm.effectiveDate, type: transferForm.type,
      fromDept: employee.department, toDept: transferForm.toDept,
      fromTitle: employee.jobTitle, toTitle: transferForm.toTitle,
      notes: transferForm.notes,
    };
    await onPatch({
      department: transferForm.toDept, jobTitle: transferForm.toTitle,
      salary: transferForm.newSalary || employee.salary,
      history: [entry, ...history],
    });
    setShowTransfer(false);
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 40 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,35,33,0.35)" }} />
      <div
        className="pl-scrollbar"
        style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 460, maxWidth: "92vw",
          background: "var(--paper)", borderLeft: "1px solid var(--border)",
          overflowY: "auto", padding: "26px 24px",
        }}
      >
        <div className="flex items-start justify-between mb-1">
          <div>
            <p className="pl-display font-bold text-[19px]">{employee.name}</p>
            <p className="pl-mono text-[11.5px]" style={{ color: "var(--steel)" }}>{employee.employeeId}</p>
          </div>
          <button className="pl-btn pl-btn-ghost" style={{ padding: "5px 8px" }} onClick={onClose}><X size={15} /></button>
        </div>
        <div className="mt-2"><StatusStamp status={employee.status} /></div>

        <div className="pl-card p-3.5 mt-4 text-[12.5px] space-y-1.5">
          {employee.jobTitle && <p>{employee.jobTitle}{employee.department ? ` · ${employee.department}` : ""}</p>}
          {employee.email && <p style={{ color: "var(--steel)" }}>{employee.email}</p>}
          {manager && <p style={{ color: "var(--steel)" }}>Reports to <b style={{ color: "var(--ink)" }}>{manager.name}</b></p>}
          {reports.length > 0 && <p style={{ color: "var(--steel)" }}>{reports.length} direct report(s): {reports.map((r) => r.name).join(", ")}</p>}
          {employee.joinDate && <p style={{ color: "var(--steel)" }}>Joined {employee.joinDate}</p>}
          {employee.birthDate && <p style={{ color: "var(--steel)" }}>Born {employee.birthDate}</p>}
          {employee.salary && <p className="pl-mono">{fmtMoney(employee.salary)}/yr</p>}
        </div>

        {/* Custom fields */}
        <p className="pl-label mt-5 mb-2">Custom fields</p>
        {customFields.length > 0 && (
          <div className="space-y-1.5 mb-2">
            {customFields.map((f) => (
              <div key={f.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                <span><b>{f.key}:</b> {f.value}</span>
                <IconBtn danger title="Remove" onClick={() => removeCustomField(f.id)}><Trash2 size={12} /></IconBtn>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-1.5">
          <input className="pl-input" style={{ fontSize: 12 }} placeholder="Field name" value={newField.key} onChange={(e) => setNewField({ ...newField, key: e.target.value })} />
          <input className="pl-input" style={{ fontSize: 12 }} placeholder="Value" value={newField.value} onChange={(e) => setNewField({ ...newField, value: e.target.value })} />
          <button className="pl-btn pl-btn-ghost px-2.5" style={{ fontSize: 11.5 }} onClick={addCustomField}>Add</button>
        </div>

        {/* Document vault */}
        <p className="pl-label mt-5 mb-2">Document vault</p>
        {documents.length === 0 ? (
          <p className="text-[12px]" style={{ color: "var(--steel)" }}>No documents on file.</p>
        ) : (
          <div className="space-y-1.5 mb-2">
            {documents.map((d) => (
              <div key={d.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                <span>{d.name} <span style={{ color: "var(--steel)" }}>· {d.category}</span></span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => cycleDocStatus(d.id)}><StatusStamp status={d.status} /></button>
                  <IconBtn danger title="Remove" onClick={() => removeDocument(d.id)}><Trash2 size={12} /></IconBtn>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-1.5">
          <input className="pl-input" style={{ fontSize: 12 }} placeholder="Document name" value={newDoc.name} onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })} />
          <select className="pl-input" style={{ fontSize: 12, width: 110 }} value={newDoc.category} onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}>
            {["Identity", "Address", "Education", "Employment", "Tax", "Other"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <button className="pl-btn pl-btn-ghost px-2.5" style={{ fontSize: 11.5 }} onClick={addDocument}>Add</button>
        </div>

        {/* Employment history */}
        <div className="flex items-center justify-between mt-5 mb-2">
          <p className="pl-label" style={{ marginBottom: 0 }}>Employment history</p>
          <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => setShowTransfer((s) => !s)}>
            <Plus size={11} className="inline mr-1" />Log transfer / promotion
          </button>
        </div>
        {showTransfer && (
          <div className="pl-card p-3 mb-2 space-y-2">
            <select className="pl-input" style={{ fontSize: 12 }} value={transferForm.type} onChange={(e) => setTransferForm({ ...transferForm, type: e.target.value })}>
              <option>Transfer</option><option>Promotion</option><option>Salary Change</option>
            </select>
            <div className="grid grid-cols-2 gap-1.5">
              <input className="pl-input" style={{ fontSize: 12 }} placeholder="New department" value={transferForm.toDept} onChange={(e) => setTransferForm({ ...transferForm, toDept: e.target.value })} />
              <input className="pl-input" style={{ fontSize: 12 }} placeholder="New title" value={transferForm.toTitle} onChange={(e) => setTransferForm({ ...transferForm, toTitle: e.target.value })} />
              <input type="number" className="pl-input" style={{ fontSize: 12 }} placeholder="New salary" value={transferForm.newSalary} onChange={(e) => setTransferForm({ ...transferForm, newSalary: e.target.value })} />
              <input type="date" className="pl-input" style={{ fontSize: 12 }} value={transferForm.effectiveDate} onChange={(e) => setTransferForm({ ...transferForm, effectiveDate: e.target.value })} />
            </div>
            <textarea className="pl-input" style={{ fontSize: 12 }} rows={2} placeholder="Notes" value={transferForm.notes} onChange={(e) => setTransferForm({ ...transferForm, notes: e.target.value })} />
            <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={submitTransfer}>Save & apply to record</button>
          </div>
        )}
        {history.length === 0 ? (
          <p className="text-[12px]" style={{ color: "var(--steel)" }}>No history logged.</p>
        ) : (
          <div className="space-y-1.5">
            {history.map((h) => (
              <div key={h.id} className="text-[12.5px] pl-card px-3 py-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{h.type}</span>
                  <span className="pl-mono text-[11px]" style={{ color: "var(--steel)" }}>{h.date}</span>
                </div>
                {(h.fromDept || h.fromTitle) && (
                  <p style={{ color: "var(--steel)" }}>{h.fromTitle || "—"}{h.fromDept ? ` · ${h.fromDept}` : ""} → {h.toTitle || "—"}{h.toDept ? ` · ${h.toDept}` : ""}</p>
                )}
                {h.notes && <p style={{ color: "var(--steel)" }}>{h.notes}</p>}
              </div>
            ))}
          </div>
        )}

        <p className="pl-label mt-5 mb-2">Recent leave</p>
        {myLeave.length === 0 ? <p className="text-[12px]" style={{ color: "var(--steel)" }}>No leave requests.</p> : (
          <div className="space-y-1.5">
            {myLeave.map((l) => (
              <div key={l.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                <span>{l.type} · {l.startDate}→{l.endDate}</span>
                <StatusStamp status={l.status} />
              </div>
            ))}
          </div>
        )}

        <p className="pl-label mt-5 mb-2">Recent attendance</p>
        {myAttendance.length === 0 ? <p className="text-[12px]" style={{ color: "var(--steel)" }}>No attendance logged.</p> : (
          <div className="space-y-1.5">
            {myAttendance.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2 pl-mono">
                <span>{a.date}</span>
                <span>{a.clockIn || "—"} – {a.clockOut || "—"}</span>
              </div>
            ))}
          </div>
        )}

        <p className="pl-label mt-5 mb-2">Performance reviews</p>
        {myReviews.length === 0 ? <p className="text-[12px]" style={{ color: "var(--steel)" }}>No reviews yet.</p> : (
          <div className="space-y-1.5">
            {myReviews.map((r) => {
              const overall = reviewOverallRating(r);
              return (
                <div key={r.id} className="text-[12.5px] pl-card px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span>{r.cycleType} · {r.period}</span>
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={11} fill={n <= Math.round(overall) ? "var(--gold)" : "none"} color="var(--gold)" />)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="pl-label mt-5 mb-2">Payroll history</p>
        {myPayroll.length === 0 ? <p className="text-[12px]" style={{ color: "var(--steel)" }}>No payroll records.</p> : (
          <div className="space-y-1.5">
            {myPayroll.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                <span className="pl-mono">{monthLabel(p.month)}</span>
                <span className="pl-mono">{fmtMoney(p.netPay)}</span>
                <StatusStamp status={p.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= LEAVE ================= */

const LEAVE_TYPES = ["Planned", "Casual", "Sick", "Bereavement", "Comp-off"];
const LEAVE_ALLOWANCE = { Planned: 20, Casual: 6, Sick: 10, Bereavement: 5, "Comp-off": 0 };

function blankLeavePolicy(type) {
  return { id: uid(), type, annualAllowance: LEAVE_ALLOWANCE[type] || 0, accrualEnabled: false, carryForwardCap: 0, encashable: false };
}
function leavePolicyFor(type, policies) {
  return (policies || []).find((p) => p.type === type) || blankLeavePolicy(type);
}
function accrualToDate(joinDate, annualAllowance, asOfDate, year) {
  if (!annualAllowance) return 0;
  const start = joinDate ? new Date(joinDate) : new Date(year, 0, 1);
  const yearStart = new Date(year, 0, 1);
  const effectiveStart = start > yearStart ? start : yearStart;
  const now = new Date(asOfDate);
  if (effectiveStart > now) return 0;
  const monthsElapsed = (now.getFullYear() - effectiveStart.getFullYear()) * 12 + (now.getMonth() - effectiveStart.getMonth()) + 1;
  const cappedMonths = Math.min(Math.max(monthsElapsed, 0), 12);
  return Math.round((annualAllowance / 12) * cappedMonths * 10) / 10;
}
function leaveLedgerFor(employeeId, type, year, balances) {
  return (balances || []).filter((b) => b.employeeId === employeeId && b.type === type && b.year === year);
}
function leaveLedgerTotal(employeeId, type, year, balances) {
  return leaveLedgerFor(employeeId, type, year, balances).reduce(
    (s, b) => s + (Number(b.openingBalance) || 0) + (b.adjustments || []).reduce((s2, a) => s2 + (Number(a.amount) || 0), 0),
    0
  );
}
function leaveUsedInYear(employeeId, type, year, leave) {
  return (leave || [])
    .filter((l) => l.employeeId === employeeId && l.type === type && l.status === "Approved" && (l.startDate || "").slice(0, 4) === String(year))
    .reduce((s, l) => s + (Number(l.days) || 0), 0);
}
function leaveBalance(employeeId, type, { leave, policies, balances, employee, year, asOfDate }) {
  const targetYear = year || new Date().getFullYear();
  const policy = leavePolicyFor(type, policies);
  const asOf = asOfDate || todayISO();
  const accrued = policy.accrualEnabled
    ? accrualToDate(employee?.joinDate, policy.annualAllowance, asOf, targetYear)
    : (new Date(asOf).getFullYear() === targetYear ? policy.annualAllowance : 0);
  const ledgerTotal = leaveLedgerTotal(employeeId, type, targetYear, balances);
  const used = leaveUsedInYear(employeeId, type, targetYear, leave);
  return Math.max(Math.round((accrued + ledgerTotal - used) * 10) / 10, 0);
}
function isWeekend(dateStr) {
  const d = new Date(dateStr).getDay();
  return d === 0 || d === 6;
}
function chargeableLeaveDays(start, end, holidays) {
  const holidayDates = new Set((holidays || []).map((h) => h.date));
  let count = 0;
  const d = new Date(start);
  const endD = new Date(end);
  while (d <= endD) {
    const iso = d.toISOString().slice(0, 10);
    if (!isWeekend(iso) && !holidayDates.has(iso)) count++;
    d.setDate(d.getDate() + 1);
  }
  return count;
}

function LeaveTab({ leave, setLeave, employees, empName, role, holidays, setHolidays, leavePolicies, setLeavePolicies, leaveBalances, setLeaveBalances }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blank());
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [view, setView] = useState("list"); // list | heatmap | holidays | policies
  const [showCompOffForm, setShowCompOffForm] = useState(false);
  const [compOffForm, setCompOffForm] = useState({ employeeId: employees[0]?.id || "", date: todayISO(), days: 1, reason: "" });

  function blank() {
    return { id: uid(), employeeId: employees[0]?.id || "", type: "Planned", startDate: todayISO(), endDate: todayISO(), reason: "" };
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.employeeId) return;
    const days = chargeableLeaveDays(form.startDate, form.endDate, holidays);
    const entry = { ...form, days, status: "Pending", employeeName: empName(form.employeeId), createdAt: Date.now() };
    await setLeave([entry, ...leave]);
    setForm(blank());
    setShowForm(false);
  }

  async function decide(id, status) {
    await setLeave(leave.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  function balanceFor(employeeId, type) {
    const emp = employees.find((e) => e.id === employeeId);
    return leaveBalance(employeeId, type, { leave, policies: leavePolicies, balances: leaveBalances, employee: emp, year: new Date().getFullYear() });
  }

  async function logCompOff(e) {
    e.preventDefault();
    const year = new Date(compOffForm.date).getFullYear();
    const existing = leaveBalances.find((b) => b.employeeId === compOffForm.employeeId && b.type === "Comp-off" && b.year === year);
    const adjustment = { id: uid(), date: compOffForm.date, amount: Number(compOffForm.days), reason: compOffForm.reason || "Comp-off earned" };
    if (existing) {
      await setLeaveBalances(leaveBalances.map((b) => (b === existing ? { ...b, adjustments: [...(b.adjustments || []), adjustment] } : b)));
    } else {
      await setLeaveBalances([...leaveBalances, { id: uid(), employeeId: compOffForm.employeeId, type: "Comp-off", year, openingBalance: 0, adjustments: [adjustment] }]);
    }
    setCompOffForm({ employeeId: employees[0]?.id || "", date: todayISO(), days: 1, reason: "" });
    setShowCompOffForm(false);
  }

  return (
    <div>
      <SectionHeader
        title="Leave management"
        subtitle={`${leave.filter((l) => l.status === "Pending").length} pending request(s)`}
        action={
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
              {[["list", "List"], ["heatmap", "Heatmap"], ["holidays", "Holidays"], ["policies", "Policies & carry-forward"]].map(([v, label]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="pl-btn"
                  style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}
                >
                  {label}
                </button>
              ))}
            </div>
            {view === "list" && (
              <>
                <button className="pl-btn pl-btn-ghost flex items-center gap-1.5 px-3 py-2" style={{ fontSize: 12.5 }} onClick={() => setShowCompOffForm((s) => !s)}>
                  <Plus size={13} /> Log comp-off
                </button>
                <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
                  <Plus size={14} /> New request
                </button>
              </>
            )}
          </div>
        }
      />

      {showCompOffForm && view === "list" && (
        <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-2.5">
          <Field label="Employee">
            <select className="pl-input" value={compOffForm.employeeId} onChange={(e) => setCompOffForm({ ...compOffForm, employeeId: e.target.value })}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Date worked"><input type="date" className="pl-input" value={compOffForm.date} onChange={(e) => setCompOffForm({ ...compOffForm, date: e.target.value })} /></Field>
          <Field label="Days earned"><input type="number" step="0.5" min="0.5" className="pl-input" value={compOffForm.days} onChange={(e) => setCompOffForm({ ...compOffForm, days: e.target.value })} /></Field>
          <Field label="Reason"><input className="pl-input" placeholder="e.g. Worked on a holiday" value={compOffForm.reason} onChange={(e) => setCompOffForm({ ...compOffForm, reason: e.target.value })} /></Field>
          <div className="flex items-end gap-2 col-span-4">
            <button type="button" onClick={logCompOff} className="pl-btn pl-btn-primary px-3.5 py-2">Credit comp-off</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowCompOffForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {showForm && view === "list" && (
        <div className="pl-card p-5 mb-6 grid grid-cols-4 gap-3.5">
          <Field label="Employee">
            <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Type">
            <select className="pl-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {LEAVE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Start date"><input type="date" className="pl-input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></Field>
          <Field label="End date"><input type="date" className="pl-input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></Field>
          <div className="col-span-3">
            <Field label="Reason"><input className="pl-input" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Optional" /></Field>
          </div>
          <div className="flex items-end gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-4 py-2">Submit</button>
            <button type="button" className="pl-btn pl-btn-ghost px-4 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
          <p className="col-span-4 text-[11px]" style={{ color: "var(--steel)" }}>Days charged exclude weekends and configured holidays.</p>
        </div>
      )}

      {view === "list" && (
        <>
          {employees.length > 0 && (
            <div className="grid grid-cols-5 gap-3 mb-6">
              {LEAVE_TYPES.map((t) => {
                const policy = leavePolicyFor(t, leavePolicies);
                const avgBalance = Math.round((employees.reduce((s, e) => s + balanceFor(e.id, t), 0) / employees.length) * 10) / 10;
                return (
                  <div key={t} className="pl-card p-3">
                    <p className="pl-label">{t} balance (avg.)</p>
                    <p className="pl-display font-bold text-[20px]">
                      {avgBalance}
                      {policy.annualAllowance > 0 && <span className="text-[12px] font-normal" style={{ color: "var(--steel)" }}> / {policy.annualAllowance} days</span>}
                    </p>
                    {policy.accrualEnabled && <p className="text-[10px] mt-0.5" style={{ color: "var(--gold)" }}>Accrues monthly</p>}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
            <select className="pl-input" style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All statuses</option>
              {["Pending", "Approved", "Rejected"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <select className="pl-input" style={{ width: 150 }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">All types</option>
              {LEAVE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <span className="flex-1" />
            <button
              className="pl-btn pl-btn-ghost px-3 py-2"
              style={{ fontSize: 12 }}
              disabled={leave.length === 0}
              onClick={() => downloadCSV("leave-requests.csv", leave.map((l) => ({
                employee: l.employeeName, type: l.type, startDate: l.startDate, endDate: l.endDate, days: l.days, status: l.status, reason: l.reason,
              })))}
            >
              Export CSV
            </button>
          </div>

          {(() => {
            const filteredLeave = leave.filter((l) => (!statusFilter || l.status === statusFilter) && (!typeFilter || l.type === typeFilter));
            if (leave.length === 0) return <EmptyState icon={CalendarDays} title="No leave requests" hint="Submitted requests will show up here for approval." />;
            if (filteredLeave.length === 0) return <EmptyState icon={CalendarDays} title="No matching requests" hint="Try clearing a filter." />;
            return (
            <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
              {filteredLeave.map((l) => (
                <div key={l.id} className="flex items-center justify-between px-4 py-3 flex-wrap gap-2" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <p className="text-[13.5px] font-medium">{l.employeeName} <span style={{ color: "var(--steel)", fontWeight: 400 }}>· {l.type}</span></p>
                    <p className="text-[12px]" style={{ color: "var(--steel)" }}>{l.startDate} → {l.endDate} · {l.days} day(s){l.reason ? ` · ${l.reason}` : ""}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {l.status === "Pending" && role === "Admin" ? (
                      <>
                        <button onClick={() => decide(l.id, "Approved")} className="pl-btn" style={{ padding: "4px 9px", background: "var(--ledger-bg)", color: "var(--ledger)" }}><Check size={13} /></button>
                        <button onClick={() => decide(l.id, "Rejected")} className="pl-btn" style={{ padding: "4px 9px", background: "var(--danger-bg)", color: "var(--danger)" }}><X size={13} /></button>
                      </>
                    ) : (
                      <StatusStamp status={l.status} />
                    )}
                  </div>
                </div>
              ))}
            </div>
            );
          })()}
        </>
      )}

      {view === "heatmap" && <LeaveHeatmap leave={leave} employees={employees} holidays={holidays} />}
      {view === "holidays" && <HolidaysView holidays={holidays} setHolidays={setHolidays} />}
      {view === "policies" && (
        <LeavePoliciesView
          employees={employees} leave={leave}
          leavePolicies={leavePolicies} setLeavePolicies={setLeavePolicies}
          leaveBalances={leaveBalances} setLeaveBalances={setLeaveBalances}
        />
      )}
    </div>
  );
}

function HolidaysView({ holidays, setHolidays }) {
  const [form, setForm] = useState({ name: "", date: todayISO(), type: "Company" });
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const years = [...new Set(holidays.map((h) => h.date.slice(0, 4)))];
  if (!years.includes(yearFilter)) years.push(yearFilter);
  years.sort();

  async function add(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.date) return;
    await setHolidays([...holidays, { id: uid(), ...form }].sort((a, b) => (a.date < b.date ? -1 : 1)));
    setForm({ name: "", date: todayISO(), type: "Company" });
  }
  async function remove(id) {
    await setHolidays(holidays.filter((h) => h.id !== id));
  }

  const filtered = holidays.filter((h) => h.date.startsWith(yearFilter)).sort((a, b) => (a.date < b.date ? -1 : 1));

  return (
    <div>
      <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-2.5">
        <Field label="Holiday name"><input className="pl-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
        <Field label="Date"><input type="date" className="pl-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></Field>
        <Field label="Type">
          <select className="pl-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>Company</option><option>National</option><option>Restricted / Optional</option>
          </select>
        </Field>
        <div className="flex items-end"><button type="button" onClick={add} className="pl-btn pl-btn-primary px-3.5 py-2">Add holiday</button></div>
      </div>

      <select className="pl-input mb-4" style={{ width: 120 }} value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
        {years.map((y) => <option key={y}>{y}</option>)}
      </select>

      {filtered.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No holidays configured for this year" hint="Add company, national, or restricted holidays above — leave requests will automatically exclude them." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((h) => (
            <div key={h.id} className="flex items-center justify-between px-4 py-2.5" style={{ borderColor: "var(--border)" }}>
              <div>
                <p className="text-[13px] font-medium">{h.name}</p>
                <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>{h.date} · {h.type}</p>
              </div>
              <IconBtn danger title="Remove" onClick={() => remove(h.id)}><Trash2 size={13} /></IconBtn>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LeavePoliciesView({ employees, leave, leavePolicies, setLeavePolicies, leaveBalances, setLeaveBalances }) {
  const [encashForm, setEncashForm] = useState({ employeeId: employees[0]?.id || "", type: "Planned", days: 1 });
  const thisYear = new Date().getFullYear();

  async function updatePolicy(type, patch) {
    const existing = leavePolicies.find((p) => p.type === type);
    if (existing) {
      await setLeavePolicies(leavePolicies.map((p) => (p.type === type ? { ...p, ...patch } : p)));
    } else {
      await setLeavePolicies([...leavePolicies, { ...blankLeavePolicy(type), ...patch }]);
    }
  }

  async function runCarryForward() {
    const nextYear = thisYear + 1;
    const newRecords = [];
    for (const emp of employees) {
      for (const type of LEAVE_TYPES) {
        const policy = leavePolicyFor(type, leavePolicies);
        if (!policy.carryForwardCap) continue;
        const balance = leaveBalance(emp.id, type, { leave, policies: leavePolicies, balances: leaveBalances, employee: emp, year: thisYear });
        const carried = Math.min(balance, policy.carryForwardCap);
        if (carried <= 0) continue;
        const alreadyExists = leaveBalances.some((b) => b.employeeId === emp.id && b.type === type && b.year === nextYear);
        if (alreadyExists) continue;
        newRecords.push({ id: uid(), employeeId: emp.id, type, year: nextYear, openingBalance: carried, adjustments: [{ id: uid(), date: todayISO(), amount: 0, reason: `Carried forward from ${thisYear} (capped at ${policy.carryForwardCap})` }] });
      }
    }
    if (newRecords.length) await setLeaveBalances([...leaveBalances, ...newRecords]);
  }

  async function encash(e) {
    e.preventDefault();
    const emp = employees.find((x) => x.id === encashForm.employeeId);
    if (!emp) return;
    const days = Number(encashForm.days);
    const dailyRate = (Number(emp.salary) || 0) / 12 / 22;
    const amount = Math.round(dailyRate * days);
    const existing = leaveBalances.find((b) => b.employeeId === emp.id && b.type === encashForm.type && b.year === thisYear);
    const adjustment = { id: uid(), date: todayISO(), amount: -days, reason: `Encashed ${days} day(s) — ${fmtMoney(amount)} payable` };
    if (existing) {
      await setLeaveBalances(leaveBalances.map((b) => (b === existing ? { ...b, adjustments: [...(b.adjustments || []), adjustment] } : b)));
    } else {
      await setLeaveBalances([...leaveBalances, { id: uid(), employeeId: emp.id, type: encashForm.type, year: thisYear, openingBalance: 0, adjustments: [adjustment] }]);
    }
    downloadText(`encashment-${emp.name.replace(/\s+/g, "-").toLowerCase()}.txt`, `LEAVE ENCASHMENT\n\nEmployee: ${emp.name}\nLeave type: ${encashForm.type}\nDays encashed: ${days}\nAmount payable: ${fmtMoney(amount)}\n\nAdd this amount to the employee's next payroll run as Variable Pay or Arrears.`);
  }

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Policy per leave type</p>
      <table className="w-full text-[12.5px] mb-8">
        <thead>
          <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
            {["Type", "Annual allowance", "Accrue monthly", "Carry-forward cap", "Encashable"].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {LEAVE_TYPES.map((type) => {
            const policy = leavePolicyFor(type, leavePolicies);
            return (
              <tr key={type} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{type}</td>
                <td className="py-2"><input type="number" min="0" className="pl-input" style={{ width: 80 }} value={policy.annualAllowance} onChange={(e) => updatePolicy(type, { annualAllowance: Number(e.target.value) })} /></td>
                <td className="py-2"><input type="checkbox" checked={policy.accrualEnabled} onChange={(e) => updatePolicy(type, { accrualEnabled: e.target.checked })} /></td>
                <td className="py-2"><input type="number" min="0" className="pl-input" style={{ width: 80 }} value={policy.carryForwardCap} onChange={(e) => updatePolicy(type, { carryForwardCap: Number(e.target.value) })} /></td>
                <td className="py-2"><input type="checkbox" checked={policy.encashable} onChange={(e) => updatePolicy(type, { encashable: e.target.checked })} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="pl-card p-4 mb-8">
        <p className="pl-label mb-1.5">Year-end carry-forward</p>
        <p className="text-[12px] mb-2.5" style={{ color: "var(--steel)" }}>
          For each employee and leave type with a carry-forward cap set, moves min(current balance, cap) into {thisYear + 1} as an opening balance. Anything beyond the cap is not carried over.
        </p>
        <button className="pl-btn pl-btn-primary px-3.5 py-2" onClick={runCarryForward}>Run carry-forward: {thisYear} → {thisYear + 1}</button>
      </div>

      <p className="pl-display font-semibold text-[15px] mb-3">Leave encashment</p>
      <div className="pl-card p-4 grid grid-cols-4 gap-2.5">
        <Field label="Employee">
          <select className="pl-input" value={encashForm.employeeId} onChange={(e) => setEncashForm({ ...encashForm, employeeId: e.target.value })}>
            {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </Field>
        <Field label="Leave type">
          <select className="pl-input" value={encashForm.type} onChange={(e) => setEncashForm({ ...encashForm, type: e.target.value })}>
            {LEAVE_TYPES.filter((t) => leavePolicyFor(t, leavePolicies).encashable).map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Days to encash"><input type="number" min="1" className="pl-input" value={encashForm.days} onChange={(e) => setEncashForm({ ...encashForm, days: e.target.value })} /></Field>
        <div className="flex items-end"><button type="button" onClick={encash} className="pl-btn pl-btn-primary px-3.5 py-2">Encash &amp; download note</button></div>
      </div>
      <p className="text-[11px] mt-2" style={{ color: "var(--steel)" }}>
        Deducts the days from the employee's balance and computes the payout at their daily rate (salary ÷ 12 ÷ 22). Only leave types marked "Encashable" above are selectable. The payout still needs to be added to an actual payroll run manually.
      </p>
    </div>
  );
}

/* ---- Heatmap: who's out on approved leave, by day ---- */

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function heatTier(count) {
  if (count === 0) return { background: "var(--card)", color: "var(--steel)", border: "1px solid var(--border)" };
  if (count === 1) return { background: "#DCEAE1", color: "var(--ink)", border: "1px solid var(--border)" };
  if (count === 2) return { background: "#B3D2C0", color: "var(--ink)", border: "1px solid var(--border)" };
  if (count === 3) return { background: "#7FAE93", color: "#fff", border: "1px solid var(--border)" };
  return { background: "var(--ledger)", color: "#fff", border: "1px solid var(--border)" };
}

function LeaveHeatmap({ leave, employees, holidays }) {
  const [monthCursor, setMonthCursor] = useState(currentMonth());
  const [selectedDay, setSelectedDay] = useState(null);
  const holidayByDate = new Map((holidays || []).map((h) => [h.date, h]));

  const approved = leave.filter((l) => l.status === "Approved");

  function entriesOn(dateStr) {
    return approved.filter((l) => dateStr >= l.startDate && dateStr <= l.endDate);
  }

  const [year, mon] = monthCursor.split("-").map(Number);
  const daysCount = new Date(year, mon, 0).getDate();
  const startWeekday = new Date(year, mon - 1, 1).getDay();

  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysCount; d++) {
    const dateStr = `${year}-${String(mon).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, dateStr, entries: entriesOn(dateStr) });
  }

  function shiftMonth(delta) {
    const d = new Date(year, mon - 1 + delta, 1);
    setMonthCursor(d.toISOString().slice(0, 7));
    setSelectedDay(null);
  }

  const selectedEntries = selectedDay ? entriesOn(selectedDay) : [];

  if (employees.length === 0) {
    return <EmptyState icon={CalendarDays} title="No employees yet" hint="Add employees to see who's out on leave." />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button className="pl-btn pl-btn-ghost px-3 py-1.5" onClick={() => shiftMonth(-1)}>← Prev</button>
        <p className="pl-display font-semibold text-[15px]">{monthLabel(monthCursor)}</p>
        <button className="pl-btn pl-btn-ghost px-3 py-1.5" onClick={() => shiftMonth(1)}>Next →</button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 mb-1.5">
        {WEEKDAY_LABELS.map((d) => (
          <p key={d} className="pl-label text-center">{d}</p>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((c, i) =>
          c === null ? (
            <div key={`blank-${i}`} />
          ) : (
            <button
              key={c.dateStr}
              onClick={() => setSelectedDay(c.dateStr === selectedDay ? null : c.dateStr)}
              className="pl-btn"
              style={{
                ...(holidayByDate.has(c.dateStr) ? { background: "var(--gold)", color: "#fff", border: "1px solid var(--gold)" } : heatTier(c.entries.length)),
                aspectRatio: "1",
                borderRadius: 2,
                padding: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                outline: selectedDay === c.dateStr ? "2px solid var(--gold)" : "none",
                outlineOffset: -2,
              }}
            >
              <span className="pl-mono" style={{ fontSize: 11 }}>{c.day}</span>
              {c.entries.length > 0 && <span className="pl-mono" style={{ fontSize: 10, fontWeight: 600 }}>{c.entries.length}</span>}
            </button>
          )
        )}
      </div>

      <div className="flex items-center gap-1.5 mt-4 flex-wrap">
        <p className="pl-label mr-1">Fewer</p>
        {[0, 1, 2, 3, 4].map((n) => (
          <div key={n} style={{ width: 16, height: 16, borderRadius: 2, ...heatTier(n) }} />
        ))}
        <p className="pl-label ml-1">More</p>
        <span className="flex items-center gap-1.5 ml-3">
          <div style={{ width: 16, height: 16, borderRadius: 2, background: "var(--gold)" }} />
          <p className="pl-label" style={{ marginBottom: 0 }}>Holiday</p>
        </span>
      </div>

      {selectedDay && (
        <div className="pl-card p-4 mt-5">
          <p className="pl-display font-semibold text-[14px] mb-2">
            {selectedDay} — {selectedEntries.length} out{holidayByDate.has(selectedDay) ? ` · ${holidayByDate.get(selectedDay).name}` : ""}
          </p>
          {selectedEntries.length === 0 ? (
            <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>Nobody scheduled out.</p>
          ) : (
            <div className="space-y-1.5">
              {selectedEntries.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between text-[12.5px] px-3 py-2"
                  style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 2 }}
                >
                  <span>{l.employeeName}</span>
                  <span style={{ color: "var(--steel)" }}>{l.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ================= ATTENDANCE ================= */

function AttendanceTab({ attendance, setAttendance, employees, empName }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id || "");
  const [date, setDate] = useState(todayISO());

  useEffect(() => { if (!employeeId && employees[0]) setEmployeeId(employees[0].id); }, [employees]);

  const todaysEntry = attendance.find((a) => a.employeeId === employeeId && a.date === date);

  async function clockIn() {
    if (!employeeId) return;
    const time = new Date().toTimeString().slice(0, 5);
    if (todaysEntry) {
      await setAttendance(attendance.map((a) => (a.id === todaysEntry.id ? { ...a, clockIn: time } : a)));
    } else {
      await setAttendance([{ id: uid(), employeeId, date, clockIn: time, clockOut: "" }, ...attendance]);
    }
  }

  async function clockOut() {
    if (!todaysEntry) return;
    const time = new Date().toTimeString().slice(0, 5);
    await setAttendance(attendance.map((a) => (a.id === todaysEntry.id ? { ...a, clockOut: time } : a)));
  }

  async function removeEntry(id) {
    await setAttendance(attendance.filter((a) => a.id !== id));
  }

  function hoursFor(a) {
    if (!a.clockIn || !a.clockOut) return null;
    const [ih, im] = a.clockIn.split(":").map(Number);
    const [oh, om] = a.clockOut.split(":").map(Number);
    const mins = (oh * 60 + om) - (ih * 60 + im);
    return mins > 0 ? (mins / 60).toFixed(1) : null;
  }

  const sorted = [...attendance].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div>
      <SectionHeader title="Attendance" subtitle="Log a clock-in / clock-out, or review the timesheet" />

      <div className="pl-card p-5 mb-6 flex items-end gap-3.5 flex-wrap">
        <Field label="Employee">
          <select className="pl-input" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} style={{ minWidth: 180 }}>
            {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </Field>
        <Field label="Date">
          <input type="date" className="pl-input" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <button className="pl-btn pl-btn-primary px-4 py-2 flex items-center gap-1.5" onClick={clockIn}><LogIn size={14} /> Clock in</button>
        <button className="pl-btn pl-btn-ghost px-4 py-2 flex items-center gap-1.5" onClick={clockOut}><LogOutIcon size={14} /> Clock out</button>
        {todaysEntry && (
          <p className="pl-mono text-[12px]" style={{ color: "var(--steel)" }}>
            In {todaysEntry.clockIn || "—"} · Out {todaysEntry.clockOut || "—"}
          </p>
        )}
      </div>

      {employees.length === 0 ? (
        <EmptyState icon={Clock} title="No employees yet" hint="Add employees first to start tracking attendance." />
      ) : sorted.length === 0 ? (
        <EmptyState icon={Clock} title="No attendance logged" hint="Clock in above to create the first timesheet entry." />
      ) : (
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Date", "Employee", "Clock in", "Clock out", "Hours", ""].map((h) => (
                <th key={h} className="pl-label text-left py-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((a) => (
              <tr key={a.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2 pl-mono">{a.date}</td>
                <td className="py-2">{empName(a.employeeId)}</td>
                <td className="py-2 pl-mono">{a.clockIn || "—"}</td>
                <td className="py-2 pl-mono">{a.clockOut || "—"}</td>
                <td className="py-2 pl-mono">{hoursFor(a) ? `${hoursFor(a)}h` : "—"}</td>
                <td className="py-2 text-right"><IconBtn danger title="Delete" onClick={() => removeEntry(a.id)}><Trash2 size={13} /></IconBtn></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ================= RECRUITMENT / ATS ================= */

const APPLICANT_STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired", "Rejected"];
const APPLICANT_SOURCES = ["Careers Page", "Job Portal", "Referral", "LinkedIn", "Agency", "Walk-in", "Other"];
const SCORECARD_CRITERIA = ["Technical skill", "Communication", "Culture fit", "Problem solving"];
const ROUND_TYPES = ["HR Screening", "Round 1", "Round 2 (Panel/TL)", "Round 3 (Panel/CEO-GM)", "Round 4 (Salary Discussion)", "Other"];
const ROUND_STATUSES = ["Scheduled", "Completed", "No-show", "Rescheduled", "Cancelled"];

function blankJob() {
  return { id: uid(), title: "", department: "", positions: 1, status: "Open", postedDate: todayISO() };
}
function blankApplicant(jobId = "") {
  return { id: uid(), jobId, name: "", email: "", phone: "", source: "Careers Page", stage: "Applied", appliedDate: todayISO(), resumeNotes: "", scorecards: [], interviewRounds: [], rejectReason: "", offer: null, joiningOutcome: "Pending", noShowReason: "" };
}
function blankInterviewRound(roundNumber) {
  return {
    id: uid(),
    roundNumber,
    roundType: ROUND_TYPES[Math.min(roundNumber - 1, ROUND_TYPES.length - 1)] || "Other",
    scheduledDate: todayISO(),
    scheduledTime: "",
    interviewer: "",
    status: "Scheduled",
    rescheduleHistory: [],
    noShowType: "",
    scorecardId: null,
  };
}

function stageIndex(stage) {
  return APPLICANT_STAGES.indexOf(stage);
}

// A round is "overdue" if it's still Scheduled but its date has already passed
// without being marked Completed / No-show / Cancelled — this is the gap between
// "an interview was scheduled" and "the interview actually happened".
function isRoundOverdue(round, today = todayISO()) {
  return round.status === "Scheduled" && round.scheduledDate && round.scheduledDate < today;
}
function effectiveRoundStatus(round, today = todayISO()) {
  return isRoundOverdue(round, today) ? "Pending (overdue)" : round.status;
}

function RecruitmentTab({ jobs, setJobs, applicants, setApplicants, employees, setEmployees }) {
  const [showJobForm, setShowJobForm] = useState(false);
  const [showAppForm, setShowAppForm] = useState(false);
  const [jobForm, setJobForm] = useState(blankJob());
  const [appForm, setAppForm] = useState(blankApplicant());
  const [stageFilter, setStageFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [joiningFilter, setJoiningFilter] = useState("");
  const [view, setView] = useState("pipeline"); // pipeline | list
  const [detailId, setDetailId] = useState(null);

  async function addJob(e) {
    e.preventDefault();
    if (!jobForm.title.trim()) return;
    await setJobs([jobForm, ...jobs]);
    setJobForm(blankJob());
    setShowJobForm(false);
  }
  async function toggleJob(id) {
    await setJobs(jobs.map((j) => (j.id === id ? { ...j, status: j.status === "Open" ? "Closed" : "Open" } : j)));
  }
  async function removeJob(id) {
    await setJobs(jobs.filter((j) => j.id !== id));
    await setApplicants(applicants.filter((a) => a.jobId !== id));
  }

  async function addApplicant(e) {
    e.preventDefault();
    if (!appForm.name.trim() || !appForm.jobId) return;
    await setApplicants([appForm, ...applicants]);
    setAppForm(blankApplicant());
    setShowAppForm(false);
  }
  async function patchApplicant(id, patch) {
    await setApplicants(applicants.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }
  async function setStage(id, stage) {
    const patch = { stage };
    await patchApplicant(id, patch);
  }
  async function removeApplicant(id) {
    await setApplicants(applicants.filter((a) => a.id !== id));
    if (detailId === id) setDetailId(null);
  }

  const jobTitle = (id) => jobs.find((j) => j.id === id)?.title || "—";
  const jobById = (id) => jobs.find((j) => j.id === id);

  const filteredApplicants = applicants.filter(
    (a) => (!stageFilter || a.stage === stageFilter) && (!jobFilter || a.jobId === jobFilter) && (!sourceFilter || a.source === sourceFilter) && (!joiningFilter || (a.joiningOutcome || "Pending") === joiningFilter)
  );

  const detailApplicant = applicants.find((a) => a.id === detailId);

  // source-wise hiring stats
  const sourceStats = APPLICANT_SOURCES.map((s) => {
    const inSource = applicants.filter((a) => a.source === s);
    const hired = inSource.filter((a) => a.stage === "Hired").length;
    const noShows = inSource.filter((a) => a.joiningOutcome === "Did Not Join").length;
    return { source: s, total: inSource.length, hired, noShows, rate: pct(hired, inSource.length) };
  }).filter((s) => s.total > 0);
  const totalNoShows = applicants.filter((a) => a.joiningOutcome === "Did Not Join").length;
  const totalSelected = applicants.filter((a) => a.stage === "Hired" || (a.joiningOutcome && a.joiningOutcome !== "Pending")).length;

  // Rounds stuck as "Scheduled" past their date — the interview may not have
  // happened, or feedback was simply never logged. Surfaced here so it doesn't
  // sit silently the way it would in a spreadsheet cell.
  const today = todayISO();
  const overdueRounds = applicants.flatMap((a) =>
    (a.interviewRounds || []).filter((r) => isRoundOverdue(r, today)).map((r) => ({ applicant: a, round: r }))
  );
  const noShowRounds = applicants.flatMap((a) =>
    (a.interviewRounds || []).filter((r) => r.status === "No-show").map((r) => ({ applicant: a, round: r }))
  );

  return (
    <div>
      <SectionHeader
        title="Recruitment / ATS"
        subtitle={`${jobs.filter((j) => j.status === "Open").length} open position(s) · ${applicants.length} candidate(s) in the system${totalNoShows ? ` · ${totalNoShows} did not join after selection` : ""}`}
        action={
          <button className="pl-btn pl-btn-ghost flex items-center gap-1.5 px-3 py-1.5" onClick={() => setShowJobForm((s) => !s)}>
            <Plus size={13} /> Post a role
          </button>
        }
      />

      {showJobForm && (
        <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-3">
          <Field label="Title"><input className="pl-input" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} required /></Field>
          <Field label="Department"><input className="pl-input" value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} /></Field>
          <Field label="Openings"><input type="number" min="1" className="pl-input" value={jobForm.positions} onChange={(e) => setJobForm({ ...jobForm, positions: Number(e.target.value) })} /></Field>
          <Field label="Posted date"><input type="date" className="pl-input" value={jobForm.postedDate} onChange={(e) => setJobForm({ ...jobForm, postedDate: e.target.value })} /></Field>
          <div className="flex items-end gap-2 col-span-4">
            <button type="button" onClick={addJob} className="pl-btn pl-btn-primary px-3.5 py-2">Post role</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowJobForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No job postings yet" hint="Post a role to start tracking candidates against it." />
      ) : (
        <div className="grid grid-cols-3 gap-3 mb-7">
          {jobs.map((j) => {
            const jobApplicants = applicants.filter((a) => a.jobId === j.id);
            const hires = jobApplicants.filter((a) => a.stage === "Hired").length;
            return (
              <div key={j.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <p className="pl-display font-semibold text-[14px]">{j.title}</p>
                  <StatusStamp status={j.status} />
                </div>
                <p className="text-[12px] mt-1" style={{ color: "var(--steel)" }}>{j.department || "—"} · posted {j.postedDate}</p>
                <p className="text-[12px] mt-1.5 pl-mono" style={{ color: "var(--steel)" }}>
                  {jobApplicants.length} candidate(s) · {hires}/{j.positions || 1} filled
                </p>
                <div className="flex gap-2 mt-3">
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => toggleJob(j.id)}>
                    Mark {j.status === "Open" ? "closed" : "open"}
                  </button>
                  <IconBtn danger title="Remove" onClick={() => removeJob(j.id)}><Trash2 size={13} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {(overdueRounds.length > 0 || noShowRounds.length > 0) && (
        <div className="pl-card p-4 mb-6" style={{ borderColor: "var(--danger-bg)" }}>
          <p className="pl-display font-semibold text-[14px] flex items-center gap-1.5" style={{ color: "var(--danger)" }}>
            <AlertTriangle size={14} /> Interviews needing attention
          </p>
          <p className="text-[11.5px] mt-0.5 mb-3" style={{ color: "var(--steel)" }}>
            Rounds that were scheduled but never got an outcome — candidate/interviewer didn't show, or feedback was never logged.
          </p>
          <div className="space-y-2">
            {overdueRounds.map(({ applicant, round }) => (
              <div key={round.id} className="flex items-center justify-between text-[12.5px] cursor-pointer" onClick={() => setDetailId(applicant.id)}>
                <p><span className="font-medium">{applicant.name}</span> <span style={{ color: "var(--steel)" }}>· {round.roundType} was due {round.scheduledDate}{round.scheduledTime ? ` ${round.scheduledTime}` : ""}</span></p>
                <StatusStamp status="Pending (overdue)" />
              </div>
            ))}
            {noShowRounds.map(({ applicant, round }) => (
              <div key={round.id} className="flex items-center justify-between text-[12.5px] cursor-pointer" onClick={() => setDetailId(applicant.id)}>
                <p><span className="font-medium">{applicant.name}</span> <span style={{ color: "var(--steel)" }}>· {round.roundType} on {round.scheduledDate} — {round.noShowType || "no-show"}</span></p>
                <StatusStamp status="No-show" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <p className="pl-display font-semibold text-[15px]">Candidate pipeline</p>
        <div className="flex items-center gap-2">
          <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
            {[{ v: "pipeline", icon: LayoutGrid }, { v: "list", icon: ListIcon }].map(({ v, icon: Icon }) => (
              <button key={v} onClick={() => setView(v)} className="pl-btn flex items-center gap-1.5" style={{ padding: "6px 11px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                <Icon size={13} /> {v === "pipeline" ? "Board" : "List"}
              </button>
            ))}
          </div>
          <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3 py-1.5" onClick={() => setShowAppForm((s) => !s)} disabled={jobs.length === 0}>
            <Plus size={13} /> Add candidate
          </button>
        </div>
      </div>

      {showAppForm && (
        <div className="pl-card p-4 mb-4 grid grid-cols-4 gap-3">
          <Field label="Job">
            <select className="pl-input" value={appForm.jobId} onChange={(e) => setAppForm({ ...appForm, jobId: e.target.value })} required>
              <option value="">Select…</option>
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
            </select>
          </Field>
          <Field label="Name"><input className="pl-input" value={appForm.name} onChange={(e) => setAppForm({ ...appForm, name: e.target.value })} required /></Field>
          <Field label="Email"><input type="text" inputMode="email" className="pl-input" value={appForm.email} onChange={(e) => setAppForm({ ...appForm, email: e.target.value })} /></Field>
          <Field label="Phone"><input className="pl-input" value={appForm.phone} onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })} /></Field>
          <Field label="Source">
            <select className="pl-input" value={appForm.source} onChange={(e) => setAppForm({ ...appForm, source: e.target.value })}>
              {APPLICANT_SOURCES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Applied date"><input type="date" className="pl-input" value={appForm.appliedDate} onChange={(e) => setAppForm({ ...appForm, appliedDate: e.target.value })} /></Field>
          <div className="col-span-2"><Field label="Resume link / notes"><input className="pl-input" placeholder="Link to resume, or a quick note" value={appForm.resumeNotes} onChange={(e) => setAppForm({ ...appForm, resumeNotes: e.target.value })} /></Field></div>
          <div className="flex items-end gap-2 col-span-4">
            <button type="button" onClick={addApplicant} className="pl-btn pl-btn-primary px-3.5 py-2">Add candidate</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowAppForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {applicants.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3 flex-wrap">
          <select className="pl-input" style={{ width: 160 }} value={jobFilter} onChange={(e) => setJobFilter(e.target.value)}>
            <option value="">All roles</option>
            {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
          </select>
          <select className="pl-input" style={{ width: 150 }} value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="">All sources</option>
            {APPLICANT_SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {view === "list" && (
            <select className="pl-input" style={{ width: 150 }} value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
              <option value="">All stages</option>
              {APPLICANT_STAGES.map((s) => <option key={s}>{s}</option>)}
            </select>
          )}
          <select className="pl-input" style={{ width: 170 }} value={joiningFilter} onChange={(e) => setJoiningFilter(e.target.value)}>
            <option value="">All joining outcomes</option>
            <option value="Pending">Joining pending</option>
            <option value="Joined">Joined</option>
            <option value="Did Not Join">Selected, did not join</option>
          </select>
        </div>
      )}

      {applicants.length === 0 ? (
        <EmptyState icon={Users} title="No candidates yet" hint="Candidates you add will move through the pipeline stages." />
      ) : filteredApplicants.length === 0 ? (
        <EmptyState icon={Users} title="No matching candidates" hint="Try clearing a filter." />
      ) : view === "pipeline" ? (
        <div className="pl-scrollbar" style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 10, marginBottom: 32 }}>
          {APPLICANT_STAGES.map((stage) => {
            const inStage = filteredApplicants.filter((a) => a.stage === stage);
            const stageColor = stage === "Rejected" ? "var(--danger)" : stage === "Hired" ? "var(--ledger)" : "var(--gold)";
            const stageBg = stage === "Rejected" ? "var(--danger-bg)" : stage === "Hired" ? "var(--ledger-bg)" : "var(--gold-bg)";
            return (
              <div key={stage} style={{ flex: "0 0 248px", width: 248 }}>
                <div className="pl-card" style={{ padding: 0, overflow: "hidden" }}>
                  <div className="flex items-center justify-between px-3 py-2.5" style={{ background: stageBg, borderBottom: `2px solid ${stageColor}` }}>
                    <p className="pl-label" style={{ marginBottom: 0, color: stageColor }}>{stage}</p>
                    <span className="pl-mono text-[11px] font-semibold" style={{ color: stageColor }}>{inStage.length}</span>
                  </div>
                  <div className="pl-scrollbar flex flex-col gap-2 p-2.5" style={{ minHeight: 64, maxHeight: 600, overflowY: "auto" }}>
                    {inStage.length === 0 ? (
                      <p className="text-[11px] text-center py-5" style={{ color: "var(--steel)" }}>No candidates</p>
                    ) : (
                      inStage.map((a) => (
                        <div
                          key={a.id}
                          className="pl-card p-3 cursor-pointer"
                          onClick={() => setDetailId(a.id)}
                          style={{ borderColor: stage === "Rejected" || a.joiningOutcome === "Did Not Join" ? "var(--danger-bg)" : "var(--border)" }}
                        >
                          <div className="flex items-start gap-2">
                            <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--gold-bg)", color: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10.5, fontWeight: 700, flexShrink: 0 }}>
                              {initials(a.name)}
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <p className="text-[12.5px] font-medium leading-tight truncate">{a.name}</p>
                              <p className="text-[10.5px] mt-0.5 truncate" style={{ color: "var(--steel)" }}>{jobTitle(a.jobId)}</p>
                            </div>
                          </div>

                          {a.joiningOutcome === "Did Not Join" && (
                            <p className="text-[10px] mt-1.5 font-medium" style={{ color: "var(--danger)" }}>Did not join</p>
                          )}
                          {a.joiningOutcome === "Joined" && (
                            <p className="text-[10px] mt-1.5 font-medium" style={{ color: "var(--ledger)" }}>Joined</p>
                          )}

                          <div className="flex items-center justify-between mt-2">
                            <span className="pl-mono" style={{ fontSize: 9.5, color: "var(--steel)", background: "var(--steel-bg)", padding: "2px 6px", borderRadius: 3 }}>{a.source}</span>
                            {a.scorecards?.length > 0 && (
                              <span className="flex items-center gap-0.5 pl-mono text-[10px]" style={{ color: "var(--gold)" }}>
                                <Star size={10} fill="var(--gold)" color="var(--gold)" />
                                {round1(avg(a.scorecards.map((sc) => sc.overallScore)))}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 mt-2.5" style={{ borderTop: "1px solid var(--border)", paddingTop: 8 }}>
                            {stageIndex(stage) < APPLICANT_STAGES.length - 2 && (
                              <button
                                className="pl-btn pl-btn-ghost flex-1"
                                style={{ fontSize: 10.5, padding: "4px 6px" }}
                                onClick={(ev) => { ev.stopPropagation(); setStage(a.id, APPLICANT_STAGES[stageIndex(stage) + 1]); }}
                              >
                                Advance →
                              </button>
                            )}
                            {stage !== "Rejected" && stage !== "Hired" && (
                              <button
                                className="pl-btn pl-btn-ghost"
                                style={{ fontSize: 10.5, padding: "4px 7px", color: "var(--danger)", flexShrink: 0 }}
                                onClick={(ev) => { ev.stopPropagation(); setStage(a.id, "Rejected"); }}
                                title="Reject"
                              >
                                <X size={11} />
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="pl-card divide-y mb-8" style={{ borderColor: "var(--border)" }}>
          {filteredApplicants.map((a) => (
            <div key={a.id} className="flex items-center justify-between px-4 py-3 flex-wrap gap-2" style={{ borderColor: "var(--border)" }}>
              <div className="cursor-pointer" onClick={() => setDetailId(a.id)}>
                <p className="text-[13.5px] font-medium" style={{ textDecoration: "underline", textDecorationColor: "var(--border)", textUnderlineOffset: 3 }}>{a.name}</p>
                <p className="text-[12px]" style={{ color: "var(--steel)" }}>{jobTitle(a.jobId)}{a.email ? ` · ${a.email}` : ""} · {a.source} · applied {a.appliedDate}</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="pl-input" style={{ width: 130, fontSize: 12.5 }} value={a.stage} onChange={(e) => setStage(a.id, e.target.value)}>
                  {APPLICANT_STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <IconBtn title="View" onClick={() => setDetailId(a.id)}><ChevronRight size={13} /></IconBtn>
                <IconBtn danger title="Remove" onClick={() => removeApplicant(a.id)}><Trash2 size={13} /></IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}

      {sourceStats.length > 0 && (
        <>
          <SectionHeader title="Source-wise hiring" subtitle="Where candidates come from, and how often they convert to a hire" />
          <div className="pl-card p-5 mb-4 flex flex-col gap-2.5">
            {sourceStats.map((s) => (
              <HBar key={s.source} label={s.source} value={s.total} max={Math.max(...sourceStats.map((x) => x.total))} suffix="" color="var(--steel)" />
            ))}
          </div>
          <table className="w-full text-[13px] mb-8">
            <thead>
              <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
                {["Source", "Candidates", "Hired", "Conversion", "Did not join"].map((h) => (
                  <th key={h} className="pl-label text-left py-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sourceStats.map((s) => (
                <tr key={s.source} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2">{s.source}</td>
                  <td className="py-2 pl-mono">{s.total}</td>
                  <td className="py-2 pl-mono">{s.hired}</td>
                  <td className="py-2 pl-mono">{s.rate}%</td>
                  <td className="py-2 pl-mono" style={{ color: s.noShows > 0 ? "var(--danger)" : "var(--ink)" }}>{s.noShows}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {totalSelected > 0 && (
            <p className="text-[12px] mb-4" style={{ color: "var(--steel)" }}>
              Offer/joining dropout rate: <span className="pl-mono" style={{ color: totalNoShows ? "var(--danger)" : "var(--ink)" }}>{pct(totalNoShows, totalSelected)}%</span> ({totalNoShows} of {totalSelected} selected candidates did not join)
            </p>
          )}
        </>
      )}

      {applicants.some((a) => a.joiningOutcome === "Did Not Join") && (
        <>
          <SectionHeader title="Selected but did not join" subtitle="Candidates who cleared the process, then never actually started" />
          <div className="pl-card divide-y mb-8" style={{ borderColor: "var(--border)" }}>
            {applicants.filter((a) => a.joiningOutcome === "Did Not Join").map((a) => (
              <div key={a.id} className="px-4 py-3 cursor-pointer" style={{ borderColor: "var(--border)" }} onClick={() => setDetailId(a.id)}>
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-[13.5px] font-medium">{a.name}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>
                      {jobTitle(a.jobId)} · {a.source}{a.offer?.startDate ? ` · was due to start ${a.offer.startDate}` : ""}
                    </p>
                    {a.noShowReason && <p className="text-[12px] mt-1" style={{ color: "var(--danger)" }}>{a.noShowReason}</p>}
                  </div>
                  <ChevronRight size={15} color="var(--steel)" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {detailApplicant && (
        <CandidateDetailPanel
          applicant={detailApplicant}
          job={jobById(detailApplicant.jobId)}
          onPatch={(patch) => patchApplicant(detailApplicant.id, patch)}
          onClose={() => setDetailId(null)}
          employees={employees}
          setEmployees={setEmployees}
        />
      )}
    </div>
  );
}

function CandidateDetailPanel({ applicant, job, onPatch, onClose, employees = [], setEmployees }) {
  const rounds = applicant.interviewRounds || [];
  const [scForm, setScForm] = useState({ interviewer: "", date: todayISO(), roundId: "", scores: SCORECARD_CRITERIA.map((c) => ({ name: c, score: 3 })), recommendation: "Proceed", notes: "" });
  const [showSc, setShowSc] = useState(false);
  const [showAddRound, setShowAddRound] = useState(false);
  const [roundForm, setRoundForm] = useState({ roundType: ROUND_TYPES[Math.min(rounds.length, ROUND_TYPES.length - 1)], scheduledDate: todayISO(), scheduledTime: "", interviewer: "" });
  const [rescheduleId, setRescheduleId] = useState(null);
  const [rescheduleDraft, setRescheduleDraft] = useState({ date: "", time: "" });
  const [noShowRoundId, setNoShowRoundId] = useState(null);
  const [offer, setOffer] = useState(applicant.offer || { salary: "", startDate: todayISO(), notes: "" });
  const [rejectReason, setRejectReason] = useState(applicant.rejectReason || "");
  const [noShowReason, setNoShowReason] = useState(applicant.noShowReason || "");

  async function setJoiningOutcome(outcome) {
    await onPatch({ joiningOutcome: outcome, noShowReason: outcome === "Did Not Join" ? noShowReason : "" });
  }

  // Closes the gap between "candidate hired" and an actual Employee record —
  // without this, a hired applicant never becomes anything Onboarding (or a
  // requisition's TAT) can see or track.
  async function convertToEmployee() {
    if (!setEmployees || applicant.convertedEmployeeId) return;
    const newEmp = {
      id: uid(),
      name: applicant.name,
      employeeId: generateEmployeeId(employees),
      email: applicant.email || "",
      department: job?.department || "",
      jobTitle: job?.title || "",
      managerId: "",
      status: "Active",
      joinDate: applicant.offer?.startDate || todayISO(),
      birthDate: "",
      salary: applicant.offer?.salary || "",
      customFields: [],
      documents: [],
      history: [{ id: uid(), date: applicant.offer?.startDate || todayISO(), type: "Joined", toDept: job?.department || "", toTitle: job?.title || "", notes: "Converted from recruitment pipeline" }],
      sourceJobId: applicant.jobId,
      sourceApplicantId: applicant.id,
    };
    await setEmployees([...employees, newEmp]);
    await onPatch({ convertedEmployeeId: newEmp.id });
  }

  async function patchRound(id, patch) {
    await onPatch({ interviewRounds: rounds.map((r) => (r.id === id ? { ...r, ...patch } : r)) });
  }

  async function addRound() {
    if (!roundForm.scheduledDate) return;
    const round = { ...blankInterviewRound(rounds.length + 1), ...roundForm };
    await onPatch({ interviewRounds: [...rounds, round] });
    setRoundForm({ roundType: ROUND_TYPES[Math.min(rounds.length + 1, ROUND_TYPES.length - 1)], scheduledDate: todayISO(), scheduledTime: "", interviewer: "" });
    setShowAddRound(false);
  }

  async function removeRound(id) {
    await onPatch({ interviewRounds: rounds.filter((r) => r.id !== id) });
  }

  // Reschedule keeps the old date/time in a history log rather than silently
  // overwriting it, and resets the round back to "Scheduled" for the new slot.
  async function confirmReschedule(id) {
    const round = rounds.find((r) => r.id === id);
    if (!round || !rescheduleDraft.date) return;
    await patchRound(id, {
      scheduledDate: rescheduleDraft.date,
      scheduledTime: rescheduleDraft.time,
      status: "Scheduled",
      rescheduleHistory: [...(round.rescheduleHistory || []), { date: round.scheduledDate, time: round.scheduledTime }],
    });
    setRescheduleId(null);
    setRescheduleDraft({ date: "", time: "" });
  }

  // "No-show" is distinct from candidate/interviewer simply not having submitted
  // feedback yet — it captures *why* a round never happened.
  async function confirmNoShow(id, who) {
    await patchRound(id, { status: "No-show", noShowType: who });
    setNoShowRoundId(null);
  }

  async function cancelRound(id) {
    await patchRound(id, { status: "Cancelled" });
  }

  async function submitScorecard() {
    const overallScore = round1(avg(scForm.scores.map((s) => s.score)));
    const cardId = uid();
    const card = { id: cardId, ...scForm, overallScore };
    await onPatch({
      scorecards: [card, ...(applicant.scorecards || [])],
      // Submitting a scorecard for a round is what actually marks that round
      // "Completed" — status no longer has to be set by hand and forgotten.
      interviewRounds: scForm.roundId ? rounds.map((r) => (r.id === scForm.roundId ? { ...r, status: "Completed", scorecardId: cardId } : r)) : rounds,
    });
    setScForm({ interviewer: "", date: todayISO(), roundId: "", scores: SCORECARD_CRITERIA.map((c) => ({ name: c, score: 3 })), recommendation: "Proceed", notes: "" });
    setShowSc(false);
  }

  async function saveReject() {
    await onPatch({ stage: "Rejected", rejectReason });
  }

  function generateOfferLetter() {
    const text =
`OFFER OF EMPLOYMENT

Date: ${todayISO()}

Dear ${applicant.name},

We are pleased to offer you the position of ${job?.title || "—"}${job?.department ? ` in the ${job.department} department` : ""}.

Proposed annual compensation: ${offer.salary ? fmtMoney(offer.salary) : "—"}
Proposed start date: ${offer.startDate || "—"}

${offer.notes ? offer.notes + "\n\n" : ""}Please confirm your acceptance of this offer by replying to this letter.

Sincerely,
Human Resources`;
    downloadText(`offer-letter-${applicant.name.replace(/\s+/g, "-").toLowerCase()}.txt`, text);
  }

  async function saveOffer() {
    await onPatch({ offer, stage: applicant.stage === "Rejected" ? applicant.stage : "Offer" });
  }

  const avgScore = applicant.scorecards?.length ? round1(avg(applicant.scorecards.map((s) => s.overallScore))) : null;

  return (
    <div className="fixed inset-0 flex items-center justify-end z-50" style={{ background: "rgba(28,35,33,0.35)" }} onClick={onClose}>
      <div className="pl-card pl-scrollbar h-full" style={{ width: 460, maxWidth: "92vw", borderRadius: 0, overflowY: "auto", background: "var(--paper)" }} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 flex items-start justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <p className="pl-display font-bold text-[19px]">{applicant.name}</p>
            <p className="text-[12.5px] mt-0.5" style={{ color: "var(--steel)" }}>{job?.title || "—"} · {applicant.source}</p>
            <div className="mt-2 flex items-center gap-2">
              <StatusStamp status={applicant.stage} />
              {avgScore !== null && (
                <span className="flex items-center gap-1 pl-mono text-[12px]" style={{ color: "var(--gold)" }}>
                  <Star size={12} fill="var(--gold)" color="var(--gold)" /> {avgScore}/5
                </span>
              )}
            </div>
          </div>
          <IconBtn title="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>

        <div className="p-5 space-y-6">
          <div>
            <p className="pl-label">Contact</p>
            <p className="text-[13px]">{applicant.email || "—"}{applicant.phone ? ` · ${applicant.phone}` : ""}</p>
            {applicant.resumeNotes && <p className="text-[12.5px] mt-1" style={{ color: "var(--steel)" }}>{applicant.resumeNotes}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label flex items-center gap-1.5" style={{ marginBottom: 0 }}><CalendarClock size={12} /> Interview rounds</p>
              <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => setShowAddRound((s) => !s)}>
                <Plus size={12} className="inline mr-1" />Add round
              </button>
            </div>

            {showAddRound && (
              <div className="pl-card p-3.5 mt-2 space-y-2.5">
                <select className="pl-input" value={roundForm.roundType} onChange={(e) => setRoundForm({ ...roundForm, roundType: e.target.value })}>
                  {ROUND_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input type="date" className="pl-input" value={roundForm.scheduledDate} onChange={(e) => setRoundForm({ ...roundForm, scheduledDate: e.target.value })} />
                  <input type="time" className="pl-input" value={roundForm.scheduledTime} onChange={(e) => setRoundForm({ ...roundForm, scheduledTime: e.target.value })} />
                </div>
                <input className="pl-input" placeholder="Interviewer / panel" value={roundForm.interviewer} onChange={(e) => setRoundForm({ ...roundForm, interviewer: e.target.value })} />
                <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={addRound}>Schedule round</button>
              </div>
            )}

            {rounds.length === 0 ? (
              <p className="text-[12.5px] mt-2" style={{ color: "var(--steel)" }}>No interview rounds scheduled yet.</p>
            ) : (
              <div className="space-y-2 mt-2">
                {rounds.map((r) => {
                  const status = effectiveRoundStatus(r);
                  return (
                    <div key={r.id} className="pl-card p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[12.5px] font-medium">{r.roundType}</p>
                          <p className="text-[11.5px] mt-0.5" style={{ color: "var(--steel)" }}>
                            {r.scheduledDate} {r.scheduledTime} · {r.interviewer || "interviewer TBD"}
                          </p>
                          {r.rescheduleHistory?.length > 0 && (
                            <p className="text-[10.5px] mt-1" style={{ color: "var(--steel)" }}>
                              Previously: {r.rescheduleHistory.map((h, i) => `${h.date}${h.time ? " " + h.time : ""}`).join(", ")}
                            </p>
                          )}
                          {r.status === "No-show" && (
                            <p className="text-[11px] mt-1" style={{ color: "var(--danger)" }}>No-show — {r.noShowType || "unspecified"}</p>
                          )}
                        </div>
                        <StatusStamp status={status} />
                      </div>

                      {rescheduleId === r.id ? (
                        <div className="grid grid-cols-2 gap-2 mt-2.5">
                          <input type="date" className="pl-input" value={rescheduleDraft.date} onChange={(e) => setRescheduleDraft({ ...rescheduleDraft, date: e.target.value })} />
                          <input type="time" className="pl-input" value={rescheduleDraft.time} onChange={(e) => setRescheduleDraft({ ...rescheduleDraft, time: e.target.value })} />
                          <button className="pl-btn pl-btn-primary px-2.5 py-1 col-span-1" style={{ fontSize: 11 }} onClick={() => confirmReschedule(r.id)}>Confirm new time</button>
                          <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => setRescheduleId(null)}>Cancel</button>
                        </div>
                      ) : noShowRoundId === r.id ? (
                        <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
                          <span className="text-[11px]" style={{ color: "var(--steel)" }}>Who didn't show?</span>
                          <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => confirmNoShow(r.id, "Candidate")}>Candidate</button>
                          <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => confirmNoShow(r.id, "Interviewer")}>Interviewer</button>
                          <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => setNoShowRoundId(null)}>Cancel</button>
                        </div>
                      ) : (
                        (r.status === "Scheduled") && (
                          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap" style={{ borderTop: "1px solid var(--border)", paddingTop: 8 }}>
                            <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => { setRescheduleId(r.id); setRescheduleDraft({ date: r.scheduledDate, time: r.scheduledTime }); }}>Reschedule</button>
                            <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11, color: "var(--danger)" }} onClick={() => setNoShowRoundId(r.id)}>Mark no-show</button>
                            <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => cancelRound(r.id)}>Cancel round</button>
                          </div>
                        )
                      )}
                      {r.scorecardId && <p className="text-[10.5px] mt-1.5" style={{ color: "var(--ledger)" }}>Feedback recorded ✓</p>}
                      <div className="flex justify-end mt-1">
                        <IconBtn danger title="Remove round" onClick={() => removeRound(r.id)}><Trash2 size={12} /></IconBtn>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label" style={{ marginBottom: 0 }}>Interview scorecards</p>
              <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => setShowSc((s) => !s)}>
                <Plus size={12} className="inline mr-1" />Add scorecard
              </button>
            </div>

            {showSc && (
              <div className="pl-card p-3.5 mt-2 space-y-2.5">
                {rounds.length > 0 && (
                  <select className="pl-input" value={scForm.roundId} onChange={(e) => setScForm({ ...scForm, roundId: e.target.value })}>
                    <option value="">Not tied to a specific round</option>
                    {rounds.map((r) => <option key={r.id} value={r.id}>{r.roundType} — {r.scheduledDate}</option>)}
                  </select>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <input className="pl-input" placeholder="Interviewer" value={scForm.interviewer} onChange={(e) => setScForm({ ...scForm, interviewer: e.target.value })} />
                  <input type="date" className="pl-input" value={scForm.date} onChange={(e) => setScForm({ ...scForm, date: e.target.value })} />
                </div>
                {scForm.scores.map((s, i) => (
                  <div key={s.name} className="flex items-center justify-between">
                    <p className="text-[12.5px]">{s.name}</p>
                    <MiniStars value={s.score} onChange={(v) => {
                      const scores = [...scForm.scores]; scores[i] = { ...scores[i], score: v }; setScForm({ ...scForm, scores });
                    }} />
                  </div>
                ))}
                <select className="pl-input" value={scForm.recommendation} onChange={(e) => setScForm({ ...scForm, recommendation: e.target.value })}>
                  <option>Strong yes</option><option>Proceed</option><option>On the fence</option><option>No</option>
                </select>
                <textarea className="pl-input" rows={2} placeholder="Notes" value={scForm.notes} onChange={(e) => setScForm({ ...scForm, notes: e.target.value })} />
                <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={submitScorecard}>Save scorecard</button>
              </div>
            )}

            {(applicant.scorecards || []).length === 0 ? (
              <p className="text-[12.5px] mt-2" style={{ color: "var(--steel)" }}>No scorecards submitted yet.</p>
            ) : (
              <div className="space-y-2 mt-2">
                {applicant.scorecards.map((sc) => (
                  <div key={sc.id} className="pl-card p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[12.5px] font-medium">{sc.interviewer || "Interviewer"} · {sc.date}</p>
                      <span className="pl-mono text-[12px]" style={{ color: "var(--gold)" }}>{sc.overallScore}/5</span>
                    </div>
                    <p className="text-[11.5px] mt-1" style={{ color: "var(--steel)" }}>{sc.recommendation}{sc.notes ? ` — ${sc.notes}` : ""}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="pl-label">Offer letter</p>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" className="pl-input" placeholder="Annual salary" value={offer.salary} onChange={(e) => setOffer({ ...offer, salary: e.target.value })} />
              <input type="date" className="pl-input" value={offer.startDate} onChange={(e) => setOffer({ ...offer, startDate: e.target.value })} />
            </div>
            <textarea className="pl-input mt-2" rows={2} placeholder="Additional notes for the letter" value={offer.notes} onChange={(e) => setOffer({ ...offer, notes: e.target.value })} />
            <div className="flex gap-2 mt-2">
              <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={saveOffer}>Save offer details</button>
              <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3 py-1.5" style={{ fontSize: 12 }} onClick={generateOfferLetter}>
                <Download size={12} /> Generate offer letter
              </button>
            </div>
            <p className="text-[11px] mt-1.5" style={{ color: "var(--steel)" }}>Downloads a plain-text letter you can paste into your letterhead — not a legally binding e-signed document.</p>
          </div>

          {(applicant.stage === "Offer" || applicant.stage === "Hired") && (
            <div>
              <p className="pl-label"><UserPlus size={11} className="inline mr-1" />Joining status</p>
              <p className="text-[11.5px] mb-2" style={{ color: "var(--steel)" }}>
                Track whether this candidate actually joined on their start date, separately from the pipeline stage above.
              </p>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status={applicant.joiningOutcome === "Pending" || !applicant.joiningOutcome ? "Pending" : applicant.joiningOutcome} />
                {offer.startDate && <span className="text-[11.5px]" style={{ color: "var(--steel)" }}>Expected start: {offer.startDate}</span>}
              </div>
              <div className="flex gap-2">
                <button className="pl-btn pl-btn-ghost px-2.5 py-1.5" style={{ fontSize: 11.5, color: "var(--ledger)" }} onClick={() => setJoiningOutcome("Joined")}>
                  <Check size={12} className="inline mr-1" />Mark joined
                </button>
                <button className="pl-btn pl-btn-ghost px-2.5 py-1.5" style={{ fontSize: 11.5, color: "var(--danger)" }} onClick={() => setJoiningOutcome("Did Not Join")}>
                  <X size={12} className="inline mr-1" />Mark did not join
                </button>
              </div>
              {applicant.joiningOutcome === "Did Not Join" && (
                <div className="mt-2">
                  <textarea className="pl-input" rows={2} placeholder="Reason (e.g. counter-offer, no-show, personal reasons)" value={noShowReason} onChange={(ev) => setNoShowReason(ev.target.value)} onBlur={() => setJoiningOutcome("Did Not Join")} />
                  {applicant.noShowReason && <p className="text-[11.5px] mt-1" style={{ color: "var(--steel)" }}>Saved: {applicant.noShowReason}</p>}
                </div>
              )}
              {applicant.joiningOutcome === "Joined" && (
                <div className="mt-2.5" style={{ borderTop: "1px solid var(--border)", paddingTop: 8 }}>
                  {applicant.convertedEmployeeId ? (
                    <p className="text-[11.5px]" style={{ color: "var(--ledger)" }}>
                      <Check size={11} className="inline mr-1" />Employee record created — start their checklist from the Onboarding tab.
                    </p>
                  ) : (
                    <>
                      <p className="text-[11px] mb-1.5" style={{ color: "var(--steel)" }}>
                        Creates an employee record from this candidate — needed so Onboarding and the linked requisition's TAT can pick this hire up.
                      </p>
                      <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-2.5 py-1.5" style={{ fontSize: 11.5 }} onClick={convertToEmployee} disabled={!setEmployees}>
                        <UserPlus size={12} /> Create employee record
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {applicant.stage !== "Rejected" && (
            <div>
              <p className="pl-label">Reject candidate</p>
              <textarea className="pl-input" rows={2} placeholder="Reason (kept on file)" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
              <button className="pl-btn pl-btn-ghost px-3 py-1.5 mt-2" style={{ fontSize: 12, color: "var(--danger)" }} onClick={saveReject}>Reject with reason</button>
            </div>
          )}
          {applicant.stage === "Rejected" && applicant.rejectReason && (
            <div>
              <p className="pl-label">Rejection reason</p>
              <p className="text-[12.5px]">{applicant.rejectReason}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= PERFORMANCE MANAGEMENT ================= */

const DEFAULT_COMPETENCIES = ["Communication", "Technical skill", "Collaboration", "Ownership", "Leadership"];
const REVIEW_CYCLES = ["Quarterly", "Annual", "Probation", "Ad-hoc"];
const REVIEW_STATUSES = ["Draft", "Submitted", "Manager Review", "Calibrated", "Completed"];
const FEEDBACK_RELATIONS = ["Peer", "Direct report", "Manager", "Cross-functional"];

function blankReview(employees) {
  return {
    id: uid(),
    employeeId: employees[0]?.id || "",
    cycleType: "Quarterly",
    period: "",
    status: "Draft",
    selfRating: 0,
    managerRating: 0,
    goals: [],
    competencies: DEFAULT_COMPETENCIES.map((name) => ({ name, rating: 0 })),
    feedback360: [],
    pip: false,
    pipNotes: "",
    notes: "",
  };
}

function PerformanceTab({ reviews, setReviews, employees, empName }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankReview(employees));
  const [view, setView] = useState("list"); // list | calibration
  const [cycleFilter, setCycleFilter] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { if (!form.employeeId && employees[0]) setForm((f) => ({ ...f, employeeId: employees[0].id })); }, [employees]);

  async function submit(e) {
    e.preventDefault();
    if (!form.employeeId || !form.period.trim()) return;
    await setReviews([{ ...form, employeeName: empName(form.employeeId) }, ...reviews]);
    setForm(blankReview(employees));
    setShowForm(false);
  }

  async function patch(id, p) {
    await setReviews(reviews.map((r) => (r.id === id ? { ...r, ...p } : r)));
  }
  async function advanceStatus(id) {
    const r = reviews.find((x) => x.id === id);
    const idx = REVIEW_STATUSES.indexOf(r.status);
    if (idx < REVIEW_STATUSES.length - 1) await patch(id, { status: REVIEW_STATUSES[idx + 1] });
  }
  async function removeReview(id) {
    await setReviews(reviews.filter((r) => r.id !== id));
  }

  // dynamic goal/competency/feedback editing within the new-review form
  function addGoal() {
    setForm({ ...form, goals: [...form.goals, { id: uid(), title: "", weight: 20, target: "", actual: "", rating: 0 }] });
  }
  function updateGoal(id, patchObj) {
    setForm({ ...form, goals: form.goals.map((g) => (g.id === id ? { ...g, ...patchObj } : g)) });
  }
  function removeGoal(id) {
    setForm({ ...form, goals: form.goals.filter((g) => g.id !== id) });
  }
  function updateCompetency(name, rating) {
    setForm({ ...form, competencies: form.competencies.map((c) => (c.name === name ? { ...c, rating } : c)) });
  }
  function addFeedback() {
    setForm({ ...form, feedback360: [...form.feedback360, { id: uid(), reviewer: "", relation: "Peer", rating: 3, comment: "" }] });
  }
  function updateFeedback(id, patchObj) {
    setForm({ ...form, feedback360: form.feedback360.map((f) => (f.id === id ? { ...f, ...patchObj } : f)) });
  }
  function removeFeedback(id) {
    setForm({ ...form, feedback360: form.feedback360.filter((f) => f.id !== id) });
  }

  const filtered = reviews.filter((r) => !cycleFilter || r.cycleType === cycleFilter);
  const pipCount = reviews.filter((r) => r.pip).length;
  const avgOverall = reviews.length ? round1(avg(reviews.map(reviewOverallRating))) : 0;

  return (
    <div>
      <SectionHeader
        title="Performance management"
        subtitle={`${reviews.length} review(s) on file · avg rating ${avgOverall || "—"}${pipCount ? ` · ${pipCount} on PIP` : ""}`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
              {[{ v: "list", label: "Reviews" }, { v: "calibration", label: "Calibration" }].map(({ v, label }) => (
                <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                  {label}
                </button>
              ))}
            </div>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
              <Plus size={14} /> New review
            </button>
          </div>
        }
      />

      {showForm && (
        <div className="pl-card p-5 mb-6 space-y-4">
          <div className="grid grid-cols-3 gap-3.5">
            <Field label="Employee">
              <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
                {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </Field>
            <Field label="Cycle type">
              <select className="pl-input" value={form.cycleType} onChange={(e) => setForm({ ...form, cycleType: e.target.value })}>
                {REVIEW_CYCLES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Period"><input className="pl-input" placeholder="e.g. Q3 2026" value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} required /></Field>
          </div>

          {/* Goals / KPIs */}
          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label" style={{ marginBottom: 0 }}><Target size={11} className="inline mr-1" />Goals / KPIs</p>
              <button type="button" className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={addGoal}><Plus size={12} className="inline mr-1" />Add goal</button>
            </div>
            {form.goals.length === 0 ? (
              <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>No goals added. Add weighted KPIs to compute a goal-based score.</p>
            ) : (
              <div className="space-y-2 mt-2">
                {form.goals.map((g) => (
                  <div key={g.id} className="pl-card p-3 grid gap-2" style={{ gridTemplateColumns: "2fr 0.7fr 1fr 1fr auto" }}>
                    <input className="pl-input" placeholder="Goal / KPI title" value={g.title} onChange={(e) => updateGoal(g.id, { title: e.target.value })} />
                    <input type="number" min="0" max="100" className="pl-input" title="Weight %" value={g.weight} onChange={(e) => updateGoal(g.id, { weight: Number(e.target.value) })} />
                    <input className="pl-input" placeholder="Target" value={g.target} onChange={(e) => updateGoal(g.id, { target: e.target.value })} />
                    <input className="pl-input" placeholder="Actual" value={g.actual} onChange={(e) => updateGoal(g.id, { actual: e.target.value })} />
                    <IconBtn danger title="Remove" onClick={() => removeGoal(g.id)}><Trash2 size={13} /></IconBtn>
                    <div className="flex items-center gap-1.5" style={{ gridColumn: "1 / -1" }}>
                      <span className="text-[11px]" style={{ color: "var(--steel)" }}>Rating:</span>
                      <MiniStars value={g.rating} onChange={(v) => updateGoal(g.id, { rating: v })} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Competencies */}
          <div>
            <p className="pl-label"><Award size={11} className="inline mr-1" />Competency ratings</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
              {form.competencies.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <span className="text-[12.5px]">{c.name}</span>
                  <MiniStars value={c.rating} onChange={(v) => updateCompetency(c.name, v)} />
                </div>
              ))}
            </div>
          </div>

          {/* Self vs manager rating */}
          <div className="grid grid-cols-2 gap-3.5">
            <Field label="Self rating">
              <MiniStars value={form.selfRating} size={18} onChange={(v) => setForm({ ...form, selfRating: v })} />
            </Field>
            <Field label="Manager rating">
              <MiniStars value={form.managerRating} size={18} onChange={(v) => setForm({ ...form, managerRating: v })} />
            </Field>
          </div>

          {/* 360 feedback */}
          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label" style={{ marginBottom: 0 }}><MessageSquare size={11} className="inline mr-1" />360° feedback</p>
              <button type="button" className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={addFeedback}><Plus size={12} className="inline mr-1" />Add feedback</button>
            </div>
            {form.feedback360.length > 0 && (
              <div className="space-y-2 mt-2">
                {form.feedback360.map((f) => (
                  <div key={f.id} className="pl-card p-3 grid gap-2" style={{ gridTemplateColumns: "1fr 1fr auto auto" }}>
                    <input className="pl-input" placeholder="Reviewer name" value={f.reviewer} onChange={(e) => updateFeedback(f.id, { reviewer: e.target.value })} />
                    <select className="pl-input" value={f.relation} onChange={(e) => updateFeedback(f.id, { relation: e.target.value })}>
                      {FEEDBACK_RELATIONS.map((r) => <option key={r}>{r}</option>)}
                    </select>
                    <MiniStars value={f.rating} onChange={(v) => updateFeedback(f.id, { rating: v })} />
                    <IconBtn danger title="Remove" onClick={() => removeFeedback(f.id)}><Trash2 size={13} /></IconBtn>
                    <textarea className="pl-input" style={{ gridColumn: "1 / -1" }} rows={1} placeholder="Comment" value={f.comment} onChange={(e) => updateFeedback(f.id, { comment: e.target.value })} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="flex items-center gap-2 text-[12.5px]">
                <input type="checkbox" checked={form.pip} onChange={(e) => setForm({ ...form, pip: e.target.checked })} />
                Place on Performance Improvement Plan (PIP)
              </label>
              {form.pip && <textarea className="pl-input mt-1.5" rows={2} placeholder="PIP plan notes" value={form.pipNotes} onChange={(e) => setForm({ ...form, pipNotes: e.target.value })} />}
            </div>
            <Field label="Reviewer notes"><textarea className="pl-input" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-4 py-2">Save as draft</button>
            <button type="button" className="pl-btn pl-btn-ghost px-4 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {reviews.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3">
          <select className="pl-input" style={{ width: 160 }} value={cycleFilter} onChange={(e) => setCycleFilter(e.target.value)}>
            <option value="">All cycle types</option>
            {REVIEW_CYCLES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      )}

      {reviews.length === 0 ? (
        <EmptyState icon={Award} title="No reviews yet" hint="Start a review cycle to record goals, competencies, and feedback." />
      ) : view === "calibration" ? (
        <CalibrationView reviews={filtered} employees={employees} />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((r) => {
            const overall = reviewOverallRating(r);
            const isOpen = expandedId === r.id;
            return (
              <div key={r.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14px]">{r.employeeName}</p>
                    <p className="text-[12px]" style={{ color: "var(--steel)" }}>{r.cycleType} · {r.period}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <StatusStamp status={r.status} />
                    {r.pip && <StatusStamp status="PIP" />}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <MiniStars value={overall} />
                  <span className="pl-mono text-[12px]" style={{ color: "var(--steel)" }}>{overall || "—"}/5 overall</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5 text-[11.5px]" style={{ color: "var(--steel)" }}>
                  <span>Self {r.selfRating || "—"}</span>
                  <span>Manager {r.managerRating || "—"}</span>
                  {r.goals?.length > 0 && <span>{r.goals.length} goal(s)</span>}
                  {r.feedback360?.length > 0 && <span>{r.feedback360.length} feedback</span>}
                </div>

                <button className="pl-btn pl-btn-ghost px-2.5 py-1 mt-2.5" style={{ fontSize: 11.5 }} onClick={() => setExpandedId(isOpen ? null : r.id)}>
                  {isOpen ? "Hide details" : "Show details"}
                </button>

                {isOpen && (
                  <div className="mt-2.5 pt-2.5 space-y-2" style={{ borderTop: "1px solid var(--border)" }}>
                    {r.goals?.length > 0 && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>GOALS</p>
                        {r.goals.map((g) => (
                          <div key={g.id} className="flex items-center justify-between text-[12px] mt-0.5">
                            <span>{g.title || "Untitled"} ({g.weight}%)</span>
                            <span className="pl-mono">{g.rating}/5{g.actual ? ` · ${g.actual}` : ""}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {r.competencies?.some((c) => c.rating) && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>COMPETENCIES</p>
                        {r.competencies.filter((c) => c.rating).map((c) => (
                          <div key={c.name} className="flex items-center justify-between text-[12px] mt-0.5">
                            <span>{c.name}</span><span className="pl-mono">{c.rating}/5</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {r.feedback360?.length > 0 && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>360° FEEDBACK</p>
                        {r.feedback360.map((f) => (
                          <p key={f.id} className="text-[12px] mt-0.5"><span style={{ color: "var(--steel)" }}>{f.reviewer || "Anon"} ({f.relation}, {f.rating}/5):</span> {f.comment}</p>
                        ))}
                      </div>
                    )}
                    {r.pip && r.pipNotes && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--danger)" }}>PIP NOTES</p>
                        <p className="text-[12px] mt-0.5">{r.pipNotes}</p>
                      </div>
                    )}
                    {r.notes && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>REVIEWER NOTES</p>
                        <p className="text-[12px] mt-0.5">{r.notes}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2 mt-3">
                  {r.status !== "Completed" && (
                    <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => advanceStatus(r.id)}>
                      Advance to {REVIEW_STATUSES[REVIEW_STATUSES.indexOf(r.status) + 1]}
                    </button>
                  )}
                  <IconBtn danger title="Remove" onClick={() => removeReview(r.id)}><Trash2 size={13} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CalibrationView({ reviews, employees }) {
  const rated = reviews.map((r) => ({ ...r, overall: reviewOverallRating(r) })).filter((r) => r.overall > 0);
  const buckets = [1, 2, 3, 4, 5].map((n) => ({
    n, count: rated.filter((r) => Math.round(r.overall) === n).length,
  }));
  const maxBucket = Math.max(...buckets.map((b) => b.count), 1);
  const byDept = {};
  rated.forEach((r) => {
    const dept = employees.find((e) => e.id === r.employeeId)?.department || "Unassigned";
    if (!byDept[dept]) byDept[dept] = [];
    byDept[dept].push(r.overall);
  });

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Rating distribution</p>
      {rated.length === 0 ? (
        <EmptyState icon={Award} title="No rated reviews yet" hint="Reviews need goals, competencies, or a manager rating to compute an overall score." />
      ) : (
        <>
          <div className="pl-card p-5 mb-6 flex flex-col gap-2.5">
            {buckets.reverse().map((b) => (
              <HBar key={b.n} label={`${b.n} star${b.n > 1 ? "s" : ""}`} value={b.count} max={maxBucket} color="var(--gold)" />
            ))}
          </div>

          <p className="pl-display font-semibold text-[15px] mb-3">Average by department</p>
          <div className="pl-card p-5 mb-6 flex flex-col gap-2.5">
            {Object.entries(byDept).map(([dept, ratings]) => (
              <HBar key={dept} label={dept} value={round1(avg(ratings))} max={5} suffix="/5" color="var(--ledger)" />
            ))}
          </div>

          <p className="pl-display font-semibold text-[15px] mb-3">Ranked calibration table</p>
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
                {["Employee", "Cycle", "Self", "Manager", "Overall", "PIP"].map((h) => (
                  <th key={h} className="pl-label text-left py-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...rated].sort((a, b) => b.overall - a.overall).map((r) => (
                <tr key={r.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2">{r.employeeName}</td>
                  <td className="py-2">{r.cycleType} · {r.period}</td>
                  <td className="py-2 pl-mono">{r.selfRating || "—"}</td>
                  <td className="py-2 pl-mono">{r.managerRating || "—"}</td>
                  <td className="py-2 pl-mono font-medium">{r.overall}</td>
                  <td className="py-2">{r.pip ? <StatusStamp status="PIP" /> : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}


/* ================= PAYROLL ================= */

function ctcBreakup(annualSalary) {
  const monthly = (Number(annualSalary) || 0) / 12;
  const basic = Math.round(monthly * 0.4);
  const hra = Math.round(basic * 0.4);
  const employerPF = Math.round(basic * 0.12);
  const specialAllowance = Math.max(Math.round(monthly - basic - hra - employerPF), 0);
  return { basic, hra, specialAllowance, employerPF, monthlyCTC: Math.round(monthly) };
}
function professionalTaxSlab(gross) {
  if (gross > 15000) return 200;
  if (gross > 10000) return 150;
  return 0;
}
function sumObj(o) {
  return Object.values(o).reduce((s, v) => s + (Number(v) || 0), 0);
}
function recomputePayrollRecord(rec) {
  const grossEarnings = sumObj(rec.earnings);
  const totalDeductions = sumObj(rec.deductions);
  return { ...rec, grossEarnings, totalDeductions, netPay: grossEarnings - totalDeductions };
}

function blankLoan(employees) {
  return { id: uid(), employeeId: employees[0]?.id || "", type: "Loan", principal: "", emiAmount: "", remainingBalance: "", purpose: "", issuedDate: todayISO(), status: "Active" };
}

function PayrollTab({ payroll, setPayroll, employees, empName, loans, setLoans, expenseClaims, setExpenseClaims, leave, exits, setExits, leavePolicies, leaveBalances }) {
  const [view, setView] = useState("run"); // run | loans | fnf
  const [month, setMonth] = useState(currentMonth());
  const [tdsPct, setTdsPct] = useState(10);
  const [expandedId, setExpandedId] = useState(null);
  const [extraForm, setExtraForm] = useState(null); // {id, kind, amount}

  const inMonth = payroll.filter((p) => p.month === month);

  function exportCSV() {
    downloadCSV(
      `payroll-${month}.csv`,
      inMonth.map((p) => {
        const emp = empName(p.employeeId);
        return {
          employee: emp?.name || "", employeeId: emp?.employeeId || "", month: p.month,
          basic: p.earnings.basic, hra: p.earnings.hra, specialAllowance: p.earnings.specialAllowance,
          variablePay: p.earnings.variablePay, bonus: p.earnings.bonus, arrears: p.earnings.arrears, reimbursements: p.earnings.reimbursements,
          pf: p.deductions.pf, professionalTax: p.deductions.professionalTax, tds: p.deductions.tds, loanEmi: p.deductions.loanEmi,
          grossEarnings: p.grossEarnings, totalDeductions: p.totalDeductions, netPay: p.netPay, status: p.status, isFnF: p.isFnF ? "Yes" : "No",
        };
      })
    );
  }

  async function runPayroll() {
    const activeEmployees = employees.filter((e) => e.status !== "Terminated" && e.status !== "Resigned");
    const existingIds = new Set(inMonth.map((p) => p.employeeId));
    const claimsToMarkPaid = [];
    const loanUpdates = {};

    const newRecords = activeEmployees
      .filter((e) => !existingIds.has(e.id))
      .map((e) => {
        const ctc = ctcBreakup(e.salary);
        const approvedClaims = expenseClaims.filter((c) => c.employeeId === e.id && c.status === "Approved");
        const reimbursements = approvedClaims.reduce((s, c) => s + (Number(c.amount) || 0), 0);
        approvedClaims.forEach((c) => claimsToMarkPaid.push(c.id));

        const activeLoan = loans.find((l) => l.employeeId === e.id && l.status === "Active");
        const loanEmi = activeLoan ? Math.min(Number(activeLoan.emiAmount) || 0, Number(activeLoan.remainingBalance) || 0) : 0;
        if (activeLoan && loanEmi > 0) loanUpdates[activeLoan.id] = (loanUpdates[activeLoan.id] || Number(activeLoan.remainingBalance)) - loanEmi;

        const grossEarnings = ctc.basic + ctc.hra + ctc.specialAllowance;
        const pf = Math.round(ctc.basic * 0.12);
        const pt = professionalTaxSlab(grossEarnings);
        const tds = Math.round(grossEarnings * (tdsPct / 100));

        const earnings = { basic: ctc.basic, hra: ctc.hra, specialAllowance: ctc.specialAllowance, variablePay: 0, bonus: 0, arrears: 0, reimbursements };
        const deductions = { pf, professionalTax: pt, tds, loanEmi, other: 0 };

        return recomputePayrollRecord({ id: uid(), employeeId: e.id, month, earnings, deductions, status: "Pending", isFnF: false });
      });

    if (newRecords.length) await setPayroll([...newRecords, ...payroll]);
    if (claimsToMarkPaid.length) await setExpenseClaims(expenseClaims.map((c) => (claimsToMarkPaid.includes(c.id) ? { ...c, status: "Paid" } : c)));
    if (Object.keys(loanUpdates).length) {
      await setLoans(loans.map((l) => {
        if (!(l.id in loanUpdates)) return l;
        const remaining = Math.max(loanUpdates[l.id], 0);
        return { ...l, remainingBalance: remaining, status: remaining <= 0 ? "Closed" : "Active" };
      }));
    }
  }

  async function markPaid(id) {
    await setPayroll(payroll.map((p) => (p.id === id ? { ...p, status: "Paid" } : p)));
  }
  async function removeRecord(id) {
    await setPayroll(payroll.filter((p) => p.id !== id));
  }
  async function addExtra() {
    if (!extraForm || !extraForm.amount) return;
    await setPayroll(payroll.map((p) => {
      if (p.id !== extraForm.id) return p;
      const earnings = { ...p.earnings, [extraForm.kind]: (Number(p.earnings[extraForm.kind]) || 0) + Number(extraForm.amount) };
      return recomputePayrollRecord({ ...p, earnings });
    }));
    setExtraForm(null);
  }

  const totalNet = inMonth.reduce((s, p) => s + p.netPay, 0);
  const totalCTCMonthly = employees.filter((e) => e.status !== "Terminated" && e.status !== "Resigned").reduce((s, e) => s + ctcBreakup(e.salary).monthlyCTC, 0);

  return (
    <div>
      <SectionHeader
        title="Payroll"
        subtitle={monthLabel(month)}
        action={
          <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
            {[{ v: "run", label: "Run payroll" }, { v: "loans", label: "Loans & advances" }, { v: "fnf", label: "Full & final settlement" }].map(({ v, label }) => (
              <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                {label}
              </button>
            ))}
          </div>
        }
      />

      {view === "run" && (
        <>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Active headcount CTC (monthly)", value: fmtMoney(totalCTCMonthly), icon: Building2 },
              { label: `Net paid — ${monthLabel(month)}`, value: fmtMoney(totalNet), icon: DollarSign },
              { label: "Records this month", value: inMonth.length, icon: ClipboardList },
            ].map((s) => (
              <div key={s.label} className="pl-card p-4">
                <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
                <p className="pl-display font-bold text-[20px] mt-2 leading-none">{s.value}</p>
                <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          <div className="pl-card p-5 mb-6 flex items-end gap-3.5 flex-wrap">
            <Field label="Month"><input type="month" className="pl-input" value={month} onChange={(e) => setMonth(e.target.value)} /></Field>
            <Field label="TDS / income tax withholding %">
              <input type="number" min="0" max="100" className="pl-input" style={{ width: 90 }} value={tdsPct} onChange={(e) => setTdsPct(Number(e.target.value))} />
            </Field>
            <button className="pl-btn pl-btn-primary px-4 py-2" onClick={runPayroll} disabled={employees.length === 0}>
              Run payroll for {monthLabel(month)}
            </button>
            {inMonth.length > 0 && <button className="pl-btn pl-btn-ghost px-3 py-2" style={{ fontSize: 12 }} onClick={exportCSV}>Export CSV</button>}
          </div>
          <p className="text-[11.5px] mb-4" style={{ color: "var(--steel)" }}>
            CTC is split into Basic (40% of monthly CTC), HRA (40% of Basic), and Special Allowance (remainder), with employer PF held out separately. PF, professional tax, TDS, and any active loan EMI are deducted automatically; approved reimbursement claims are added and marked Paid. This does not process real bank payments.
          </p>

          {inMonth.length === 0 ? (
            <EmptyState icon={DollarSign} title="No payroll run yet" hint={`Click "Run payroll" to generate records for ${monthLabel(month)}.`} />
          ) : (
            <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
              {inMonth.map((p) => {
                const emp = empName(p.employeeId);
                const isOpen = expandedId === p.id;
                return (
                  <div key={p.id} className="px-4 py-3" style={{ borderColor: "var(--border)" }}>
                    <div className="flex items-center justify-between flex-wrap gap-2 cursor-pointer" onClick={() => setExpandedId(isOpen ? null : p.id)}>
                      <div>
                        <p className="text-[13.5px] font-medium">{emp?.name || "—"} {p.isFnF && <span className="pl-mono text-[10.5px]" style={{ color: "var(--rust)" }}>· F&F</span>}</p>
                        <p className="text-[12px]" style={{ color: "var(--steel)" }}>Gross {fmtMoney(p.grossEarnings)} · Deductions {fmtMoney(p.totalDeductions)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="pl-mono text-[13px] font-medium">{fmtMoney(p.netPay)}</span>
                        <StatusStamp status={p.status} />
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-3 pt-3 grid grid-cols-2 gap-4" style={{ borderTop: "1px solid var(--border)" }}>
                        <div>
                          <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>EARNINGS</p>
                          {[["Basic", p.earnings.basic], ["HRA", p.earnings.hra], ["Special allowance", p.earnings.specialAllowance], ["Variable pay", p.earnings.variablePay], ["Bonus", p.earnings.bonus], ["Arrears", p.earnings.arrears], ["Reimbursements", p.earnings.reimbursements], ["Leave encashment", p.earnings.leaveEncashment]].filter(([, v]) => v !== undefined).map(([label, val]) => (
                            <div key={label} className="flex items-center justify-between text-[12px] mt-0.5">
                              <span>{label}</span><span className="pl-mono">{fmtMoney(val)}</span>
                            </div>
                          ))}
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>DEDUCTIONS</p>
                          {[["Provident Fund", p.deductions.pf], ["Professional tax", p.deductions.professionalTax], ["TDS", p.deductions.tds], ["Loan EMI", p.deductions.loanEmi], ["Other", p.deductions.other]].map(([label, val]) => (
                            <div key={label} className="flex items-center justify-between text-[12px] mt-0.5">
                              <span>{label}</span><span className="pl-mono">{fmtMoney(val)}</span>
                            </div>
                          ))}
                        </div>

                        {extraForm?.id === p.id ? (
                          <div className="col-span-2 flex items-end gap-2">
                            <select className="pl-input" style={{ width: 140 }} value={extraForm.kind} onChange={(e) => setExtraForm({ ...extraForm, kind: e.target.value })}>
                              <option value="variablePay">Variable pay</option>
                              <option value="bonus">Bonus</option>
                              <option value="arrears">Arrears</option>
                            </select>
                            <input type="number" className="pl-input" style={{ width: 120 }} placeholder="Amount" value={extraForm.amount} onChange={(e) => setExtraForm({ ...extraForm, amount: e.target.value })} />
                            <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={addExtra}>Add</button>
                            <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => setExtraForm(null)}>Cancel</button>
                          </div>
                        ) : (
                          <div className="col-span-2 flex items-center gap-2">
                            <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => setExtraForm({ id: p.id, kind: "variablePay", amount: "" })}>
                              <Plus size={12} className="inline mr-1" />Add variable pay / bonus / arrears
                            </button>
                            {p.status !== "Paid" && (
                              <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => markPaid(p.id)}>Mark paid</button>
                            )}
                            <IconBtn danger title="Remove" onClick={() => removeRecord(p.id)}><Trash2 size={13} /></IconBtn>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {view === "loans" && <LoansView loans={loans} setLoans={setLoans} employees={employees} empName={empName} />}
      {view === "fnf" && <FullAndFinalView employees={employees} payroll={payroll} setPayroll={setPayroll} loans={loans} setLoans={setLoans} expenseClaims={expenseClaims} setExpenseClaims={setExpenseClaims} leave={leave} exits={exits} setExits={setExits} empName={empName} leavePolicies={leavePolicies} leaveBalances={leaveBalances} />}
    </div>
  );
}

function LoansView({ loans, setLoans, employees, empName }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankLoan(employees));

  async function submit(e) {
    e.preventDefault();
    if (!form.employeeId || !form.principal) return;
    await setLoans([{ ...form, remainingBalance: form.principal }, ...loans]);
    setForm(blankLoan(employees));
    setShowForm(false);
  }
  async function closeLoan(id) {
    await setLoans(loans.map((l) => (l.id === id ? { ...l, status: "Closed" } : l)));
  }
  async function removeLoan(id) {
    await setLoans(loans.filter((l) => l.id !== id));
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
          <Plus size={14} /> Issue loan / advance
        </button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 grid grid-cols-3 gap-2.5">
          <Field label="Employee">
            <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Type"><select className="pl-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Loan</option><option>Advance</option></select></Field>
          <Field label="Principal amount"><input type="number" className="pl-input" value={form.principal} onChange={(e) => setForm({ ...form, principal: e.target.value })} required /></Field>
          <Field label="Monthly EMI"><input type="number" className="pl-input" value={form.emiAmount} onChange={(e) => setForm({ ...form, emiAmount: e.target.value })} required /></Field>
          <Field label="Purpose"><input className="pl-input" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} /></Field>
          <Field label="Issued date"><input type="date" className="pl-input" value={form.issuedDate} onChange={(e) => setForm({ ...form, issuedDate: e.target.value })} /></Field>
          <div className="flex items-end gap-2 col-span-3">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Issue</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}
      {loans.length === 0 ? (
        <EmptyState icon={CreditCard} title="No loans or advances" hint="Issue one above — the EMI is auto-deducted each payroll run until it's repaid." />
      ) : (
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Type", "Principal", "EMI", "Remaining", "Status", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{empName(l.employeeId)?.name || "—"}</td>
                <td className="py-2">{l.type}</td>
                <td className="py-2 pl-mono">{fmtMoney(l.principal)}</td>
                <td className="py-2 pl-mono">{fmtMoney(l.emiAmount)}</td>
                <td className="py-2 pl-mono">{fmtMoney(l.remainingBalance)}</td>
                <td className="py-2"><StatusStamp status={l.status} /></td>
                <td className="py-2 text-right flex items-center justify-end gap-1.5">
                  {l.status === "Active" && <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => closeLoan(l.id)}>Close</button>}
                  <IconBtn danger title="Remove" onClick={() => removeLoan(l.id)}><Trash2 size={13} /></IconBtn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function FullAndFinalView({ employees, payroll, setPayroll, loans, setLoans, expenseClaims, setExpenseClaims, leave, exits, setExits, empName, leavePolicies, leaveBalances }) {
  const exitedEmployees = employees.filter((e) => e.status === "Resigned" || e.status === "Terminated");
  const alreadyProcessed = new Set(payroll.filter((p) => p.isFnF).map((p) => p.employeeId));
  const pending = exitedEmployees.filter((e) => !alreadyProcessed.has(e.id));
  const done = exitedEmployees.filter((e) => alreadyProcessed.has(e.id));

  function computeSettlement(emp) {
    const monthly = (Number(emp.salary) || 0) / 12;
    const dailyRate = monthly / 22;
    const leaveEncashment = LEAVE_TYPES.reduce((sum, type) => {
      const balance = leaveBalance(emp.id, type, { leave, policies: leavePolicies, balances: leaveBalances, employee: emp, year: new Date(emp.exitDate || todayISO()).getFullYear() });
      return sum + balance;
    }, 0) * dailyRate;
    const approvedClaims = expenseClaims.filter((c) => c.employeeId === emp.id && c.status === "Approved");
    const reimbursements = approvedClaims.reduce((s, c) => s + (Number(c.amount) || 0), 0);
    const activeLoan = loans.find((l) => l.employeeId === emp.id && l.status === "Active");
    const loanRecovery = activeLoan ? Number(activeLoan.remainingBalance) || 0 : 0;
    const netSettlement = Math.round(leaveEncashment + reimbursements - loanRecovery);
    return { leaveEncashment: Math.round(leaveEncashment), reimbursements, loanRecovery, netSettlement, approvedClaims, activeLoan };
  }

  async function processFnF(emp) {
    const s = computeSettlement(emp);
    const record = recomputePayrollRecord({
      id: uid(), employeeId: emp.id, month: currentMonth(), isFnF: true, status: "Pending",
      earnings: { basic: 0, hra: 0, specialAllowance: 0, variablePay: 0, bonus: 0, arrears: 0, reimbursements: s.reimbursements, leaveEncashment: s.leaveEncashment },
      deductions: { pf: 0, professionalTax: 0, tds: 0, loanEmi: s.loanRecovery, other: 0 },
    });
    await setPayroll([record, ...payroll]);
    if (s.approvedClaims.length) await setExpenseClaims(expenseClaims.map((c) => (s.approvedClaims.some((x) => x.id === c.id) ? { ...c, status: "Paid" } : c)));
    if (s.activeLoan) await setLoans(loans.map((l) => (l.id === s.activeLoan.id ? { ...l, remainingBalance: 0, status: "Closed" } : l)));
    const matchingExit = exits.find((x) => x.employeeId === emp.id);
    if (matchingExit && setExits) {
      await setExits(exits.map((x) => (x.id === matchingExit.id ? { ...x, fnf: { status: "Processed", amount: record.netPay, notes: "Auto-computed from leave encashment, reimbursements, and loan recovery." } } : x)));
    }
  }

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Pending settlement</p>
      {pending.length === 0 ? (
        <p className="text-[12.5px] mb-6" style={{ color: "var(--steel)" }}>No exited employees awaiting settlement.</p>
      ) : (
        <div className="space-y-2.5 mb-7">
          {pending.map((emp) => {
            const s = computeSettlement(emp);
            return (
              <div key={emp.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14px]">{emp.name}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{emp.jobTitle || "—"}{emp.department ? ` · ${emp.department}` : ""} · {emp.status}</p>
                  </div>
                  <p className="pl-mono font-medium text-[16px]">{fmtMoney(s.netSettlement)}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2.5 text-[12px]" style={{ color: "var(--steel)" }}>
                  <span>Leave encashment: {fmtMoney(s.leaveEncashment)}</span>
                  <span>Reimbursements: {fmtMoney(s.reimbursements)}</span>
                  <span>Loan recovery: −{fmtMoney(s.loanRecovery)}</span>
                </div>
                <button className="pl-btn pl-btn-primary px-3.5 py-2 mt-3" onClick={() => processFnF(emp)}>Process F&amp;F settlement</button>
              </div>
            );
          })}
        </div>
      )}

      <p className="pl-display font-semibold text-[15px] mb-3">Settled</p>
      {done.length === 0 ? (
        <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No settlements processed yet.</p>
      ) : (
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Settled amount", "Month"].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {done.map((emp) => {
              const rec = payroll.find((p) => p.employeeId === emp.id && p.isFnF);
              return (
                <tr key={emp.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2">{emp.name}</td>
                  <td className="py-2 pl-mono">{fmtMoney(rec?.netPay)}</td>
                  <td className="py-2 pl-mono">{monthLabel(rec?.month)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ================= HR ANALYTICS ================= */

function AnalyticsTab({ employees, leave, attendance, applicants, reviews, payroll }) {
  const activeEmployees = employees.filter((e) => e.status === "Active" || e.status === "On Leave");
  const total = employees.length;

  // Headcount by department
  const depts = [...new Set(employees.map((e) => e.department).filter(Boolean))].sort();
  const headcountByDept = depts.map((d) => ({ dept: d, count: employees.filter((e) => e.department === d && (e.status === "Active" || e.status === "On Leave")).length }));
  const maxDept = Math.max(...headcountByDept.map((d) => d.count), 1);

  // Headcount by status
  const statuses = ["Active", "On Leave", "Resigned", "Terminated"];
  const byStatus = statuses.map((s) => ({ status: s, count: employees.filter((e) => e.status === s).length }));

  // Attrition — trailing 6 months, using exitDate stamped when marked Resigned/Terminated
  const last6 = monthsBack(6);
  const attritionSeries = last6.map((m) => employees.filter((e) => e.exitDate && e.exitDate.slice(0, 7) === m).length);
  const exitedTotal = employees.filter((e) => e.status === "Resigned" || e.status === "Terminated").length;
  const attritionRate = pct(exitedTotal, total);

  // Hiring funnel
  const funnelStages = ["Applied", "Screening", "Interview", "Offer", "Hired", "Rejected"];
  const funnelCounts = funnelStages.map((s) => applicants.filter((a) => a.stage === s).length);
  const appliedTotal = applicants.length;
  const hiredTotal = applicants.filter((a) => a.stage === "Hired").length;
  const overallConversion = pct(hiredTotal, appliedTotal);
  const noShowTotal = applicants.filter((a) => a.joiningOutcome === "Did Not Join").length;
  const selectedTotal = applicants.filter((a) => a.stage === "Hired" || (a.joiningOutcome && a.joiningOutcome !== "Pending")).length;
  const noShowRate = pct(noShowTotal, selectedTotal);

  // Time to hire (days from appliedDate to today for Hired candidates, rough proxy since no hire-date field)
  const avgPipelineAge = applicants.length
    ? round1(avg(applicants.filter((a) => a.stage !== "Rejected").map((a) => daysBetween(a.appliedDate, todayISO()))))
    : 0;

  // Performance distribution
  const ratedReviews = reviews.map((r) => reviewOverallRating(r)).filter((n) => n > 0);
  const perfBuckets = [1, 2, 3, 4, 5].map((n) => ({ n, count: ratedReviews.filter((v) => Math.round(v) === n).length }));
  const maxPerfBucket = Math.max(...perfBuckets.map((b) => b.count), 1);
  const avgPerf = ratedReviews.length ? round1(avg(ratedReviews)) : 0;
  const pipCount = reviews.filter((r) => r.pip).length;

  // Payroll cost trend
  const payrollByMonth = last6.map((m) => round1(payroll.filter((p) => p.month === m).reduce((s, p) => s + (Number(p.netPay) || 0), 0)));
  const latestPayrollCost = payrollByMonth[payrollByMonth.length - 1] || 0;

  // Leave / absenteeism
  const approvedLeaveDays = leave.filter((l) => l.status === "Approved").reduce((s, l) => s + (Number(l.days) || 0), 0);
  const workingDaysEstimate = Math.max(total, 1) * 22; // rough monthly working-day baseline
  const absenteeismRate = pct(approvedLeaveDays, workingDaysEstimate);

  // Overtime — hours worked beyond 8/day, from attendance clock in/out
  function hoursFor(a) {
    if (!a.clockIn || !a.clockOut) return 0;
    const [ih, im] = a.clockIn.split(":").map(Number);
    const [oh, om] = a.clockOut.split(":").map(Number);
    const mins = (oh * 60 + om) - (ih * 60 + im);
    return mins > 0 ? mins / 60 : 0;
  }
  const totalOvertimeHours = round1(attendance.reduce((s, a) => s + Math.max(hoursFor(a) - 8, 0), 0));

  return (
    <div>
      <SectionHeader title="HR Analytics" subtitle="Headcount, attrition, hiring funnel, performance, and cost — computed live from your data" />

      <div className="grid grid-cols-4 gap-3 mb-8">
        {[
          { label: "Headcount", value: total, icon: Users },
          { label: "Attrition rate", value: `${attritionRate}%`, icon: TrendingDown },
          { label: "Hiring conversion", value: `${overallConversion}%`, icon: Target },
          { label: "Avg performance", value: avgPerf || "—", icon: Award },
        ].map((s) => (
          <div key={s.label} className="pl-card p-4">
            <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
            <p className="pl-display font-bold text-[24px] mt-2 leading-none">{s.value}</p>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Headcount */}
      <SectionHeader title="Headcount" subtitle={`${activeEmployees.length} active/on-leave across ${depts.length} department(s)`} />
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="pl-card p-5">
          <p className="pl-label">By department</p>
          {headcountByDept.length === 0 ? (
            <p className="text-[12.5px] mt-2" style={{ color: "var(--steel)" }}>No department data yet.</p>
          ) : (
            <div className="flex flex-col gap-2.5 mt-3">
              {headcountByDept.map((d) => <HBar key={d.dept} label={d.dept} value={d.count} max={maxDept} color="var(--ledger)" />)}
            </div>
          )}
        </div>
        <div className="pl-card p-5">
          <p className="pl-label">By status</p>
          <div className="flex flex-col gap-2.5 mt-3">
            {byStatus.map((s) => <HBar key={s.status} label={s.status} value={s.count} max={Math.max(...byStatus.map((x) => x.count), 1)} color="var(--steel)" />)}
          </div>
        </div>
      </div>

      {/* Attrition */}
      <SectionHeader title="Attrition" subtitle={`${exitedTotal} exit(s) on record · rate computed against total headcount ever added`} />
      <div className="pl-card p-5 mb-8">
        <p className="pl-label mb-2">Exits per month (last 6 months)</p>
        <TrendLine points={attritionSeries} color="var(--danger)" />
        <div className="flex justify-between mt-1">
          {last6.map((m) => <span key={m} className="pl-mono text-[10px]" style={{ color: "var(--steel)" }}>{m.slice(5)}</span>)}
        </div>
      </div>

      {/* Hiring funnel */}
      <SectionHeader title="Hiring funnel" subtitle={`${appliedTotal} candidate(s) total · avg ${avgPipelineAge || 0} days in active pipeline`} />
      {applicants.length === 0 ? (
        <EmptyState icon={Briefcase} title="No candidate data yet" hint="Funnel stats will appear once candidates are added in Recruitment." />
      ) : (
        <>
          <div className="pl-card p-5 mb-4 flex flex-col gap-2.5">
            {funnelStages.map((s, i) => (
              <HBar key={s} label={s} value={funnelCounts[i]} max={Math.max(...funnelCounts, 1)} color={s === "Rejected" ? "var(--danger)" : s === "Hired" ? "var(--ledger)" : "var(--gold)"} />
            ))}
          </div>
          {selectedTotal > 0 && (
            <div className="pl-card p-4 mb-8 flex items-center justify-between">
              <div>
                <p className="text-[13px]" style={{ color: "var(--steel)" }}>Offer/joining dropout — selected candidates who never actually joined</p>
                <p className="text-[11.5px] mt-0.5" style={{ color: "var(--steel)" }}>{noShowTotal} of {selectedTotal} selected candidates</p>
              </div>
              <p className="pl-display font-bold text-[22px]" style={{ color: noShowTotal ? "var(--danger)" : "var(--ledger)" }}>{noShowRate}%</p>
            </div>
          )}
        </>
      )}

      {/* Performance distribution */}
      <SectionHeader title="Performance distribution" subtitle={`${ratedReviews.length} rated review(s)${pipCount ? ` · ${pipCount} on PIP` : ""}`} />
      {ratedReviews.length === 0 ? (
        <EmptyState icon={Award} title="No rated reviews yet" hint="Scores appear here once reviews have goals, competencies, or a manager rating." />
      ) : (
        <div className="pl-card p-5 mb-8 flex flex-col gap-2.5">
          {perfBuckets.reverse().map((b) => <HBar key={b.n} label={`${b.n} star${b.n > 1 ? "s" : ""}`} value={b.count} max={maxPerfBucket} color="var(--gold)" />)}
        </div>
      )}

      {/* Payroll cost */}
      <SectionHeader title="Payroll cost trend" subtitle={`Latest run: ${fmtMoney(latestPayrollCost)} net`} />
      <div className="pl-card p-5 mb-8">
        <TrendLine points={payrollByMonth} color="var(--ledger)" />
        <div className="flex justify-between mt-1">
          {last6.map((m) => <span key={m} className="pl-mono text-[10px]" style={{ color: "var(--steel)" }}>{m.slice(5)}</span>)}
        </div>
      </div>

      {/* Absenteeism & overtime */}
      <SectionHeader title="Absenteeism & overtime" />
      <div className="grid grid-cols-2 gap-4">
        <div className="pl-card p-5">
          <p className="pl-label">Approved leave, est. absenteeism rate</p>
          <p className="pl-display font-bold text-[26px] mt-2">{absenteeismRate}%</p>
          <p className="text-[12px] mt-1" style={{ color: "var(--steel)" }}>{approvedLeaveDays} approved leave day(s) against an estimated {workingDaysEstimate} working days/month across headcount.</p>
        </div>
        <div className="pl-card p-5">
          <p className="pl-label">Total overtime logged</p>
          <p className="pl-display font-bold text-[26px] mt-2">{totalOvertimeHours}h</p>
          <p className="text-[12px] mt-1" style={{ color: "var(--steel)" }}>Hours worked beyond 8h/day across all logged attendance entries.</p>
        </div>
      </div>
    </div>
  );
}
/* ================= ONBOARDING ================= */

const DEFAULT_DOCS = ["Photo ID proof", "Address proof", "Educational certificates", "Previous employment relieving letter", "Passport-size photo"];
const DEFAULT_INDUCTION = ["HR policy briefing", "IT & systems setup", "Team introduction", "Workstation & tools setup", "Department-specific training"];
const BGV_STATUSES = ["Not Started", "In Progress", "Clear", "Discrepancy Found"];

function blankOnboarding(employee, template) {
  const docs = (template?.documents || DEFAULT_DOCS).map((name) => ({ id: uid(), name, status: "Pending" }));
  const induction = (template?.induction || DEFAULT_INDUCTION).map((task) => ({ id: uid(), task, done: false, date: "" }));
  return {
    id: uid(),
    employeeId: employee.id,
    department: employee.department || "",
    status: "Not Started",
    startedDate: todayISO(),
    joiningForm: { aadhaar: "", pan: "", bankAccountNumber: "", ifsc: "", bankName: "", emergencyContactName: "", emergencyContactPhone: "", address: "" },
    documents: docs,
    bgv: { status: "Not Started", vendor: "", notes: "" },
    assets: [],
    induction,
    esign: { signedName: "", signedDate: "", acknowledged: false },
  };
}

function onboardingProgress(rec) {
  const items = [];
  rec.documents.forEach((d) => items.push(d.status === "Verified"));
  rec.induction.forEach((i) => items.push(!!i.done));
  items.push(rec.bgv.status === "Clear");
  items.push(!!rec.esign.acknowledged);
  if (!items.length) return 0;
  return pct(items.filter(Boolean).length, items.length);
}

function OnboardingTab({ onboarding, setOnboarding, templates, setTemplates, employees }) {
  const [pickEmployeeId, setPickEmployeeId] = useState("");
  const [detailId, setDetailId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");

  const inOnboarding = new Set(onboarding.map((o) => o.employeeId));
  const eligibleEmployees = employees.filter((e) => !inOnboarding.has(e.id));

  async function startOnboarding() {
    const emp = employees.find((e) => e.id === pickEmployeeId);
    if (!emp) return;
    const template = templates.find((t) => t.department === emp.department);
    const rec = blankOnboarding(emp, template);
    await setOnboarding([rec, ...onboarding]);
    setPickEmployeeId("");
    setDetailId(rec.id);
  }

  async function patchRecord(id, patch) {
    await setOnboarding(onboarding.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  async function removeRecord(id) {
    await setOnboarding(onboarding.filter((r) => r.id !== id));
    if (detailId === id) setDetailId(null);
  }

  async function saveTemplate(rec) {
    const dept = rec.department || "General";
    const t = { department: dept, documents: rec.documents.map((d) => d.name), induction: rec.induction.map((i) => i.task) };
    const next = [t, ...templates.filter((x) => x.department !== dept)];
    await setTemplates(next);
  }

  const empName = (id) => employees.find((e) => e.id === id)?.name || "—";
  const detailRecord = onboarding.find((r) => r.id === detailId);
  const filtered = onboarding.filter((r) => !statusFilter || r.status === statusFilter);

  return (
    <div>
      <SectionHeader
        title="Onboarding"
        subtitle={`${onboarding.length} onboarding record(s) · ${onboarding.filter((r) => r.status === "Completed").length} completed`}
      />

      <div className="pl-card p-4 mb-6 flex items-end gap-3 flex-wrap">
        <Field label="Start onboarding for">
          <select className="pl-input" style={{ minWidth: 220 }} value={pickEmployeeId} onChange={(e) => setPickEmployeeId(e.target.value)}>
            <option value="">Select an employee…</option>
            {eligibleEmployees.map((e) => <option key={e.id} value={e.id}>{e.name} — {e.jobTitle || "—"}</option>)}
          </select>
        </Field>
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={startOnboarding} disabled={!pickEmployeeId}>
          <UserPlus size={14} /> Start onboarding
        </button>
        {templates.length > 0 && (
          <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>{templates.length} department template(s) saved — new records auto-fill from them.</p>
        )}
      </div>

      {onboarding.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3">
          <select className="pl-input" style={{ width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {["Not Started", "In Progress", "Completed"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      )}

      {onboarding.length === 0 ? (
        <EmptyState icon={UserPlus} title="No onboarding started" hint="Pick an employee above to kick off their joining checklist." />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((r) => {
            const progress = onboardingProgress(r);
            return (
              <div key={r.id} className="pl-card pl-stub p-4 cursor-pointer" onClick={() => setDetailId(r.id)}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14px]">{empName(r.employeeId)}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{r.department || "—"} · started {r.startedDate}</p>
                  </div>
                  <StatusStamp status={r.status} />
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px]" style={{ color: "var(--steel)" }}>Checklist progress</span>
                    <span className="pl-mono text-[11px]">{progress}%</span>
                  </div>
                  <div style={{ background: "var(--steel-bg)", borderRadius: 2, height: 8 }}>
                    <div style={{ width: `${progress}%`, background: progress === 100 ? "var(--ledger)" : "var(--gold)", height: "100%", borderRadius: 2 }} />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                  <IconBtn title="Open" onClick={(ev) => { ev.stopPropagation(); setDetailId(r.id); }}><ChevronRight size={13} /></IconBtn>
                  <IconBtn danger title="Remove" onClick={(ev) => { ev.stopPropagation(); removeRecord(r.id); }}><Trash2 size={13} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {detailRecord && (
        <OnboardingDetailPanel
          record={detailRecord}
          employeeName={empName(detailRecord.employeeId)}
          onPatch={(patch) => patchRecord(detailRecord.id, patch)}
          onSaveTemplate={() => saveTemplate(detailRecord)}
          onClose={() => setDetailId(null)}
        />
      )}
    </div>
  );
}

function OnboardingDetailPanel({ record, employeeName, onPatch, onSaveTemplate, onClose }) {
  const [form, setForm] = useState(record.joiningForm);
  const [newAsset, setNewAsset] = useState("");
  const [esignName, setEsignName] = useState(record.esign.signedName || "");

  async function saveForm() {
    await onPatch({ joiningForm: form, status: record.status === "Not Started" ? "In Progress" : record.status });
  }

  async function cycleDoc(id) {
    const order = ["Pending", "Submitted", "Verified"];
    const docs = record.documents.map((d) => {
      if (d.id !== id) return d;
      const next = order[(order.indexOf(d.status) + 1) % order.length];
      return { ...d, status: next };
    });
    await onPatch({ documents: docs, status: record.status === "Not Started" ? "In Progress" : record.status });
  }

  async function saveBgv(patch) {
    await onPatch({ bgv: { ...record.bgv, ...patch } });
  }

  async function addAsset() {
    if (!newAsset.trim()) return;
    await onPatch({ assets: [...record.assets, { id: uid(), name: newAsset, allocatedDate: todayISO(), acknowledged: false }] });
    setNewAsset("");
  }
  async function toggleAssetAck(id) {
    await onPatch({ assets: record.assets.map((a) => (a.id === id ? { ...a, acknowledged: !a.acknowledged } : a)) });
  }
  async function removeAsset(id) {
    await onPatch({ assets: record.assets.filter((a) => a.id !== id) });
  }

  async function toggleInduction(id) {
    await onPatch({
      induction: record.induction.map((i) => (i.id === id ? { ...i, done: !i.done, date: !i.done ? todayISO() : "" } : i)),
      status: record.status === "Not Started" ? "In Progress" : record.status,
    });
  }

  async function submitEsign() {
    if (!esignName.trim()) return;
    await onPatch({ esign: { signedName: esignName, signedDate: todayISO(), acknowledged: true } });
  }

  async function markCompleted() {
    await onPatch({ status: "Completed" });
  }

  const progress = onboardingProgress(record);

  return (
    <div className="fixed inset-0 flex items-center justify-end z-50" style={{ background: "rgba(28,35,33,0.35)" }} onClick={onClose}>
      <div className="pl-card pl-scrollbar h-full" style={{ width: 500, maxWidth: "94vw", borderRadius: 0, overflowY: "auto", background: "var(--paper)" }} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 flex items-start justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <p className="pl-display font-bold text-[19px]">{employeeName}</p>
            <p className="text-[12.5px] mt-0.5" style={{ color: "var(--steel)" }}>{record.department || "—"} · started {record.startedDate}</p>
            <div className="mt-2 flex items-center gap-2">
              <StatusStamp status={record.status} />
              <span className="pl-mono text-[12px]" style={{ color: "var(--steel)" }}>{progress}% complete</span>
            </div>
          </div>
          <IconBtn title="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>

        <div className="p-5 space-y-6">
          {/* Joining form */}
          <div>
            <p className="pl-label"><CreditCard size={11} className="inline mr-1" />Digital joining form</p>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              <input className="pl-input" placeholder="Aadhaar number" value={form.aadhaar} onChange={(e) => setForm({ ...form, aadhaar: e.target.value })} />
              <input className="pl-input" placeholder="PAN number" value={form.pan} onChange={(e) => setForm({ ...form, pan: e.target.value })} />
              <input className="pl-input" placeholder="Bank account number" value={form.bankAccountNumber} onChange={(e) => setForm({ ...form, bankAccountNumber: e.target.value })} />
              <input className="pl-input" placeholder="IFSC code" value={form.ifsc} onChange={(e) => setForm({ ...form, ifsc: e.target.value })} />
              <input className="pl-input" placeholder="Bank name" value={form.bankName} onChange={(e) => setForm({ ...form, bankName: e.target.value })} />
              <input className="pl-input" placeholder="Emergency contact name" value={form.emergencyContactName} onChange={(e) => setForm({ ...form, emergencyContactName: e.target.value })} />
              <input className="pl-input" placeholder="Emergency contact phone" value={form.emergencyContactPhone} onChange={(e) => setForm({ ...form, emergencyContactPhone: e.target.value })} />
            </div>
            <textarea className="pl-input mt-2" rows={2} placeholder="Current address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <button className="pl-btn pl-btn-ghost px-3 py-1.5 mt-2" style={{ fontSize: 12 }} onClick={saveForm}>Save joining form</button>
            <p className="text-[11px] mt-1" style={{ color: "var(--steel)" }}>Stored as plain records in this system — treat sensitive ID numbers accordingly for your real deployment.</p>
          </div>

          {/* Document checklist */}
          <div>
            <p className="pl-label">Document collection</p>
            <div className="space-y-1.5 mt-1.5">
              {record.documents.map((d) => (
                <div key={d.id} className="flex items-center justify-between pl-card p-2.5">
                  <span className="text-[12.5px]">{d.name}</span>
                  <button className="pl-btn pl-btn-ghost px-2 py-1" style={{ fontSize: 11 }} onClick={() => cycleDoc(d.id)}>
                    <StatusStamp status={d.status} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Background verification */}
          <div>
            <p className="pl-label"><ShieldCheck size={11} className="inline mr-1" />Background verification</p>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              <select className="pl-input" value={record.bgv.status} onChange={(e) => saveBgv({ status: e.target.value })}>
                {BGV_STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <input className="pl-input" placeholder="Vendor / agency" value={record.bgv.vendor} onChange={(e) => saveBgv({ vendor: e.target.value })} />
            </div>
            <textarea className="pl-input mt-2" rows={2} placeholder="Notes" value={record.bgv.notes} onChange={(e) => saveBgv({ notes: e.target.value })} />
          </div>

          {/* Asset allocation */}
          <div>
            <p className="pl-label"><Package size={11} className="inline mr-1" />Asset allocation</p>
            <div className="flex gap-2 mt-1.5">
              <input className="pl-input" placeholder="e.g. Laptop, ID card, SIM" value={newAsset} onChange={(e) => setNewAsset(e.target.value)} />
              <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={addAsset}>Add</button>
            </div>
            {record.assets.length > 0 && (
              <div className="space-y-1.5 mt-2">
                {record.assets.map((a) => (
                  <div key={a.id} className="flex items-center justify-between pl-card p-2.5">
                    <div>
                      <p className="text-[12.5px]">{a.name}</p>
                      <p className="text-[11px]" style={{ color: "var(--steel)" }}>Allocated {a.allocatedDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5 text-[11.5px]">
                        <input type="checkbox" checked={a.acknowledged} onChange={() => toggleAssetAck(a.id)} /> Acknowledged
                      </label>
                      <IconBtn danger title="Remove" onClick={() => removeAsset(a.id)}><Trash2 size={13} /></IconBtn>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Induction checklist */}
          <div>
            <p className="pl-label"><ClipboardList size={11} className="inline mr-1" />Induction checklist</p>
            <div className="space-y-1.5 mt-1.5">
              {record.induction.map((i) => (
                <label key={i.id} className="flex items-center justify-between pl-card p-2.5 cursor-pointer">
                  <span className="flex items-center gap-2 text-[12.5px]">
                    <input type="checkbox" checked={i.done} onChange={() => toggleInduction(i.id)} /> {i.task}
                  </span>
                  {i.date && <span className="text-[11px]" style={{ color: "var(--steel)" }}>{i.date}</span>}
                </label>
              ))}
            </div>
            <button className="pl-btn pl-btn-ghost px-2.5 py-1 mt-2" style={{ fontSize: 11.5 }} onClick={onSaveTemplate}>
              Save this checklist as the {record.department || "General"} template
            </button>
          </div>

          {/* E-sign */}
          <div>
            <p className="pl-label"><PenTool size={11} className="inline mr-1" />Acknowledgment</p>
            {record.esign.acknowledged ? (
              <p className="text-[12.5px]" style={{ color: "var(--ledger)" }}>Signed by {record.esign.signedName} on {record.esign.signedDate}.</p>
            ) : (
              <>
                <input className="pl-input" placeholder="Type full name to acknowledge" value={esignName} onChange={(e) => setEsignName(e.target.value)} />
                <button className="pl-btn pl-btn-ghost px-3 py-1.5 mt-2" style={{ fontSize: 12 }} onClick={submitEsign}>Record acknowledgment</button>
              </>
            )}
            <p className="text-[11px] mt-1" style={{ color: "var(--steel)" }}>A typed name is a simple in-app acknowledgment, not a legally binding e-signature.</p>
          </div>

          {record.status !== "Completed" && (
            <button className="pl-btn pl-btn-primary px-4 py-2 w-full" onClick={markCompleted}>Mark onboarding completed</button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= HR DOCUMENTS ================= */

const DOC_TYPES = [
  {
    id: "appointment", label: "Appointment Letter",
    fields: [{ key: "startDate", label: "Start date", type: "date" }, { key: "reportingManager", label: "Reporting manager", type: "text" }],
    build: (e, f) =>
`APPOINTMENT LETTER

Date: ${todayISO()}

Dear ${e.name},

We are pleased to confirm your appointment as ${e.jobTitle || "—"}${e.department ? ` in the ${e.department} department` : ""}, effective ${f.startDate || e.joinDate || "—"}.

Annual compensation: ${e.salary ? fmtMoney(e.salary) : "—"}
Reporting manager: ${f.reportingManager || "—"}

This appointment is subject to the terms discussed and the company's standard policies. We look forward to having you on the team.

Sincerely,
Human Resources`,
  },
  {
    id: "increment", label: "Increment Letter",
    fields: [{ key: "newSalary", label: "New annual salary", type: "number" }, { key: "effectiveDate", label: "Effective date", type: "date" }, { key: "reason", label: "Reason / basis", type: "text" }],
    build: (e, f) =>
`SALARY INCREMENT LETTER

Date: ${todayISO()}

Dear ${e.name},

We are pleased to inform you of a revision to your compensation, effective ${f.effectiveDate || todayISO()}.

Previous annual salary: ${e.salary ? fmtMoney(e.salary) : "—"}
Revised annual salary: ${f.newSalary ? fmtMoney(f.newSalary) : "—"}
${f.reason ? `Basis: ${f.reason}\n` : ""}
Congratulations, and thank you for your continued contribution.

Sincerely,
Human Resources`,
  },
  {
    id: "promotion", label: "Promotion Letter",
    fields: [{ key: "newTitle", label: "New job title", type: "text" }, { key: "effectiveDate", label: "Effective date", type: "date" }, { key: "newSalary", label: "New annual salary (optional)", type: "number" }],
    build: (e, f) =>
`PROMOTION LETTER

Date: ${todayISO()}

Dear ${e.name},

We are delighted to inform you that you have been promoted from ${e.jobTitle || "—"} to ${f.newTitle || "—"}, effective ${f.effectiveDate || todayISO()}.
${f.newSalary ? `\nRevised annual salary: ${fmtMoney(f.newSalary)}\n` : ""}
This promotion reflects the value of your contributions. We look forward to your continued success in this new role.

Sincerely,
Human Resources`,
  },
  {
    id: "warning", label: "Warning Letter",
    fields: [{ key: "incidentDate", label: "Incident date", type: "date" }, { key: "reason", label: "Reason", type: "textarea" }, { key: "nextSteps", label: "Expected corrective action", type: "textarea" }],
    build: (e, f) =>
`LETTER OF WARNING

Date: ${todayISO()}

Dear ${e.name},

This letter serves as formal notice regarding an incident on ${f.incidentDate || "—"}.

Details: ${f.reason || "—"}

Expected corrective action: ${f.nextSteps || "—"}

Please treat this matter seriously. Continued issues of this nature may result in further disciplinary action, up to and including termination of employment.

Sincerely,
Human Resources`,
  },
  {
    id: "experience", label: "Experience Letter",
    fields: [{ key: "lastWorkingDay", label: "Last working day", type: "date" }, { key: "conduct", label: "Conduct remark", type: "text" }],
    build: (e, f) =>
`EXPERIENCE LETTER

Date: ${todayISO()}

To Whom It May Concern,

This is to certify that ${e.name} was employed with us as ${e.jobTitle || "—"}${e.department ? ` in the ${e.department} department` : ""} from ${e.joinDate || "—"} to ${f.lastWorkingDay || "—"}.

During this period, their conduct and performance were ${f.conduct || "satisfactory"}.

We wish them continued success in their future endeavors.

Sincerely,
Human Resources`,
  },
  {
    id: "relieving", label: "Relieving Letter",
    fields: [{ key: "lastWorkingDay", label: "Last working day", type: "date" }],
    build: (e, f) =>
`RELIEVING LETTER

Date: ${todayISO()}

Dear ${e.name},

This is to confirm that you have been relieved of your duties as ${e.jobTitle || "—"} effective ${f.lastWorkingDay || "—"}, following the completion of your notice period and clearance formalities.

We thank you for your contributions during your tenure and wish you the very best in your future endeavors.

Sincerely,
Human Resources`,
  },
];

function docTypeById(id) {
  return DOC_TYPES.find((t) => t.id === id);
}

function HRDocumentsTab({ documents, setDocuments, employees, empById }) {
  const [employeeId, setEmployeeId] = useState("");
  const [typeId, setTypeId] = useState(DOC_TYPES[0].id);
  const [fields, setFields] = useState({});
  const [typeFilter, setTypeFilter] = useState("");
  const [signing, setSigning] = useState(null); // document id currently being signed

  const activeType = docTypeById(typeId);

  function updateField(key, value) {
    setFields({ ...fields, [key]: value });
  }

  async function generate() {
    const emp = empById(employeeId);
    if (!emp || !activeType) return;
    const text = activeType.build(emp, fields);
    const doc = { id: uid(), employeeId, type: typeId, typeLabel: activeType.label, fields, generatedDate: todayISO(), status: "Draft", signedName: "", signedDate: "" };
    await setDocuments([doc, ...documents]);
    downloadText(`${activeType.id}-${emp.name.replace(/\s+/g, "-").toLowerCase()}.txt`, text);
    setFields({});
  }

  function regenerate(doc) {
    const emp = empById(doc.employeeId);
    const type = docTypeById(doc.type);
    if (!emp || !type) return;
    downloadText(`${type.id}-${emp.name.replace(/\s+/g, "-").toLowerCase()}.txt`, type.build(emp, doc.fields));
  }

  async function markIssued(id) {
    await setDocuments(documents.map((d) => (d.id === id ? { ...d, status: "Issued" } : d)));
  }
  async function removeDoc(id) {
    await setDocuments(documents.filter((d) => d.id !== id));
  }
  async function submitSignature(id, name) {
    if (!name.trim()) return;
    await setDocuments(documents.map((d) => (d.id === id ? { ...d, status: "Acknowledged", signedName: name, signedDate: todayISO() } : d)));
    setSigning(null);
  }

  const filtered = documents.filter((d) => !typeFilter || d.type === typeFilter);

  return (
    <div>
      <SectionHeader title="HR Documents" subtitle={`${documents.length} document(s) generated`} />

      <div className="pl-card p-5 mb-6">
        <p className="pl-label mb-2">Generate a document</p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Employee">
            <select className="pl-input" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
              <option value="">Select…</option>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Document type">
            <select className="pl-input" value={typeId} onChange={(e) => { setTypeId(e.target.value); setFields({}); }}>
              {DOC_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </Field>
        </div>
        {activeType && activeType.fields.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            {activeType.fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" ? "col-span-2" : ""}>
                <Field label={f.label}>
                  {f.type === "textarea" ? (
                    <textarea className="pl-input" rows={2} value={fields[f.key] || ""} onChange={(e) => updateField(f.key, e.target.value)} />
                  ) : (
                    <input type={f.type} className="pl-input" value={fields[f.key] || ""} onChange={(e) => updateField(f.key, e.target.value)} />
                  )}
                </Field>
              </div>
            ))}
          </div>
        )}
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-4 py-2 mt-4" onClick={generate} disabled={!employeeId}>
          <Download size={14} /> Generate &amp; download
        </button>
        <p className="text-[11px] mt-2" style={{ color: "var(--steel)" }}>Downloads a plain-text letter ready to paste into your letterhead. Not a legally binding signed document.</p>
      </div>

      {documents.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3">
          <select className="pl-input" style={{ width: 180 }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="">All document types</option>
            {DOC_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </div>
      )}

      <p className="pl-display font-semibold text-[15px] mb-3">Document registry</p>
      {documents.length === 0 ? (
        <EmptyState icon={FileText} title="No documents yet" hint="Generate your first document above." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((d) => {
            const emp = empById(d.employeeId);
            const isSigning = signing === d.id;
            return (
              <div key={d.id} className="px-4 py-3" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-[13.5px] font-medium">{emp?.name || "—"} — {d.typeLabel}</p>
                    <p className="text-[12px]" style={{ color: "var(--steel)" }}>
                      Generated {d.generatedDate}{d.status === "Acknowledged" ? ` · signed by ${d.signedName} on ${d.signedDate}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusStamp status={d.status} />
                    <IconBtn title="Download again" onClick={() => regenerate(d)}><Download size={13} /></IconBtn>
                    {d.status === "Draft" && (
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => markIssued(d.id)}>Mark issued</button>
                    )}
                    {d.status === "Issued" && (
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => setSigning(isSigning ? null : d.id)}>
                        <PenTool size={11} className="inline mr-1" />Record signature
                      </button>
                    )}
                    <IconBtn danger title="Remove" onClick={() => removeDoc(d.id)}><Trash2 size={13} /></IconBtn>
                  </div>
                </div>
                {isSigning && <SignatureRow onSubmit={(name) => submitSignature(d.id, name)} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SignatureRow({ onSubmit }) {
  const [name, setName] = useState("");
  return (
    <div className="flex items-center gap-2 mt-2.5">
      <input className="pl-input" style={{ maxWidth: 240 }} placeholder="Type full name to sign" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => onSubmit(name)}>Confirm signature</button>
    </div>
  );
}

/* ================= WORKFORCE PLANNING ================= */

const REQ_PRIORITIES = ["High", "Medium", "Low"];
const REQ_STATUSES = ["Requested", "Approved", "In Recruitment", "Selected", "Filled", "On Hold"];

function blankPlan() {
  return { id: uid(), department: "", approvedHeadcount: 0, salaryBudgetAnnual: 0, period: currentMonth().slice(0, 4) };
}
function blankRequisition(departments) {
  return { id: uid(), department: departments[0] || "", jobTitle: "", positionsRequested: 1, priority: "Medium", justification: "", raisedDate: todayISO(), targetDate: "", status: "Requested", linkedJobId: "", filledDate: "" };
}

// TAT (turnaround time) status is computed, not stored — it always reflects
// today's date against the requisition's target, so it can't go stale the
// way a manually-set "status" column in a tracking sheet does.
function tatStatusFor(req, today = todayISO()) {
  if (req.status === "Filled") return "Completed";
  if (req.status === "On Hold") return "On Hold";
  if (req.targetDate && today > req.targetDate) return "Overdue";
  if (req.targetDate && daysBetween(today, req.targetDate) <= 7) return "Due Soon";
  return "In Process";
}
// Days elapsed from when the requisition was raised to either its actual
// fill date (if closed) or today (if still open) — the number your Excel
// "TAT-wise closing date" column was standing in for.
function requisitionTATDays(req, today = todayISO()) {
  const start = req.raisedDate || req.targetDate;
  if (!start) return null;
  const end = req.filledDate || today;
  return daysBetween(start, end);
}
// A rough ID generator for employees created outside the main Employees tab
// (e.g. converting a hired candidate) — mirrors the same EMP-#### scheme.
function generateEmployeeId(employees) {
  const nums = employees.map((e) => (e.employeeId || "").match(/(\d+)$/)).filter(Boolean).map((m) => parseInt(m[1], 10));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `EMP-${String(next).padStart(4, "0")}`;
}

function WorkforcePlanningTab({ plans, setPlans, requisitions, setRequisitions, employees, jobs, setJobs, applicants = [], onboarding = [] }) {
  const [view, setView] = useState("plans"); // plans | requisitions
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [planForm, setPlanForm] = useState(blankPlan());
  const [showReqForm, setShowReqForm] = useState(false);

  const departments = [...new Set([...employees.map((e) => e.department), ...plans.map((p) => p.department)].filter(Boolean))].sort();
  const [reqForm, setReqForm] = useState(blankRequisition(departments));

  function currentHeadcountFor(dept) {
    return employees.filter((e) => e.department === dept && (e.status === "Active" || e.status === "On Leave")).length;
  }
  function actualSalaryCostFor(dept) {
    return employees.filter((e) => e.department === dept && (e.status === "Active" || e.status === "On Leave")).reduce((s, e) => s + (Number(e.salary) || 0), 0);
  }

  // Auto-progresses a requisition's status by watching the hiring chain it's
  // linked to, instead of relying on someone remembering to update a status
  // dropdown by hand at each stage:
  //   In Recruitment -> Selected   (a hire exists against the linked job)
  //   Selected/In Recruitment -> Filled  (that hire's onboarding is Completed)
  useEffect(() => {
    if (!requisitions.length) return;
    let changed = false;
    const next = requisitions.map((req) => {
      if (!req.linkedJobId || req.status === "Filled" || req.status === "On Hold") return req;
      const linkedEmployees = employees.filter((e) => e.sourceJobId === req.linkedJobId);
      const anyOnboardingComplete = linkedEmployees.some((e) => onboarding.some((o) => o.employeeId === e.id && o.status === "Completed"));
      if (anyOnboardingComplete) {
        changed = true;
        return { ...req, status: "Filled", filledDate: req.filledDate || todayISO() };
      }
      const hiredApplicants = applicants.filter((a) => a.jobId === req.linkedJobId && a.stage === "Hired");
      if ((linkedEmployees.length > 0 || hiredApplicants.length > 0) && req.status === "In Recruitment") {
        changed = true;
        return { ...req, status: "Selected" };
      }
      return req;
    });
    if (changed) setRequisitions(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applicants, employees, onboarding, requisitions]);

  async function addPlan(e) {
    e.preventDefault();
    if (!planForm.department.trim()) return;
    await setPlans([{ ...planForm }, ...plans.filter((p) => p.department !== planForm.department)]);
    setPlanForm(blankPlan());
    setShowPlanForm(false);
  }
  async function removePlan(id) {
    await setPlans(plans.filter((p) => p.id !== id));
  }

  async function addRequisition(e) {
    e.preventDefault();
    if (!reqForm.department.trim() || !reqForm.jobTitle.trim()) return;
    await setRequisitions([{ ...reqForm, id: uid() }, ...requisitions]);
    setReqForm(blankRequisition(departments));
    setShowReqForm(false);
  }
  async function patchReq(id, patch) {
    await setRequisitions(requisitions.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  async function removeReq(id) {
    await setRequisitions(requisitions.filter((r) => r.id !== id));
  }
  async function openInRecruitment(req) {
    const job = { id: uid(), title: req.jobTitle, department: req.department, positions: req.positionsRequested, status: "Open", postedDate: todayISO() };
    await setJobs([job, ...jobs]);
    await patchReq(req.id, { status: "In Recruitment", linkedJobId: job.id });
  }

  const totalApproved = plans.reduce((s, p) => s + (Number(p.approvedHeadcount) || 0), 0);
  const totalCurrent = departments.reduce((s, d) => s + currentHeadcountFor(d), 0);
  const totalVacant = Math.max(totalApproved - totalCurrent, 0);
  const totalBudget = plans.reduce((s, p) => s + (Number(p.salaryBudgetAnnual) || 0), 0);
  const totalActualCost = departments.reduce((s, d) => s + actualSalaryCostFor(d), 0);
  const openRequisitions = requisitions.filter((r) => r.status !== "Filled").length;
  const overdueRequisitions = requisitions.filter((r) => tatStatusFor(r) === "Overdue").length;

  return (
    <div>
      <SectionHeader
        title="Workforce Planning"
        subtitle={`${plans.length} department plan(s) · ${requisitions.length} requisition(s)`}
        action={
          <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
            {[{ v: "plans", label: "Department plans" }, { v: "requisitions", label: "Hiring requisitions" }].map(({ v, label }) => (
              <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                {label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-4 gap-3 mb-7">
        {[
          { label: "Approved headcount", value: totalApproved, icon: Building2 },
          { label: "Current headcount", value: totalCurrent, icon: Users },
          { label: "Vacant positions", value: totalVacant, icon: UserPlus },
          { label: "Open requisitions", value: openRequisitions, icon: ClipboardList },
        ].map((s) => (
          <div key={s.label} className="pl-card p-4">
            <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
            <p className="pl-display font-bold text-[24px] mt-2 leading-none">{s.value}</p>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {overdueRequisitions > 0 && (
        <div className="pl-card p-4 mb-6 flex items-center gap-2.5" style={{ borderColor: "var(--danger-bg)" }} onClick={() => setView("requisitions")} role="button">
          <AlertTriangle size={15} color="var(--danger)" />
          <p className="text-[12.5px]" style={{ color: "var(--danger)" }}>
            {overdueRequisitions} requisition{overdueRequisitions > 1 ? "s are" : " is"} past its target close date — see Hiring requisitions below.
          </p>
        </div>
      )}

      {totalBudget > 0 && (
        <div className="pl-card p-4 mb-7 flex items-center justify-between flex-wrap gap-2">
          <p className="text-[13px]" style={{ color: "var(--steel)" }}>Salary budget vs. actual (annualized, current headcount)</p>
          <p className="pl-display font-semibold text-[16px]">
            {fmtMoney(totalActualCost)} <span style={{ color: "var(--steel)", fontWeight: 400 }}>of</span> {fmtMoney(totalBudget)}
            <span className="pl-mono text-[12px] ml-2" style={{ color: totalActualCost > totalBudget ? "var(--danger)" : "var(--ledger)" }}>
              ({totalActualCost > totalBudget ? "over" : "under"} by {fmtMoney(Math.abs(totalBudget - totalActualCost))})
            </span>
          </p>
        </div>
      )}

      {view === "plans" ? (
        <>
          <div className="flex items-center justify-between mb-3">
            <p className="pl-display font-semibold text-[15px]">Department plans</p>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowPlanForm((s) => !s)}>
              <Plus size={14} /> Add / update plan
            </button>
          </div>

          {showPlanForm && (
            <div className="pl-card p-4 mb-4 grid grid-cols-4 gap-3">
              <Field label="Department">
                <input className="pl-input" list="dept-list" value={planForm.department} onChange={(e) => setPlanForm({ ...planForm, department: e.target.value })} required />
                <datalist id="dept-list">{departments.map((d) => <option key={d} value={d} />)}</datalist>
              </Field>
              <Field label="Approved headcount"><input type="number" min="0" className="pl-input" value={planForm.approvedHeadcount} onChange={(e) => setPlanForm({ ...planForm, approvedHeadcount: Number(e.target.value) })} /></Field>
              <Field label="Salary budget (₹/yr)"><input type="number" min="0" className="pl-input" value={planForm.salaryBudgetAnnual} onChange={(e) => setPlanForm({ ...planForm, salaryBudgetAnnual: Number(e.target.value) })} /></Field>
              <Field label="Period"><input className="pl-input" placeholder="e.g. FY2026" value={planForm.period} onChange={(e) => setPlanForm({ ...planForm, period: e.target.value })} /></Field>
              <div className="flex items-end gap-2 col-span-4">
                <button type="button" onClick={addPlan} className="pl-btn pl-btn-primary px-3.5 py-2">Save plan</button>
                <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowPlanForm(false)}>Cancel</button>
              </div>
            </div>
          )}

          {plans.length === 0 ? (
            <EmptyState icon={Building2} title="No department plans yet" hint="Set an approved headcount and salary budget per department to track vacancies and budget variance." />
          ) : (
            <table className="w-full text-[13px]">
              <thead>
                <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
                  {["Department", "Approved", "Current", "Vacant", "Budget", "Actual cost", ""].map((h) => (
                    <th key={h} className="pl-label text-left py-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => {
                  const current = currentHeadcountFor(p.department);
                  const vacant = Math.max((Number(p.approvedHeadcount) || 0) - current, 0);
                  const actual = actualSalaryCostFor(p.department);
                  return (
                    <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="py-2">{p.department}</td>
                      <td className="py-2 pl-mono">{p.approvedHeadcount}</td>
                      <td className="py-2 pl-mono">{current}</td>
                      <td className="py-2 pl-mono" style={{ color: vacant > 0 ? "var(--rust)" : "var(--ink)" }}>{vacant}</td>
                      <td className="py-2 pl-mono">{fmtMoney(p.salaryBudgetAnnual)}</td>
                      <td className="py-2 pl-mono" style={{ color: actual > p.salaryBudgetAnnual ? "var(--danger)" : "var(--ink)" }}>{fmtMoney(actual)}</td>
                      <td className="py-2 text-right"><IconBtn danger title="Remove" onClick={() => removePlan(p.id)}><Trash2 size={13} /></IconBtn></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between mb-3">
            <p className="pl-display font-semibold text-[15px]">Hiring requisitions</p>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowReqForm((s) => !s)}>
              <Plus size={14} /> New requisition
            </button>
          </div>

          {showReqForm && (
            <div className="pl-card p-4 mb-4 grid grid-cols-3 gap-3">
              <Field label="Department">
                <input className="pl-input" list="dept-list2" value={reqForm.department} onChange={(e) => setReqForm({ ...reqForm, department: e.target.value })} required />
                <datalist id="dept-list2">{departments.map((d) => <option key={d} value={d} />)}</datalist>
              </Field>
              <Field label="Job title"><input className="pl-input" value={reqForm.jobTitle} onChange={(e) => setReqForm({ ...reqForm, jobTitle: e.target.value })} required /></Field>
              <Field label="Positions"><input type="number" min="1" className="pl-input" value={reqForm.positionsRequested} onChange={(e) => setReqForm({ ...reqForm, positionsRequested: Number(e.target.value) })} /></Field>
              <Field label="Priority">
                <select className="pl-input" value={reqForm.priority} onChange={(e) => setReqForm({ ...reqForm, priority: e.target.value })}>
                  {REQ_PRIORITIES.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field label="Raised date"><input type="date" className="pl-input" value={reqForm.raisedDate} onChange={(e) => setReqForm({ ...reqForm, raisedDate: e.target.value })} /></Field>
              <Field label="Target close date"><input type="date" className="pl-input" value={reqForm.targetDate} onChange={(e) => setReqForm({ ...reqForm, targetDate: e.target.value })} /></Field>
              <div className="col-span-3"><Field label="Justification"><textarea className="pl-input" rows={2} value={reqForm.justification} onChange={(e) => setReqForm({ ...reqForm, justification: e.target.value })} /></Field></div>
              <div className="flex items-end gap-2 col-span-3">
                <button type="button" onClick={addRequisition} className="pl-btn pl-btn-primary px-3.5 py-2">Submit requisition</button>
                <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowReqForm(false)}>Cancel</button>
              </div>
            </div>
          )}

          {requisitions.length === 0 ? (
            <EmptyState icon={ClipboardList} title="No requisitions yet" hint="Submit a manpower request to track it through approval and hiring." />
          ) : (
            <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
              {requisitions.map((r) => {
                const tat = tatStatusFor(r);
                const tatDays = requisitionTATDays(r);
                const linkedJob = jobs.find((j) => j.id === r.linkedJobId);
                return (
                  <div key={r.id} className="px-4 py-3 flex items-center justify-between flex-wrap gap-2" style={{ borderColor: "var(--border)" }}>
                    <div>
                      <p className="text-[13.5px] font-medium">{r.jobTitle} · {r.department}</p>
                      <p className="text-[12px]" style={{ color: "var(--steel)" }}>
                        {r.positionsRequested} position(s) · {r.priority} priority{r.raisedDate ? ` · raised ${r.raisedDate}` : ""}{r.targetDate ? ` · target ${r.targetDate}` : ""}
                      </p>
                      <p className="pl-mono text-[11px] mt-1" style={{ color: tat === "Overdue" ? "var(--danger)" : "var(--steel)" }}>
                        TAT: {tatDays !== null ? `${tatDays}d` : "—"} {r.status === "Filled" ? "(closed)" : "so far"}
                        {linkedJob ? ` · linked to "${linkedJob.title}"` : ""}
                      </p>
                      {r.justification && <p className="text-[11.5px] mt-0.5" style={{ color: "var(--steel)" }}>{r.justification}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusStamp status={r.status} />
                      <StatusStamp status={tat} />
                      <select className="pl-input" style={{ width: 130, fontSize: 12 }} value={r.status} onChange={(e) => patchReq(r.id, { status: e.target.value, filledDate: e.target.value === "Filled" ? (r.filledDate || todayISO()) : "" })}>
                        {REQ_STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                      {!r.linkedJobId && r.status !== "Filled" && (
                        <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => openInRecruitment(r)}>
                          <Briefcase size={11} className="inline mr-1" />Open in Recruitment
                        </button>
                      )}
                      <IconBtn danger title="Remove" onClick={() => removeReq(r.id)}><Trash2 size={13} /></IconBtn>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ================= EMPLOYEE ENGAGEMENT ================= */

const RECOGNITION_BADGES = ["Team Player", "Above & Beyond", "Innovation", "Customer First", "Great Mentorship"];
const SURVEY_TYPES = ["Pulse", "eNPS", "Custom"];

function defaultSurveyQuestions(type) {
  if (type === "Pulse") return [{ id: uid(), text: "How satisfied are you with your work this month?", kind: "scale5" }];
  if (type === "eNPS") return [{ id: uid(), text: "How likely are you to recommend working here to a friend or colleague?", kind: "scale10" }];
  return [];
}

function blankSurvey() {
  return { id: uid(), title: "", type: "Pulse", questions: defaultSurveyQuestions("Pulse"), responses: [], status: "Draft" };
}
function blankPoll() {
  return { id: uid(), question: "", options: [{ id: uid(), label: "" }, { id: uid(), label: "" }], status: "Open", createdDate: todayISO() };
}

function computeENPS(responses, questionId) {
  const scores = responses.map((r) => Number(r.answers[questionId])).filter((n) => !isNaN(n));
  if (!scores.length) return null;
  const promoters = scores.filter((s) => s >= 9).length;
  const detractors = scores.filter((s) => s <= 6).length;
  return Math.round(((promoters - detractors) / scores.length) * 100);
}

function nextOccurrence(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  const now = new Date();
  let next = new Date(now.getFullYear(), d.getMonth(), d.getDate());
  if (next < new Date(now.getFullYear(), now.getMonth(), now.getDate())) next.setFullYear(now.getFullYear() + 1);
  const daysAway = Math.round((next - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  return { next, daysAway, years: next.getFullYear() - d.getFullYear() };
}

function EngagementTab({ announcements, setAnnouncements, recognitions, setRecognitions, surveys, setSurveys, polls, setPolls, employees, empById }) {
  const [view, setView] = useState("announcements");

  const views = [
    { v: "announcements", label: "Announcements", icon: Megaphone },
    { v: "recognition", label: "Recognition", icon: Gift },
    { v: "surveys", label: "Surveys", icon: MessageSquare },
    { v: "polls", label: "Polls", icon: BarChart2 },
    { v: "dates", label: "Birthdays & Anniversaries", icon: Cake },
  ];

  return (
    <div>
      <SectionHeader
        title="Employee Engagement"
        subtitle="Announcements, recognition, pulse surveys, polls, and key dates"
        action={
          <div className="flex flex-wrap" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
            {views.map(({ v, label, icon: Icon }) => (
              <button key={v} onClick={() => setView(v)} className="pl-btn flex items-center gap-1.5" style={{ padding: "7px 11px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                <Icon size={12} /> {label}
              </button>
            ))}
          </div>
        }
      />

      {view === "announcements" && <AnnouncementsView announcements={announcements} setAnnouncements={setAnnouncements} />}
      {view === "recognition" && <RecognitionView recognitions={recognitions} setRecognitions={setRecognitions} employees={employees} empById={empById} />}
      {view === "surveys" && <SurveysView surveys={surveys} setSurveys={setSurveys} employees={employees} empById={empById} />}
      {view === "polls" && <PollsView polls={polls} setPolls={setPolls} employees={employees} empById={empById} />}
      {view === "dates" && <DatesView employees={employees} />}
    </div>
  );
}

function AnnouncementsView({ announcements, setAnnouncements }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", pinned: false });

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    await setAnnouncements([{ id: uid(), ...form, date: todayISO() }, ...announcements]);
    setForm({ title: "", body: "", pinned: false });
    setShowForm(false);
  }
  async function togglePin(id) {
    await setAnnouncements(announcements.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a)));
  }
  async function remove(id) {
    await setAnnouncements(announcements.filter((a) => a.id !== id));
  }

  const sorted = [...announcements].sort((a, b) => (b.pinned - a.pinned) || (b.date < a.date ? -1 : 1));

  return (
    <div>
      <div className="flex justify-end mb-3">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
          <Plus size={14} /> New announcement
        </button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 space-y-2.5">
          <input className="pl-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea className="pl-input" rows={3} placeholder="Message" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <label className="flex items-center gap-2 text-[12.5px]">
            <input type="checkbox" checked={form.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} /> Pin to top
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Post</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}
      {sorted.length === 0 ? (
        <EmptyState icon={Megaphone} title="No announcements yet" hint="Post something for the whole company to see." />
      ) : (
        <div className="space-y-2.5">
          {sorted.map((a) => (
            <div key={a.id} className="pl-card p-4" style={{ borderColor: a.pinned ? "var(--gold)" : "var(--border)" }}>
              <div className="flex items-start justify-between">
                <p className="pl-display font-semibold text-[14.5px]">{a.pinned && "📌 "}{a.title}</p>
                <span className="pl-mono text-[11px]" style={{ color: "var(--steel)" }}>{a.date}</span>
              </div>
              {a.body && <p className="text-[12.5px] mt-1.5">{a.body}</p>}
              <div className="flex gap-2 mt-2.5">
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => togglePin(a.id)}>{a.pinned ? "Unpin" : "Pin"}</button>
                <IconBtn danger title="Remove" onClick={() => remove(a.id)}><Trash2 size={12} /></IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RecognitionView({ recognitions, setRecognitions, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ fromId: employees[0]?.id || "", toId: "", badge: RECOGNITION_BADGES[0], message: "" });

  async function submit(e) {
    e.preventDefault();
    if (!form.toId) return;
    await setRecognitions([{ id: uid(), ...form, date: todayISO() }, ...recognitions]);
    setForm({ fromId: employees[0]?.id || "", toId: "", badge: RECOGNITION_BADGES[0], message: "" });
    setShowForm(false);
  }
  async function remove(id) {
    await setRecognitions(recognitions.filter((r) => r.id !== id));
  }

  const leaderboard = {};
  recognitions.forEach((r) => { leaderboard[r.toId] = (leaderboard[r.toId] || 0) + 1; });
  const topList = Object.entries(leaderboard).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div>
      <div className="flex justify-end mb-3">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
          <Plus size={14} /> Give recognition
        </button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 grid grid-cols-3 gap-2.5">
          <Field label="From">
            <select className="pl-input" value={form.fromId} onChange={(e) => setForm({ ...form, fromId: e.target.value })}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="To">
            <select className="pl-input" value={form.toId} onChange={(e) => setForm({ ...form, toId: e.target.value })} required>
              <option value="">Select…</option>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Badge">
            <select className="pl-input" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}>
              {RECOGNITION_BADGES.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <div className="col-span-3"><Field label="Message"><textarea className="pl-input" rows={2} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></Field></div>
          <div className="flex gap-2 col-span-3">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Send kudos</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {topList.length > 0 && (
        <div className="pl-card p-4 mb-5">
          <p className="pl-label mb-2">Most recognized this period</p>
          <div className="flex flex-col gap-2">
            {topList.map(([id, count]) => (
              <HBar key={id} label={empById(id)?.name || "—"} value={count} max={topList[0][1]} color="var(--gold)" />
            ))}
          </div>
        </div>
      )}

      {recognitions.length === 0 ? (
        <EmptyState icon={Gift} title="No recognition given yet" hint="Send someone a kudos to start the feed." />
      ) : (
        <div className="space-y-2">
          {recognitions.map((r) => (
            <div key={r.id} className="pl-card p-3.5 flex items-start justify-between">
              <div>
                <p className="text-[12.5px]">
                  <b>{empById(r.fromId)?.name || "—"}</b> → <b>{empById(r.toId)?.name || "—"}</b>
                  <span className="pl-stamp ml-2" style={{ color: "var(--gold)" }}>{r.badge}</span>
                </p>
                {r.message && <p className="text-[12px] mt-1" style={{ color: "var(--steel)" }}>{r.message}</p>}
                <p className="pl-mono text-[10.5px] mt-1" style={{ color: "var(--steel)" }}>{r.date}</p>
              </div>
              <IconBtn danger title="Remove" onClick={() => remove(r.id)}><Trash2 size={12} /></IconBtn>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SurveysView({ surveys, setSurveys, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankSurvey());
  const [openId, setOpenId] = useState(null);
  const [respondEmployee, setRespondEmployee] = useState(employees[0]?.id || "");
  const [answers, setAnswers] = useState({});

  function setType(type) {
    setForm({ ...form, type, questions: type === "Custom" ? form.questions : defaultSurveyQuestions(type) });
  }
  function addQuestion() {
    setForm({ ...form, questions: [...form.questions, { id: uid(), text: "", kind: "scale5" }] });
  }
  function updateQuestion(id, patch) {
    setForm({ ...form, questions: form.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) });
  }
  function removeQuestion(id) {
    setForm({ ...form, questions: form.questions.filter((q) => q.id !== id) });
  }
  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || form.questions.length === 0) return;
    await setSurveys([form, ...surveys]);
    setForm(blankSurvey());
    setShowForm(false);
  }
  async function patchSurvey(id, patch) {
    await setSurveys(surveys.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }
  async function removeSurvey(id) {
    await setSurveys(surveys.filter((s) => s.id !== id));
    if (openId === id) setOpenId(null);
  }
  async function submitResponse(survey) {
    if (!respondEmployee) return;
    const already = survey.responses.find((r) => r.employeeId === respondEmployee);
    const entry = { id: already?.id || uid(), employeeId: respondEmployee, answers, date: todayISO() };
    const nextResponses = already ? survey.responses.map((r) => (r.employeeId === respondEmployee ? entry : r)) : [...survey.responses, entry];
    await patchSurvey(survey.id, { responses: nextResponses });
    setAnswers({});
  }

  return (
    <div>
      <div className="flex justify-end mb-3">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
          <Plus size={14} /> New survey
        </button>
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-5 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Title"><input className="pl-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></Field>
            <Field label="Type">
              <select className="pl-input" value={form.type} onChange={(e) => setType(e.target.value)}>
                {SURVEY_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label" style={{ marginBottom: 0 }}>Questions</p>
              {form.type === "Custom" && (
                <button type="button" className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={addQuestion}><Plus size={12} className="inline mr-1" />Add question</button>
              )}
            </div>
            <div className="space-y-1.5 mt-1.5">
              {form.questions.map((q) => (
                <div key={q.id} className="flex items-center gap-1.5">
                  <input className="pl-input" placeholder="Question text" value={q.text} onChange={(e) => updateQuestion(q.id, { text: e.target.value })} disabled={form.type !== "Custom"} />
                  <select className="pl-input" style={{ width: 110 }} value={q.kind} onChange={(e) => updateQuestion(q.id, { kind: e.target.value })} disabled={form.type !== "Custom"}>
                    <option value="scale5">1–5 scale</option>
                    <option value="scale10">0–10 scale</option>
                    <option value="text">Free text</option>
                  </select>
                  {form.type === "Custom" && <IconBtn danger title="Remove" onClick={() => removeQuestion(q.id)}><Trash2 size={12} /></IconBtn>}
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Save survey</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {surveys.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No surveys yet" hint="Create a pulse check or eNPS survey to gather feedback." />
      ) : (
        <div className="space-y-3">
          {surveys.map((s) => {
            const isOpen = openId === s.id;
            const scaleQ = s.questions.find((q) => q.kind === "scale5" || q.kind === "scale10");
            const enpsScore = s.type === "eNPS" && scaleQ ? computeENPS(s.responses, scaleQ.id) : null;
            const avgScore = s.type === "Pulse" && scaleQ ? round1(avg(s.responses.map((r) => Number(r.answers[scaleQ.id])).filter((n) => !isNaN(n)))) : null;
            return (
              <div key={s.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14.5px]">{s.title}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{s.type} · {s.responses.length} response(s)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {enpsScore !== null && <span className="pl-mono text-[13px]" style={{ color: "var(--gold)" }}>eNPS {enpsScore}</span>}
                    {avgScore !== null && <span className="pl-mono text-[13px]" style={{ color: "var(--gold)" }}>{avgScore}/5</span>}
                    <StatusStamp status={s.status} />
                  </div>
                </div>
                <div className="flex gap-2 mt-2.5 flex-wrap">
                  {s.status === "Draft" && <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => patchSurvey(s.id, { status: "Active" })}>Activate</button>}
                  {s.status === "Active" && <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => patchSurvey(s.id, { status: "Closed" })}>Close</button>}
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => setOpenId(isOpen ? null : s.id)}>{isOpen ? "Hide" : "Respond / view results"}</button>
                  <IconBtn danger title="Remove" onClick={() => removeSurvey(s.id)}><Trash2 size={12} /></IconBtn>
                </div>

                {isOpen && (
                  <div className="mt-3 pt-3 space-y-3" style={{ borderTop: "1px solid var(--border)" }}>
                    {s.status === "Active" && (
                      <div className="pl-card p-3">
                        <p className="pl-label mb-1.5">Respond as</p>
                        <select className="pl-input mb-2" value={respondEmployee} onChange={(e) => setRespondEmployee(e.target.value)}>
                          {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                        {s.questions.map((q) => (
                          <div key={q.id} className="mb-2">
                            <p className="text-[12.5px] mb-1">{q.text}</p>
                            {q.kind === "text" ? (
                              <textarea className="pl-input" rows={2} value={answers[q.id] || ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} />
                            ) : q.kind === "scale5" ? (
                              <MiniStars value={Number(answers[q.id]) || 0} onChange={(v) => setAnswers({ ...answers, [q.id]: v })} />
                            ) : (
                              <select className="pl-input" style={{ width: 100 }} value={answers[q.id] || ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}>
                                <option value="">—</option>
                                {Array.from({ length: 11 }, (_, i) => i).map((n) => <option key={n} value={n}>{n}</option>)}
                              </select>
                            )}
                          </div>
                        ))}
                        <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => submitResponse(s)}>Submit response</button>
                      </div>
                    )}
                    {s.responses.filter((r) => s.questions.some((q) => q.kind === "text")).length > 0 && (
                      <div>
                        <p className="text-[11px] font-semibold" style={{ color: "var(--steel)" }}>OPEN-ENDED RESPONSES</p>
                        {s.responses.map((r) =>
                          s.questions.filter((q) => q.kind === "text" && r.answers[q.id]).map((q) => (
                            <p key={q.id + r.id} className="text-[12px] mt-1"><span style={{ color: "var(--steel)" }}>{empById(r.employeeId)?.name || "—"}:</span> {r.answers[q.id]}</p>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PollsView({ polls, setPolls, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankPoll());
  const [voter, setVoter] = useState(employees[0]?.id || "");

  function updateOption(id, label) {
    setForm({ ...form, options: form.options.map((o) => (o.id === id ? { ...o, label } : o)) });
  }
  function addOption() {
    setForm({ ...form, options: [...form.options, { id: uid(), label: "" }] });
  }
  function removeOption(id) {
    setForm({ ...form, options: form.options.filter((o) => o.id !== id) });
  }
  async function submit(e) {
    e.preventDefault();
    if (!form.question.trim() || form.options.some((o) => !o.label.trim())) return;
    await setPolls([{ ...form, options: form.options.map((o) => ({ ...o, voters: [] })) }, ...polls]);
    setForm(blankPoll());
    setShowForm(false);
  }
  async function vote(pollId, optionId) {
    if (!voter) return;
    await setPolls(polls.map((p) => {
      if (p.id !== pollId) return p;
      return { ...p, options: p.options.map((o) => ({ ...o, voters: o.id === optionId ? [...o.voters.filter((v) => v !== voter), voter] : o.voters.filter((v) => v !== voter) })) };
    }));
  }
  async function toggleStatus(id) {
    await setPolls(polls.map((p) => (p.id === id ? { ...p, status: p.status === "Open" ? "Closed" : "Open" } : p)));
  }
  async function removePoll(id) {
    await setPolls(polls.filter((p) => p.id !== id));
  }

  return (
    <div>
      <div className="flex justify-end mb-3">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
          <Plus size={14} /> New poll
        </button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 space-y-2.5">
          <input className="pl-input" placeholder="Poll question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} required />
          {form.options.map((o, i) => (
            <div key={o.id} className="flex items-center gap-1.5">
              <input className="pl-input" placeholder={`Option ${i + 1}`} value={o.label} onChange={(e) => updateOption(o.id, e.target.value)} required />
              {form.options.length > 2 && <IconBtn danger title="Remove" onClick={() => removeOption(o.id)}><Trash2 size={12} /></IconBtn>}
            </div>
          ))}
          <button type="button" className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={addOption}><Plus size={12} className="inline mr-1" />Add option</button>
          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Launch poll</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {polls.length === 0 ? (
        <EmptyState icon={BarChart2} title="No polls yet" hint="Launch a quick poll to get a read from the team." />
      ) : (
        <>
          <Field label="Voting as"><select className="pl-input mb-4" style={{ maxWidth: 220 }} value={voter} onChange={(e) => setVoter(e.target.value)}>{employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></Field>
          <div className="space-y-3">
            {polls.map((p) => {
              const totalVotes = p.options.reduce((s, o) => s + o.voters.length, 0);
              return (
                <div key={p.id} className="pl-card p-4">
                  <div className="flex items-start justify-between">
                    <p className="pl-display font-semibold text-[14.5px]">{p.question}</p>
                    <StatusStamp status={p.status} />
                  </div>
                  <div className="flex flex-col gap-2 mt-3">
                    {p.options.map((o) => (
                      <div key={o.id} className="flex items-center gap-2">
                        {p.status === "Open" && (
                          <input type="radio" name={`poll-${p.id}`} checked={o.voters.includes(voter)} onChange={() => vote(p.id, o.id)} />
                        )}
                        <div className="flex-1"><HBar label={o.label} value={o.voters.length} max={Math.max(...p.options.map((x) => x.voters.length), 1)} color="var(--ledger)" /></div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] mt-2" style={{ color: "var(--steel)" }}>{totalVotes} vote(s) total</p>
                  <div className="flex gap-2 mt-2.5">
                    <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => toggleStatus(p.id)}>{p.status === "Open" ? "Close poll" : "Reopen"}</button>
                    <IconBtn danger title="Remove" onClick={() => removePoll(p.id)}><Trash2 size={12} /></IconBtn>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function DatesView({ employees }) {
  const upcoming = [];
  employees.forEach((e) => {
    if (e.birthDate) {
      const occ = nextOccurrence(e.birthDate);
      if (occ && occ.daysAway <= 30) upcoming.push({ type: "Birthday", name: e.name, daysAway: occ.daysAway, date: occ.next, icon: Cake });
    }
    if (e.joinDate) {
      const occ = nextOccurrence(e.joinDate);
      if (occ && occ.daysAway <= 30 && occ.years >= 1) upcoming.push({ type: `Work anniversary (${occ.years}yr)`, name: e.name, daysAway: occ.daysAway, date: occ.next, icon: Gift });
    }
  });
  upcoming.sort((a, b) => a.daysAway - b.daysAway);

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Next 30 days</p>
      {upcoming.length === 0 ? (
        <EmptyState icon={Cake} title="Nothing coming up" hint="Add birth dates to employee profiles to surface upcoming birthdays here." />
      ) : (
        <div className="space-y-2">
          {upcoming.map((u, i) => (
            <div key={i} className="pl-card p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <u.icon size={15} color="var(--gold)" />
                <div>
                  <p className="text-[13px] font-medium">{u.name}</p>
                  <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>{u.type}</p>
                </div>
              </div>
              <span className="pl-mono text-[12px]" style={{ color: "var(--steel)" }}>
                {u.daysAway === 0 ? "Today" : u.daysAway === 1 ? "Tomorrow" : `in ${u.daysAway} days`}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= EMPLOYEE HELPDESK ================= */

const TICKET_CATEGORIES = ["Payroll", "IT & Systems", "HR Policy", "Benefits", "Facilities", "Grievance", "Other"];
const TICKET_PRIORITIES = ["Low", "Medium", "High", "Urgent"];
const SLA_HOURS = { Urgent: 4, High: 24, Medium: 48, Low: 120 };
const TICKET_STATUSES = ["Open", "In Progress", "Escalated", "Resolved", "Closed"];

function blankTicket(employees) {
  return {
    id: uid(), employeeId: employees[0]?.id || "", category: "HR Policy", subject: "", description: "",
    priority: "Medium", status: "Open", confidential: false, createdAt: new Date().toISOString(),
    assignedTo: "", escalatedTo: "", escalatedDate: "", resolutionNotes: "", resolvedDate: "", comments: [],
  };
}
function ticketDue(t) {
  return new Date(new Date(t.createdAt).getTime() + (SLA_HOURS[t.priority] || 48) * 3600000);
}
function isOverdue(t) {
  if (t.status === "Resolved" || t.status === "Closed") return false;
  return new Date() > ticketDue(t);
}

function HelpdeskTab({ tickets, setTickets, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankTicket(employees));
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [detailId, setDetailId] = useState(null);

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim()) return;
    await setTickets([form, ...tickets]);
    setForm(blankTicket(employees));
    setShowForm(false);
  }
  async function patch(id, p) {
    await setTickets(tickets.map((t) => (t.id === id ? { ...t, ...p } : t)));
  }
  async function remove(id) {
    await setTickets(tickets.filter((t) => t.id !== id));
    if (detailId === id) setDetailId(null);
  }

  const filtered = tickets.filter((t) => (!categoryFilter || t.category === categoryFilter) && (!statusFilter || t.status === statusFilter));
  const openCount = tickets.filter((t) => t.status !== "Resolved" && t.status !== "Closed").length;
  const overdueCount = tickets.filter(isOverdue).length;
  const resolvedTickets = tickets.filter((t) => t.resolvedDate);
  const avgResolutionHours = resolvedTickets.length
    ? round1(avg(resolvedTickets.map((t) => (new Date(t.resolvedDate) - new Date(t.createdAt)) / 3600000)))
    : 0;
  const byCategory = TICKET_CATEGORIES.map((c) => ({ c, count: tickets.filter((t) => t.category === c).length })).filter((x) => x.count > 0);

  const detailTicket = tickets.find((t) => t.id === detailId);

  return (
    <div>
      <SectionHeader
        title="Employee Helpdesk"
        subtitle={`${tickets.length} ticket(s) on record`}
        action={
          <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
            <Plus size={14} /> New ticket
          </button>
        }
      />

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Open tickets", value: openCount, icon: LifeBuoy },
          { label: "Overdue (past SLA)", value: overdueCount, icon: AlertTriangle },
          { label: "Avg resolution time", value: `${avgResolutionHours}h`, icon: Clock },
        ].map((s) => (
          <div key={s.label} className="pl-card p-4">
            <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
            <p className="pl-display font-bold text-[22px] mt-2 leading-none">{s.value}</p>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-6 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Raised by">
              <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
                {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </Field>
            <Field label="Category">
              <select className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {TICKET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Priority">
              <select className="pl-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {TICKET_PRIORITIES.map((p) => <option key={p}>{p} — {SLA_HOURS[p]}h SLA</option>)}
              </select>
            </Field>
          </div>
          <Field label="Subject"><input className="pl-input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></Field>
          <Field label="Description"><textarea className="pl-input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input type="checkbox" checked={form.confidential} onChange={(e) => setForm({ ...form, confidential: e.target.checked })} />
            <Lock size={12} /> Mark as a confidential grievance/complaint
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Submit ticket</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {byCategory.length > 0 && (
        <div className="pl-card p-4 mb-6">
          <p className="pl-label mb-2">Tickets by category</p>
          <div className="flex flex-col gap-2">
            {byCategory.map((c) => <HBar key={c.c} label={c.c} value={c.count} max={Math.max(...byCategory.map((x) => x.count))} color="var(--steel)" />)}
          </div>
        </div>
      )}

      {tickets.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3">
          <select className="pl-input" style={{ width: 160 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">All categories</option>
            {TICKET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className="pl-input" style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {TICKET_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      )}

      {tickets.length === 0 ? (
        <EmptyState icon={LifeBuoy} title="No tickets yet" hint="Submit a ticket above to start tracking employee queries." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((t) => {
            const overdue = isOverdue(t);
            return (
              <div key={t.id} className="px-4 py-3 flex items-center justify-between flex-wrap gap-2 cursor-pointer" style={{ borderColor: "var(--border)" }} onClick={() => setDetailId(t.id)}>
                <div>
                  <p className="text-[13.5px] font-medium flex items-center gap-1.5">
                    {t.confidential && <Lock size={12} color="var(--danger)" />}
                    {t.confidential ? "Confidential grievance" : t.subject}
                  </p>
                  <p className="text-[12px]" style={{ color: "var(--steel)" }}>
                    {empById(t.employeeId)?.name || "—"} · {t.category} · {t.priority} priority
                    {overdue && <span style={{ color: "var(--danger)" }}> · Overdue</span>}
                  </p>
                </div>
                <div className="flex items-center gap-2" onClick={(ev) => ev.stopPropagation()}>
                  <StatusStamp status={t.status} />
                  <IconBtn title="Open" onClick={() => setDetailId(t.id)}><ChevronRight size={13} /></IconBtn>
                  <IconBtn danger title="Remove" onClick={() => remove(t.id)}><Trash2 size={13} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {detailTicket && (
        <TicketDetailPanel ticket={detailTicket} employeeName={empById(detailTicket.employeeId)?.name || "—"} onPatch={(p) => patch(detailTicket.id, p)} onClose={() => setDetailId(null)} />
      )}
    </div>
  );
}

function TicketDetailPanel({ ticket, employeeName, onPatch, onClose }) {
  const [comment, setComment] = useState("");
  const [commentAuthor, setCommentAuthor] = useState("HR");
  const [escalateTo, setEscalateTo] = useState(ticket.escalatedTo || "");
  const [resolution, setResolution] = useState(ticket.resolutionNotes || "");
  const overdue = isOverdue(ticket);
  const due = ticketDue(ticket);

  async function addComment() {
    if (!comment.trim()) return;
    await onPatch({ comments: [...ticket.comments, { id: uid(), author: commentAuthor || "HR", text: comment, date: todayISO() }] });
    setComment("");
  }
  async function setStatus(status) {
    await onPatch({ status });
  }
  async function escalate() {
    await onPatch({ status: "Escalated", escalatedTo: escalateTo, escalatedDate: todayISO() });
  }
  async function resolve() {
    await onPatch({ status: "Resolved", resolutionNotes: resolution, resolvedDate: new Date().toISOString() });
  }

  return (
    <div className="fixed inset-0 flex items-center justify-end z-50" style={{ background: "rgba(28,35,33,0.35)" }} onClick={onClose}>
      <div className="pl-card pl-scrollbar h-full" style={{ width: 480, maxWidth: "94vw", borderRadius: 0, overflowY: "auto", background: "var(--paper)" }} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 flex items-start justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <p className="pl-display font-bold text-[17px] flex items-center gap-1.5">
              {ticket.confidential && <Lock size={14} color="var(--danger)" />}
              {ticket.confidential ? "Confidential grievance" : ticket.subject}
            </p>
            <p className="text-[12.5px] mt-0.5" style={{ color: "var(--steel)" }}>{employeeName} · {ticket.category} · {ticket.priority} priority</p>
            <div className="mt-2 flex items-center gap-2">
              <StatusStamp status={ticket.status} />
              <span className="pl-mono text-[11.5px]" style={{ color: overdue ? "var(--danger)" : "var(--steel)" }}>
                SLA due {due.toLocaleString()}{overdue ? " (overdue)" : ""}
              </span>
            </div>
          </div>
          <IconBtn title="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>

        <div className="p-5 space-y-5">
          {ticket.confidential && (
            <p className="text-[11.5px] pl-card p-2.5" style={{ color: "var(--danger)", borderColor: "var(--danger-bg)" }}>
              Marked confidential. In a real deployment this would be restricted to authorized HR staff only.
            </p>
          )}
          <div>
            <p className="pl-label">Description</p>
            <p className="text-[13px]">{ticket.description || "—"}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TICKET_STATUSES.map((s) => (
              <button key={s} onClick={() => setStatus(s)} className="pl-btn" style={{ fontSize: 11, padding: "4px 9px", border: "1px solid var(--border)", background: ticket.status === s ? "var(--ink)" : "transparent", color: ticket.status === s ? "#fff" : "var(--ink)" }}>
                {s}
              </button>
            ))}
          </div>

          <div>
            <p className="pl-label">Escalate</p>
            <div className="flex gap-2">
              <input className="pl-input" placeholder="Escalate to (name/team)" value={escalateTo} onChange={(e) => setEscalateTo(e.target.value)} />
              <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={escalate}>Escalate</button>
            </div>
            {ticket.escalatedTo && <p className="text-[11.5px] mt-1" style={{ color: "var(--steel)" }}>Escalated to {ticket.escalatedTo} on {ticket.escalatedDate}</p>}
          </div>

          <div>
            <p className="pl-label">Resolve</p>
            <textarea className="pl-input" rows={2} placeholder="Resolution notes" value={resolution} onChange={(e) => setResolution(e.target.value)} />
            <button className="pl-btn pl-btn-primary px-3 py-1.5 mt-2" style={{ fontSize: 12 }} onClick={resolve}>Mark resolved</button>
            {ticket.resolvedDate && <p className="text-[11.5px] mt-1" style={{ color: "var(--ledger)" }}>Resolved {new Date(ticket.resolvedDate).toLocaleString()}</p>}
          </div>

          <div>
            <p className="pl-label">Comments</p>
            {ticket.comments.length === 0 ? (
              <p className="text-[12px]" style={{ color: "var(--steel)" }}>No comments yet.</p>
            ) : (
              <div className="space-y-1.5 mb-2">
                {ticket.comments.map((c) => (
                  <div key={c.id} className="pl-card p-2.5 text-[12px]">
                    <p><b>{c.author}</b> <span style={{ color: "var(--steel)" }}>· {c.date}</span></p>
                    <p className="mt-0.5">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-1.5">
              <input className="pl-input" style={{ width: 90 }} placeholder="Name" value={commentAuthor} onChange={(e) => setCommentAuthor(e.target.value)} />
              <input className="pl-input" placeholder="Add a comment" value={comment} onChange={(e) => setComment(e.target.value)} />
              <button className="pl-btn pl-btn-ghost px-2.5" style={{ fontSize: 11.5 }} onClick={addComment}><Send size={12} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= EMPLOYEE SELF-SERVICE ================= */

const EXPENSE_CATEGORIES = ["Travel", "Meals", "Office Supplies", "Client Entertainment", "Training", "Other"];
const TAX_SECTIONS = ["80C", "80D", "80CCD(1B)", "HRA", "LTA", "Home Loan Interest", "Other"];

function blankExpenseClaim(employeeId) {
  return { id: uid(), employeeId, category: "Travel", amount: "", description: "", date: todayISO(), status: "Pending", receiptNote: "" };
}

function payslipText(emp, p) {
  const e = p.earnings || {}, d = p.deductions || {};
  return `PAYSLIP — ${monthLabel(p.month)}${p.isFnF ? " (Full & Final Settlement)" : ""}

Employee: ${emp.name} (${emp.employeeId})
Department: ${emp.department || "—"}
Designation: ${emp.jobTitle || "—"}

EARNINGS
Basic: ${fmtMoney(e.basic)}
HRA: ${fmtMoney(e.hra)}
Special allowance: ${fmtMoney(e.specialAllowance)}
Variable pay: ${fmtMoney(e.variablePay)}
Bonus: ${fmtMoney(e.bonus)}
Arrears: ${fmtMoney(e.arrears)}
Reimbursements: ${fmtMoney(e.reimbursements)}
${e.leaveEncashment ? `Leave encashment: ${fmtMoney(e.leaveEncashment)}\n` : ""}Gross earnings: ${fmtMoney(p.grossEarnings)}

DEDUCTIONS
Provident Fund: ${fmtMoney(d.pf)}
Professional tax: ${fmtMoney(d.professionalTax)}
TDS: ${fmtMoney(d.tds)}
Loan EMI: ${fmtMoney(d.loanEmi)}
Other: ${fmtMoney(d.other)}
Total deductions: ${fmtMoney(p.totalDeductions)}

NET PAY: ${fmtMoney(p.netPay)}
Status: ${p.status}

This is a system-generated payslip for record-keeping and is not a certified financial document.`;
}

function EmployeeSelfServiceTab({ employeeId, setEmployeeId, employees, setEmployees, leave, setLeave, attendance, setAttendance, payroll, tickets, setTickets, expenseClaims, setExpenseClaims, exits, setExits, holidays, leavePolicies, leaveBalances }) {
  const [view, setView] = useState("profile");
  const employee = employees.find((e) => e.id === employeeId);

  const views = [
    { v: "profile", label: "Profile" },
    { v: "payslips", label: "Payslips" },
    { v: "attendance", label: "Attendance" },
    { v: "leave", label: "Leave" },
    { v: "documents", label: "Documents" },
    { v: "tax", label: "Tax Declaration" },
    { v: "reimbursements", label: "Reimbursements" },
    { v: "tickets", label: "HR Tickets" },
    { v: "resignation", label: "Resignation" },
  ];

  if (employees.length === 0) {
    return <EmptyState icon={Users} title="No employees yet" hint="Add an employee record first — then their self-service space appears here." />;
  }

  return (
    <div>
      <SectionHeader
        title="Employee Self-Service"
        subtitle={employee ? `Viewing ${employee.name}'s workspace` : "Select an employee"}
        action={
          <select className="pl-input" style={{ minWidth: 200 }} value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
            {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        }
      />

      <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
        {views.map(({ v, label }) => (
          <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 11px", fontSize: 12, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
            {label}
          </button>
        ))}
      </div>

      {!employee ? (
        <EmptyState icon={Users} title="No employee selected" hint="Pick someone from the dropdown above." />
      ) : (
        <>
          {view === "profile" && <ESSProfile employee={employee} employees={employees} setEmployees={setEmployees} />}
          {view === "payslips" && <ESSPayslips employee={employee} payroll={payroll} />}
          {view === "attendance" && <ESSAttendance employee={employee} attendance={attendance} setAttendance={setAttendance} />}
          {view === "leave" && <ESSLeave employee={employee} leave={leave} setLeave={setLeave} holidays={holidays} leavePolicies={leavePolicies} leaveBalances={leaveBalances} />}
          {view === "documents" && <ESSDocuments employee={employee} />}
          {view === "tax" && <ESSTaxDeclaration employee={employee} setEmployees={setEmployees} employees={employees} />}
          {view === "reimbursements" && <ESSReimbursements employee={employee} expenseClaims={expenseClaims} setExpenseClaims={setExpenseClaims} />}
          {view === "tickets" && <ESSTickets employee={employee} tickets={tickets} setTickets={setTickets} />}
          {view === "resignation" && <ESSResignation employee={employee} exits={exits} setExits={setExits} />}
        </>
      )}
    </div>
  );
}

function ESSProfile({ employee, employees, setEmployees }) {
  const [email, setEmail] = useState(employee.email || "");
  const [newField, setNewField] = useState({ key: "", value: "" });
  const manager = employees.find((m) => m.id === employee.managerId);
  const customFields = employee.customFields || [];

  async function patch(p) {
    await setEmployees(employees.map((e) => (e.id === employee.id ? { ...e, ...p } : e)));
  }
  async function saveEmail() { await patch({ email }); }
  async function addField() {
    if (!newField.key.trim()) return;
    await patch({ customFields: [...customFields, { id: uid(), key: newField.key, value: newField.value }] });
    setNewField({ key: "", value: "" });
  }
  async function removeField(id) {
    await patch({ customFields: customFields.filter((f) => f.id !== id) });
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="pl-card p-4">
        <p className="pl-label mb-2">Core details (HR-managed)</p>
        <div className="text-[12.5px] space-y-1">
          <p><b>{employee.name}</b> · {employee.employeeId}</p>
          <p style={{ color: "var(--steel)" }}>{employee.jobTitle || "—"}{employee.department ? ` · ${employee.department}` : ""}</p>
          {manager && <p style={{ color: "var(--steel)" }}>Reports to {manager.name}</p>}
          <p style={{ color: "var(--steel)" }}>Joined {employee.joinDate || "—"}</p>
          <p className="pl-mono">{employee.salary ? fmtMoney(employee.salary) + "/yr" : "—"}</p>
        </div>
      </div>
      <div className="pl-card p-4">
        <p className="pl-label mb-2">Contact</p>
        <input className="pl-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <button className="pl-btn pl-btn-ghost px-3 py-1.5 mt-2" style={{ fontSize: 12 }} onClick={saveEmail}>Save email</button>
      </div>
      <div className="pl-card p-4 col-span-2">
        <p className="pl-label mb-2">My custom fields</p>
        {customFields.length > 0 && (
          <div className="space-y-1.5 mb-2">
            {customFields.map((f) => (
              <div key={f.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                <span><b>{f.key}:</b> {f.value}</span>
                <IconBtn danger title="Remove" onClick={() => removeField(f.id)}><Trash2 size={12} /></IconBtn>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-1.5">
          <input className="pl-input" placeholder="Field name" value={newField.key} onChange={(e) => setNewField({ ...newField, key: e.target.value })} />
          <input className="pl-input" placeholder="Value" value={newField.value} onChange={(e) => setNewField({ ...newField, value: e.target.value })} />
          <button className="pl-btn pl-btn-ghost px-3" style={{ fontSize: 12 }} onClick={addField}>Add</button>
        </div>
      </div>
    </div>
  );
}

function ESSPayslips({ employee, payroll }) {
  const mine = payroll.filter((p) => p.employeeId === employee.id).sort((a, b) => (a.month < b.month ? 1 : -1));
  return mine.length === 0 ? (
    <EmptyState icon={DollarSign} title="No payslips yet" hint="Payslips appear here once payroll has been run for you." />
  ) : (
    <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
      {mine.map((p) => (
        <div key={p.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
          <div>
            <p className="text-[13.5px] font-medium pl-mono">{monthLabel(p.month)}{p.isFnF && " (F&F)"}</p>
            <p className="text-[12px]" style={{ color: "var(--steel)" }}>Gross {fmtMoney(p.grossEarnings)} · Deductions {fmtMoney(p.totalDeductions)}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="pl-mono text-[13px] font-medium">{fmtMoney(p.netPay)}</span>
            <StatusStamp status={p.status} />
            <IconBtn title="Download" onClick={() => downloadText(`payslip-${p.month}.txt`, payslipText(employee, p))}><Download size={13} /></IconBtn>
          </div>
        </div>
      ))}
    </div>
  );
}

function ESSAttendance({ employee, attendance, setAttendance }) {
  const today = todayISO();
  const todaysEntry = attendance.find((a) => a.employeeId === employee.id && a.date === today);
  const mine = attendance.filter((a) => a.employeeId === employee.id).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 10);

  async function clockIn() {
    const time = new Date().toTimeString().slice(0, 5);
    if (todaysEntry) await setAttendance(attendance.map((a) => (a.id === todaysEntry.id ? { ...a, clockIn: time } : a)));
    else await setAttendance([{ id: uid(), employeeId: employee.id, date: today, clockIn: time, clockOut: "" }, ...attendance]);
  }
  async function clockOut() {
    if (!todaysEntry) return;
    const time = new Date().toTimeString().slice(0, 5);
    await setAttendance(attendance.map((a) => (a.id === todaysEntry.id ? { ...a, clockOut: time } : a)));
  }

  return (
    <div>
      <div className="pl-card p-4 mb-5 flex items-center gap-3 flex-wrap">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-4 py-2" onClick={clockIn}><LogIn size={14} /> Clock in</button>
        <button className="pl-btn pl-btn-ghost flex items-center gap-1.5 px-4 py-2" onClick={clockOut}><LogOutIcon size={14} /> Clock out</button>
        {todaysEntry && <p className="pl-mono text-[12px]" style={{ color: "var(--steel)" }}>Today: In {todaysEntry.clockIn || "—"} · Out {todaysEntry.clockOut || "—"}</p>}
      </div>
      <p className="pl-label mb-2">Recent attendance</p>
      {mine.length === 0 ? (
        <EmptyState icon={Clock} title="No attendance logged" hint="Clock in above to start your timesheet." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((a) => (
            <div key={a.id} className="flex items-center justify-between px-4 py-2.5 pl-mono text-[12.5px]" style={{ borderColor: "var(--border)" }}>
              <span>{a.date}</span><span>{a.clockIn || "—"} – {a.clockOut || "—"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ESSLeave({ employee, leave, setLeave, holidays, leavePolicies, leaveBalances }) {
  const [form, setForm] = useState({ type: "Planned", startDate: todayISO(), endDate: todayISO(), reason: "" });
  const mine = leave.filter((l) => l.employeeId === employee.id).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  function balanceFor(type) {
    return leaveBalance(employee.id, type, { leave, policies: leavePolicies, balances: leaveBalances, employee, year: new Date().getFullYear() });
  }

  async function submit(e) {
    e.preventDefault();
    const days = chargeableLeaveDays(form.startDate, form.endDate, holidays);
    await setLeave([{ id: uid(), employeeId: employee.id, employeeName: employee.name, ...form, days, status: "Pending", createdAt: Date.now() }, ...leave]);
    setForm({ type: "Planned", startDate: todayISO(), endDate: todayISO(), reason: "" });
  }

  return (
    <div>
      <div className="grid grid-cols-5 gap-2.5 mb-5">
        {LEAVE_TYPES.map((t) => {
          const policy = leavePolicyFor(t, leavePolicies);
          return (
            <div key={t} className="pl-card p-3.5">
              <p className="pl-label" style={{ marginBottom: 4 }}>{t}</p>
              <p className="pl-display font-bold text-[20px]">{balanceFor(t)}{policy.annualAllowance > 0 && <span className="text-[12px] font-normal" style={{ color: "var(--steel)" }}> / {policy.annualAllowance} days</span>}</p>
            </div>
          );
        })}
      </div>
      <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-2.5">
        <Field label="Type"><select className="pl-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{LEAVE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Start"><input type="date" className="pl-input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></Field>
        <Field label="End"><input type="date" className="pl-input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></Field>
        <Field label="Reason"><input className="pl-input" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} /></Field>
        <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2 col-span-4" style={{ width: "fit-content" }}>Apply for leave</button>
      </div>
      <p className="pl-label mb-2">My requests</p>
      {mine.length === 0 ? <EmptyState icon={CalendarDays} title="No leave requests yet" hint="Apply above — it'll show up here once submitted." /> : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((l) => (
            <div key={l.id} className="flex items-center justify-between px-4 py-2.5 text-[12.5px]" style={{ borderColor: "var(--border)" }}>
              <span>{l.type} · {l.startDate}→{l.endDate} ({l.days}d){l.reason ? ` — ${l.reason}` : ""}</span>
              <StatusStamp status={l.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ESSDocuments({ employee }) {
  const documents = employee.documents || [];
  return documents.length === 0 ? (
    <EmptyState icon={FileText} title="No documents on file" hint="Your HR-managed document vault will appear here once populated." />
  ) : (
    <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
      {documents.map((d) => (
        <div key={d.id} className="flex items-center justify-between px-4 py-2.5 text-[12.5px]" style={{ borderColor: "var(--border)" }}>
          <span>{d.name} <span style={{ color: "var(--steel)" }}>· {d.category}</span></span>
          <StatusStamp status={d.status} />
        </div>
      ))}
    </div>
  );
}

function ESSTaxDeclaration({ employee, employees, setEmployees }) {
  const existing = employee.taxDeclaration || { regime: "Old", items: [] };
  const [regime, setRegime] = useState(existing.regime);
  const [items, setItems] = useState(existing.items);
  const [newItem, setNewItem] = useState({ section: TAX_SECTIONS[0], amount: "" });

  function addItem() {
    if (!newItem.amount) return;
    setItems([...items, { id: uid(), ...newItem }]);
    setNewItem({ section: TAX_SECTIONS[0], amount: "" });
  }
  function removeItem(id) {
    setItems(items.filter((i) => i.id !== id));
  }
  async function save() {
    await setEmployees(employees.map((e) => (e.id === employee.id ? { ...e, taxDeclaration: { regime, items, submittedDate: todayISO() } } : e)));
  }

  const total = items.reduce((s, i) => s + (Number(i.amount) || 0), 0);

  return (
    <div className="pl-card p-4">
      <Field label="Tax regime">
        <select className="pl-input" style={{ maxWidth: 200 }} value={regime} onChange={(e) => setRegime(e.target.value)}>
          <option>Old</option><option>New</option>
        </select>
      </Field>
      <p className="pl-label mt-4 mb-1.5">Declared investments / exemptions</p>
      {items.length > 0 && (
        <div className="space-y-1.5 mb-2">
          {items.map((i) => (
            <div key={i.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
              <span>{i.section} — {fmtMoney(i.amount)}</span>
              <IconBtn danger title="Remove" onClick={() => removeItem(i.id)}><Trash2 size={12} /></IconBtn>
            </div>
          ))}
        </div>
      )}
      <div className="flex gap-1.5">
        <select className="pl-input" style={{ width: 160 }} value={newItem.section} onChange={(e) => setNewItem({ ...newItem, section: e.target.value })}>
          {TAX_SECTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="number" className="pl-input" placeholder="Amount" value={newItem.amount} onChange={(e) => setNewItem({ ...newItem, amount: e.target.value })} />
        <button className="pl-btn pl-btn-ghost px-3" style={{ fontSize: 12 }} onClick={addItem}>Add</button>
      </div>
      <p className="pl-mono text-[12.5px] mt-3">Total declared: {fmtMoney(total)}</p>
      <button className="pl-btn pl-btn-primary px-3.5 py-2 mt-3" onClick={save}>Save declaration</button>
      {existing.submittedDate && <p className="text-[11px] mt-1.5" style={{ color: "var(--steel)" }}>Last saved {existing.submittedDate}</p>}
    </div>
  );
}

function ESSReimbursements({ employee, expenseClaims, setExpenseClaims }) {
  const [form, setForm] = useState(blankExpenseClaim(employee.id));
  const mine = expenseClaims.filter((c) => c.employeeId === employee.id).sort((a, b) => (b.date < a.date ? -1 : 1));

  async function submit(e) {
    e.preventDefault();
    if (!form.amount) return;
    await setExpenseClaims([{ ...form, id: uid() }, ...expenseClaims]);
    setForm(blankExpenseClaim(employee.id));
  }

  return (
    <div>
      <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-2.5">
        <Field label="Category"><select className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Amount"><input type="number" className="pl-input" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></Field>
        <Field label="Date"><input type="date" className="pl-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Field>
        <Field label="Description"><input className="pl-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2 col-span-4" style={{ width: "fit-content" }}>Submit claim</button>
      </div>
      <p className="pl-label mb-2">My claims</p>
      {mine.length === 0 ? <EmptyState icon={CreditCard} title="No claims yet" hint="Submit a reimbursement claim above." /> : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((c) => (
            <div key={c.id} className="flex items-center justify-between px-4 py-2.5 text-[12.5px]" style={{ borderColor: "var(--border)" }}>
              <span>{c.category} · {fmtMoney(c.amount)} · {c.date}{c.description ? ` — ${c.description}` : ""}</span>
              <StatusStamp status={c.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ESSTickets({ employee, tickets, setTickets }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: "HR Policy", subject: "", description: "", priority: "Medium", confidential: false });
  const [openId, setOpenId] = useState(null);
  const mine = tickets.filter((t) => t.employeeId === employee.id);

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim()) return;
    await setTickets([{ ...blankTicket([employee]), ...form, employeeId: employee.id }, ...tickets]);
    setForm({ category: "HR Policy", subject: "", description: "", priority: "Medium", confidential: false });
    setShowForm(false);
  }

  return (
    <div>
      <div className="flex justify-end mb-3">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}><Plus size={14} /> Raise a ticket</button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <select className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{TICKET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
            <select className="pl-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{TICKET_PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
          </div>
          <input className="pl-input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
          <textarea className="pl-input" rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <label className="flex items-center gap-2 text-[12px]"><input type="checkbox" checked={form.confidential} onChange={(e) => setForm({ ...form, confidential: e.target.checked })} /><Lock size={11} /> Confidential</label>
          <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Submit</button>
        </div>
      )}
      {mine.length === 0 ? <EmptyState icon={LifeBuoy} title="No tickets raised" hint="Raise a ticket above if you need help from HR." /> : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((t) => (
            <div key={t.id} className="px-4 py-2.5" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setOpenId(openId === t.id ? null : t.id)}>
                <span className="text-[12.5px]">{t.confidential ? "Confidential grievance" : t.subject} <span style={{ color: "var(--steel)" }}>· {t.category}</span></span>
                <StatusStamp status={t.status} />
              </div>
              {openId === t.id && (
                <div className="mt-2 text-[12px]" style={{ color: "var(--steel)" }}>
                  {t.description || "—"}
                  {t.comments?.length > 0 && (
                    <div className="mt-1.5 space-y-1">
                      {t.comments.map((c) => <p key={c.id}><b>{c.author}:</b> {c.text}</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ESSResignation({ employee, exits, setExits }) {
  const myExit = exits.find((x) => x.employeeId === employee.id && x.status !== "Completed");
  const [form, setForm] = useState({ lastWorkingDay: "", reason: "", reasonType: "Voluntary" });

  async function submit(e) {
    e.preventDefault();
    if (!form.lastWorkingDay) return;
    const entry = {
      id: uid(), employeeId: employee.id, resignationDate: todayISO(), lastWorkingDay: form.lastWorkingDay,
      reason: form.reason, reasonType: form.reasonType, status: "Notice Period",
      clearance: { it: false, finance: false, hr: false, manager: false },
      assets: [], exitInterview: { conducted: false, date: "", feedback: "", rating: 0 },
      fnf: { status: "Pending", amount: "", notes: "" }, relievingIssued: false, experienceIssued: false, rehireEligible: true,
    };
    await setExits([entry, ...exits]);
  }

  if (myExit) {
    const noticeDays = daysBetween(myExit.resignationDate, myExit.lastWorkingDay);
    const daysLeft = daysBetween(todayISO(), myExit.lastWorkingDay);
    return (
      <div className="pl-card p-5">
        <p className="pl-label mb-2">Resignation on file</p>
        <StatusStamp status={myExit.status} />
        <p className="text-[13px] mt-2">Resigned {myExit.resignationDate} · last working day {myExit.lastWorkingDay} ({noticeDays} day notice)</p>
        <p className="text-[12.5px] mt-1" style={{ color: "var(--steel)" }}>{daysLeft > 0 ? `${daysLeft} day(s) remaining in notice period.` : "Notice period has ended."}</p>
        {myExit.reason && <p className="text-[12.5px] mt-2" style={{ color: "var(--steel)" }}>Reason: {myExit.reason}</p>}
        <p className="text-[11px] mt-3" style={{ color: "var(--steel)" }}>Full clearance and exit tracking is managed under the Exit Management module.</p>
      </div>
    );
  }

  return (
    <div className="pl-card p-4 space-y-2.5" style={{ maxWidth: 420 }}>
      <p className="pl-label">Submit resignation</p>
      <Field label="Last working day"><input type="date" className="pl-input" value={form.lastWorkingDay} onChange={(e) => setForm({ ...form, lastWorkingDay: e.target.value })} required /></Field>
      <Field label="Reason (optional)"><textarea className="pl-input" rows={2} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} /></Field>
      <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Submit resignation</button>
      <p className="text-[11px]" style={{ color: "var(--steel)" }}>This starts the exit workflow — HR will handle clearance, asset recovery, and final settlement from Exit Management.</p>
    </div>
  );
}

/* ================= MANAGER SELF-SERVICE ================= */

function blankSalaryRec(employeeId, managerId, currentSalary) {
  return { id: uid(), employeeId, managerId, currentSalary, recommendedSalary: "", justification: "", status: "Pending", date: todayISO() };
}

function ManagerSelfServiceTab({ employees, leave, setLeave, attendance, reviews, expenseClaims, setExpenseClaims, requisitions, setRequisitions, salaryRecs, setSalaryRecs, setEmployees }) {
  const [view, setView] = useState("team");
  const managers = employees.filter((e) => employees.some((x) => x.managerId === e.id));
  const [managerId, setManagerId] = useState(managers[0]?.id || "");
  const manager = employees.find((e) => e.id === managerId);
  const reports = employees.filter((e) => e.managerId === managerId);

  const views = [
    { v: "team", label: "Team & attendance" },
    { v: "approvals", label: "Approvals" },
    { v: "performance", label: "Performance" },
    { v: "calendar", label: "Leave calendar" },
    { v: "hiring", label: "Hiring requests" },
    { v: "salary", label: "Salary recommendations" },
    { v: "analytics", label: "Team analytics" },
  ];

  if (managers.length === 0) {
    return <EmptyState icon={Users} title="No managers found" hint="Assign a manager to at least one employee in Employees to use this view." />;
  }

  return (
    <div>
      <SectionHeader
        title="Manager Self-Service"
        subtitle={manager ? `${reports.length} direct report(s) under ${manager.name}` : "Select a manager"}
        action={
          <select className="pl-input" style={{ minWidth: 200 }} value={managerId} onChange={(e) => setManagerId(e.target.value)}>
            <option value="">Select a manager…</option>
            {managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        }
      />

      {!manager ? (
        <EmptyState icon={Users} title="No manager selected" hint="Pick a manager above to see their team." />
      ) : (
        <>
          <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
            {views.map(({ v, label }) => (
              <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 11px", fontSize: 12, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                {label}
              </button>
            ))}
          </div>

          {view === "team" && <MSSTeam reports={reports} attendance={attendance} />}
          {view === "approvals" && <MSSApprovals reports={reports} leave={leave} setLeave={setLeave} expenseClaims={expenseClaims} setExpenseClaims={setExpenseClaims} />}
          {view === "performance" && <MSSPerformance reports={reports} reviews={reviews} />}
          {view === "calendar" && <MSSCalendar reports={reports} leave={leave} />}
          {view === "hiring" && <MSSHiring manager={manager} requisitions={requisitions} setRequisitions={setRequisitions} />}
          {view === "salary" && <MSSSalary manager={manager} reports={reports} salaryRecs={salaryRecs} setSalaryRecs={setSalaryRecs} employees={employees} setEmployees={setEmployees} />}
          {view === "analytics" && <MSSAnalytics reports={reports} attendance={attendance} reviews={reviews} leave={leave} expenseClaims={expenseClaims} />}
        </>
      )}
    </div>
  );
}

function MSSTeam({ reports, attendance }) {
  const today = todayISO();
  if (reports.length === 0) return <EmptyState icon={Users} title="No direct reports" hint="This manager has no one reporting to them yet." />;
  return (
    <div className="grid grid-cols-2 gap-3">
      {reports.map((r) => {
        const entry = attendance.find((a) => a.employeeId === r.id && a.date === today);
        return (
          <div key={r.id} className="pl-card p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13.5px] font-medium">{r.name}</p>
                <p className="text-[12px]" style={{ color: "var(--steel)" }}>{r.jobTitle || "—"}{r.department ? ` · ${r.department}` : ""}</p>
              </div>
              <StatusStamp status={r.status} />
            </div>
            <p className="text-[12px] mt-2 pl-mono" style={{ color: entry ? "var(--ledger)" : "var(--steel)" }}>
              {entry ? `In ${entry.clockIn || "—"} · Out ${entry.clockOut || "—"}` : "Not clocked in today"}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function MSSApprovals({ reports, leave, setLeave, expenseClaims, setExpenseClaims }) {
  const reportIds = new Set(reports.map((r) => r.id));
  const pendingLeave = leave.filter((l) => reportIds.has(l.employeeId) && l.status === "Pending");
  const pendingExpense = expenseClaims.filter((c) => reportIds.has(c.employeeId) && c.status === "Pending");

  async function decideLeave(id, status) {
    await setLeave(leave.map((l) => (l.id === id ? { ...l, status } : l)));
  }
  async function decideExpense(id, status) {
    await setExpenseClaims(expenseClaims.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Pending leave requests</p>
      {pendingLeave.length === 0 ? (
        <p className="text-[12.5px] mb-6" style={{ color: "var(--steel)" }}>Nothing pending.</p>
      ) : (
        <div className="pl-card divide-y mb-6" style={{ borderColor: "var(--border)" }}>
          {pendingLeave.map((l) => (
            <div key={l.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
              <div>
                <p className="text-[13px] font-medium">{l.employeeName}</p>
                <p className="text-[12px]" style={{ color: "var(--steel)" }}>{l.type} · {l.startDate}→{l.endDate} ({l.days}d){l.reason ? ` — ${l.reason}` : ""}</p>
              </div>
              <div className="flex gap-1.5">
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5, color: "var(--ledger)" }} onClick={() => decideLeave(l.id, "Approved")}><Check size={12} className="inline mr-1" />Approve</button>
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5, color: "var(--danger)" }} onClick={() => decideLeave(l.id, "Rejected")}><X size={12} className="inline mr-1" />Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="pl-display font-semibold text-[15px] mb-3">Pending expense claims</p>
      {pendingExpense.length === 0 ? (
        <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>Nothing pending.</p>
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {pendingExpense.map((c) => (
            <div key={c.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
              <div>
                <p className="text-[13px] font-medium">{c.category} · {fmtMoney(c.amount)}</p>
                <p className="text-[12px]" style={{ color: "var(--steel)" }}>{c.date}{c.description ? ` — ${c.description}` : ""}</p>
              </div>
              <div className="flex gap-1.5">
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5, color: "var(--ledger)" }} onClick={() => decideExpense(c.id, "Approved")}><Check size={12} className="inline mr-1" />Approve</button>
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5, color: "var(--danger)" }} onClick={() => decideExpense(c.id, "Rejected")}><X size={12} className="inline mr-1" />Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MSSPerformance({ reports, reviews }) {
  if (reports.length === 0) return <EmptyState icon={Award} title="No direct reports" hint="Nothing to show yet." />;
  return (
    <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
      {reports.map((r) => {
        const myReviews = reviews.filter((x) => x.employeeId === r.id);
        const latest = myReviews[0];
        const overall = latest ? reviewOverallRating(latest) : null;
        return (
          <div key={r.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="text-[13px] font-medium">{r.name}</p>
              <p className="text-[12px]" style={{ color: "var(--steel)" }}>{myReviews.length} review(s) on file</p>
            </div>
            {overall !== null ? (
              <div className="flex items-center gap-1.5"><MiniStars value={overall} /><span className="pl-mono text-[12px]">{overall}/5</span></div>
            ) : (
              <span className="text-[12px]" style={{ color: "var(--steel)" }}>No reviews yet</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function MSSCalendar({ reports, leave }) {
  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const reportIds = new Set(reports.map((r) => r.id));
  const approved = leave.filter((l) => reportIds.has(l.employeeId) && l.status === "Approved");

  function whoOnLeave(day) {
    const d = new Date(year, month, day).toISOString().slice(0, 10);
    return approved.filter((l) => l.startDate <= d && l.endDate >= d);
  }

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  if (reports.length === 0) return <EmptyState icon={CalendarDays} title="No direct reports" hint="Nothing to show yet." />;

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">{now.toLocaleString("default", { month: "long", year: "numeric" })}</p>
      <div className="grid grid-cols-7 gap-1.5">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <p key={i} className="pl-label text-center" style={{ marginBottom: 2 }}>{d}</p>)}
        {cells.map((day, i) => {
          const onLeave = day ? whoOnLeave(day) : [];
          const isToday = day === now.getDate();
          return (
            <div key={i} className="pl-card" style={{ minHeight: 62, padding: 5, borderColor: isToday ? "var(--gold)" : "var(--border)" }}>
              {day && <p className="pl-mono text-[11px]" style={{ color: "var(--steel)" }}>{day}</p>}
              {onLeave.slice(0, 3).map((l) => (
                <p key={l.id} className="text-[9.5px] mt-0.5" style={{ color: "var(--rust)", lineHeight: 1.2 }}>{l.employeeName?.split(" ")[0]}</p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MSSHiring({ manager, requisitions, setRequisitions }) {
  const [form, setForm] = useState({ jobTitle: "", positionsRequested: 1, priority: "Medium", justification: "", targetDate: "" });
  const mine = requisitions.filter((r) => r.department === manager.department);

  async function submit(e) {
    e.preventDefault();
    if (!form.jobTitle.trim()) return;
    await setRequisitions([{ id: uid(), department: manager.department, status: "Requested", requestedBy: manager.name, linkedJobId: "", ...form }, ...requisitions]);
    setForm({ jobTitle: "", positionsRequested: 1, priority: "Medium", justification: "", targetDate: "" });
  }

  return (
    <div>
      <div className="pl-card p-4 mb-5 grid grid-cols-3 gap-2.5">
        <Field label="Job title"><input className="pl-input" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} required /></Field>
        <Field label="Positions"><input type="number" min="1" className="pl-input" value={form.positionsRequested} onChange={(e) => setForm({ ...form, positionsRequested: Number(e.target.value) })} /></Field>
        <Field label="Priority"><select className="pl-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{REQ_PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select></Field>
        <div className="col-span-2"><Field label="Justification"><textarea className="pl-input" rows={2} value={form.justification} onChange={(e) => setForm({ ...form, justification: e.target.value })} /></Field></div>
        <Field label="Target date"><input type="date" className="pl-input" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} /></Field>
        <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2 col-span-3" style={{ width: "fit-content" }}>Submit request</button>
      </div>
      <p className="pl-label mb-2">Requests for {manager.department || "your department"}</p>
      {mine.length === 0 ? <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No requests yet.</p> : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-4 py-2.5 text-[12.5px]" style={{ borderColor: "var(--border)" }}>
              <span>{r.jobTitle} · {r.positionsRequested} position(s) · {r.priority}</span>
              <StatusStamp status={r.status} />
            </div>
          ))}
        </div>
      )}
      <p className="text-[11px] mt-2" style={{ color: "var(--steel)" }}>Requests are also visible under Workforce Planning, where they can be approved and opened in Recruitment.</p>
    </div>
  );
}

function MSSSalary({ manager, reports, salaryRecs, setSalaryRecs, employees, setEmployees }) {
  const [employeeId, setEmployeeId] = useState(reports[0]?.id || "");
  const [recommended, setRecommended] = useState("");
  const [justification, setJustification] = useState("");
  const mine = salaryRecs.filter((s) => reports.some((r) => r.id === s.employeeId));

  async function submit(e) {
    e.preventDefault();
    const emp = employees.find((x) => x.id === employeeId);
    if (!emp || !recommended) return;
    await setSalaryRecs([{ ...blankSalaryRec(employeeId, manager.id, emp.salary), recommendedSalary: recommended, justification }, ...salaryRecs]);
    setRecommended(""); setJustification("");
  }
  async function decide(rec, status) {
    await setSalaryRecs(salaryRecs.map((s) => (s.id === rec.id ? { ...s, status } : s)));
    if (status === "Approved") {
      const emp = employees.find((e) => e.id === rec.employeeId);
      if (emp) {
        const historyEntry = { id: uid(), date: todayISO(), type: "Salary Change", fromDept: emp.department, toDept: emp.department, fromTitle: emp.jobTitle, toTitle: emp.jobTitle, notes: `Approved via manager recommendation: ${rec.justification || "—"}` };
        await setEmployees(employees.map((e) => (e.id === rec.employeeId ? { ...e, salary: rec.recommendedSalary, history: [historyEntry, ...(e.history || [])] } : e)));
      }
    }
  }

  if (reports.length === 0) return <EmptyState icon={DollarSign} title="No direct reports" hint="Nothing to recommend yet." />;

  return (
    <div>
      <div className="pl-card p-4 mb-5 grid grid-cols-3 gap-2.5">
        <Field label="Employee">
          <select className="pl-input" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
            {reports.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </Field>
        <Field label="Recommended salary"><input type="number" className="pl-input" value={recommended} onChange={(e) => setRecommended(e.target.value)} required /></Field>
        <Field label="Justification"><input className="pl-input" value={justification} onChange={(e) => setJustification(e.target.value)} /></Field>
        <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2 col-span-3" style={{ width: "fit-content" }}>Submit recommendation</button>
      </div>
      {mine.length === 0 ? <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No recommendations yet.</p> : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {mine.map((s) => {
            const emp = employees.find((e) => e.id === s.employeeId);
            return (
              <div key={s.id} className="flex items-center justify-between px-4 py-3" style={{ borderColor: "var(--border)" }}>
                <div>
                  <p className="text-[13px] font-medium">{emp?.name || "—"}</p>
                  <p className="text-[12px]" style={{ color: "var(--steel)" }}>{fmtMoney(s.currentSalary)} → {fmtMoney(s.recommendedSalary)}{s.justification ? ` — ${s.justification}` : ""}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusStamp status={s.status} />
                  {s.status === "Pending" && (
                    <>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11, color: "var(--ledger)" }} onClick={() => decide(s, "Approved")}>Approve</button>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11, color: "var(--danger)" }} onClick={() => decide(s, "Declined")}>Decline</button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MSSAnalytics({ reports, attendance, reviews, leave, expenseClaims }) {
  const reportIds = new Set(reports.map((r) => r.id));
  const today = todayISO();
  const presentToday = reports.filter((r) => attendance.some((a) => a.employeeId === r.id && a.date === today)).length;
  const ratings = reports.map((r) => {
    const rv = reviews.filter((x) => x.employeeId === r.id)[0];
    return rv ? reviewOverallRating(rv) : null;
  }).filter((n) => n !== null && n > 0);
  const avgRating = ratings.length ? round1(avg(ratings)) : 0;
  const pendingApprovals = leave.filter((l) => reportIds.has(l.employeeId) && l.status === "Pending").length + expenseClaims.filter((c) => reportIds.has(c.employeeId) && c.status === "Pending").length;

  return (
    <div className="grid grid-cols-4 gap-3">
      {[
        { label: "Team size", value: reports.length, icon: Users },
        { label: "Present today", value: `${presentToday}/${reports.length}`, icon: Clock },
        { label: "Avg team rating", value: avgRating || "—", icon: Award },
        { label: "Pending approvals", value: pendingApprovals, icon: ClipboardList },
      ].map((s) => (
        <div key={s.label} className="pl-card p-4">
          <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
          <p className="pl-display font-bold text-[22px] mt-2 leading-none">{s.value}</p>
          <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ================= EXIT MANAGEMENT ================= */

function blankExit(employee) {
  return {
    id: uid(), employeeId: employee.id, resignationDate: todayISO(), lastWorkingDay: "",
    reason: "", reasonType: "Voluntary", status: "Notice Period",
    clearance: { it: false, finance: false, hr: false, manager: false, notes: "" },
    assets: [], exitInterview: { conducted: false, date: "", feedback: "", rating: 0 },
    fnf: { status: "Pending", amount: "", notes: "" }, relievingIssued: false, experienceIssued: false, rehireEligible: true,
  };
}

function ExitManagementTab({ exits, setExits, employees, setEmployees, onboarding, empById }) {
  const [view, setView] = useState("active"); // active | alumni
  const [showForm, setShowForm] = useState(false);
  const [pickId, setPickId] = useState("");
  const [detailId, setDetailId] = useState(null);
  const [search, setSearch] = useState("");

  const exitedIds = new Set(exits.map((x) => x.employeeId));
  const eligible = employees.filter((e) => !exitedIds.has(e.id));

  async function startExit() {
    const emp = employees.find((e) => e.id === pickId);
    if (!emp) return;
    const rec = blankExit(emp);
    await setExits([rec, ...exits]);
    setPickId("");
    setShowForm(false);
    setDetailId(rec.id);
  }
  async function patchExit(id, p) {
    await setExits(exits.map((x) => (x.id === id ? { ...x, ...p } : x)));
  }
  async function removeExit(id) {
    await setExits(exits.filter((x) => x.id !== id));
    if (detailId === id) setDetailId(null);
  }
  async function completeExit(exit) {
    const emp = employees.find((e) => e.id === exit.employeeId);
    if (emp) {
      await setEmployees(employees.map((e) => (e.id === exit.employeeId ? { ...e, status: exit.reasonType === "Involuntary" ? "Terminated" : "Resigned", exitDate: exit.lastWorkingDay || todayISO() } : e)));
    }
    await patchExit(exit.id, { status: "Completed" });
  }

  const active = exits.filter((x) => x.status !== "Completed");
  const alumni = exits.filter((x) => x.status === "Completed").filter((x) => !search || (empById(x.employeeId)?.name || "").toLowerCase().includes(search.toLowerCase()));
  const detailExit = exits.find((x) => x.id === detailId);

  return (
    <div>
      <SectionHeader
        title="Exit Management"
        subtitle={`${active.length} active exit(s) · ${exits.filter((x) => x.status === "Completed").length} in the alumni database`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
              {[{ v: "active", label: "Active" }, { v: "alumni", label: "Alumni database" }].map(({ v, label }) => (
                <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                  {label}
                </button>
              ))}
            </div>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={eligible.length === 0}>
              <Plus size={14} /> Initiate resignation
            </button>
          </div>
        }
      />

      {showForm && (
        <div className="pl-card p-4 mb-6 flex items-end gap-3 flex-wrap">
          <Field label="Employee">
            <select className="pl-input" style={{ minWidth: 220 }} value={pickId} onChange={(e) => setPickId(e.target.value)}>
              <option value="">Select…</option>
              {eligible.map((e) => <option key={e.id} value={e.id}>{e.name} — {e.jobTitle || "—"}</option>)}
            </select>
          </Field>
          <button className="pl-btn pl-btn-primary px-3.5 py-2" onClick={startExit} disabled={!pickId}>Start exit process</button>
        </div>
      )}

      {view === "active" ? (
        active.length === 0 ? (
          <EmptyState icon={LogOutIcon} title="No active exits" hint="Initiate a resignation above to start the workflow." />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {active.map((x) => {
              const emp = empById(x.employeeId);
              const daysLeft = x.lastWorkingDay ? daysBetween(todayISO(), x.lastWorkingDay) : null;
              const clearedCount = Object.values(x.clearance).filter((v) => v === true).length;
              return (
                <div key={x.id} className="pl-card p-4 cursor-pointer" onClick={() => setDetailId(x.id)}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="pl-display font-semibold text-[14px]">{emp?.name || "—"}</p>
                      <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{emp?.jobTitle || "—"}{emp?.department ? ` · ${emp.department}` : ""}</p>
                    </div>
                    <StatusStamp status={x.status} />
                  </div>
                  <p className="text-[12px] mt-2" style={{ color: "var(--steel)" }}>
                    Resigned {x.resignationDate} · last day {x.lastWorkingDay || "—"}
                    {daysLeft !== null && daysLeft >= 0 && ` · ${daysLeft}d left`}
                  </p>
                  <p className="pl-mono text-[11.5px] mt-1.5" style={{ color: "var(--steel)" }}>Clearance {clearedCount}/4 · {x.assets.filter((a) => a.returned).length}/{x.assets.length || 0} assets returned</p>
                  <div className="flex gap-1.5 mt-3">
                    <IconBtn title="Open" onClick={(ev) => { ev.stopPropagation(); setDetailId(x.id); }}><ChevronRight size={13} /></IconBtn>
                    <IconBtn danger title="Remove" onClick={(ev) => { ev.stopPropagation(); removeExit(x.id); }}><Trash2 size={13} /></IconBtn>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <>
          <input className="pl-input mb-4" style={{ maxWidth: 260 }} placeholder="Search alumni by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
          {alumni.length === 0 ? (
            <EmptyState icon={Users} title="No alumni yet" hint="Completed exits will appear here." />
          ) : (
            <table className="w-full text-[13px]">
              <thead>
                <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
                  {["Name", "Last role", "Exit date", "Reason", "Rehire eligible"].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {alumni.map((x) => {
                  const emp = empById(x.employeeId);
                  return (
                    <tr key={x.id} className="cursor-pointer" style={{ borderBottom: "1px solid var(--border)" }} onClick={() => setDetailId(x.id)}>
                      <td className="py-2">{emp?.name || "—"}</td>
                      <td className="py-2">{emp?.jobTitle || "—"}{emp?.department ? ` · ${emp.department}` : ""}</td>
                      <td className="py-2 pl-mono">{x.lastWorkingDay || "—"}</td>
                      <td className="py-2">{x.reasonType}</td>
                      <td className="py-2">{x.rehireEligible ? <span style={{ color: "var(--ledger)" }}>Yes</span> : <span style={{ color: "var(--danger)" }}>No</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      )}

      {detailExit && (
        <ExitDetailPanel
          exit={detailExit} employee={empById(detailExit.employeeId)}
          onboardingRecord={onboarding.find((o) => o.employeeId === detailExit.employeeId)}
          onPatch={(p) => patchExit(detailExit.id, p)}
          onComplete={() => completeExit(detailExit)}
          onClose={() => setDetailId(null)}
        />
      )}
    </div>
  );
}

function ExitDetailPanel({ exit, employee, onboardingRecord, onPatch, onComplete, onClose }) {
  const [newAsset, setNewAsset] = useState("");

  async function saveBasics(p) { await onPatch(p); }
  async function toggleClearance(key) {
    await onPatch({ clearance: { ...exit.clearance, [key]: !exit.clearance[key] } });
  }
  async function loadAssetsFromOnboarding() {
    if (!onboardingRecord) return;
    const loaded = onboardingRecord.assets.map((a) => ({ id: uid(), name: a.name, returned: false }));
    await onPatch({ assets: [...exit.assets, ...loaded] });
  }
  async function addAsset() {
    if (!newAsset.trim()) return;
    await onPatch({ assets: [...exit.assets, { id: uid(), name: newAsset, returned: false }] });
    setNewAsset("");
  }
  async function toggleAssetReturned(id) {
    await onPatch({ assets: exit.assets.map((a) => (a.id === id ? { ...a, returned: !a.returned } : a)) });
  }
  async function removeAsset(id) {
    await onPatch({ assets: exit.assets.filter((a) => a.id !== id) });
  }
  async function saveInterview(p) { await onPatch({ exitInterview: { ...exit.exitInterview, ...p } }); }
  async function saveFnf(p) { await onPatch({ fnf: { ...exit.fnf, ...p } }); }

  function issueLetter(typeId) {
    if (!employee) return;
    const type = docTypeById(typeId);
    const text = type.build(employee, { lastWorkingDay: exit.lastWorkingDay, conduct: "satisfactory" });
    downloadText(`${typeId}-${employee.name.replace(/\s+/g, "-").toLowerCase()}.txt`, text);
    onPatch(typeId === "relieving" ? { relievingIssued: true } : { experienceIssued: true });
  }

  const clearedCount = Object.values(exit.clearance).filter((v) => v === true).length;
  const allCleared = clearedCount >= 4;

  return (
    <div className="fixed inset-0 flex items-center justify-end z-50" style={{ background: "rgba(28,35,33,0.35)" }} onClick={onClose}>
      <div className="pl-card pl-scrollbar h-full" style={{ width: 500, maxWidth: "94vw", borderRadius: 0, overflowY: "auto", background: "var(--paper)" }} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 flex items-start justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <p className="pl-display font-bold text-[19px]">{employee?.name || "—"}</p>
            <p className="text-[12.5px] mt-0.5" style={{ color: "var(--steel)" }}>{employee?.jobTitle || "—"}{employee?.department ? ` · ${employee.department}` : ""}</p>
            <div className="mt-2"><StatusStamp status={exit.status} /></div>
          </div>
          <IconBtn title="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>

        <div className="p-5 space-y-6">
          <div>
            <p className="pl-label">Notice period</p>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              <Field label="Resignation date"><input type="date" className="pl-input" value={exit.resignationDate} onChange={(e) => saveBasics({ resignationDate: e.target.value })} /></Field>
              <Field label="Last working day"><input type="date" className="pl-input" value={exit.lastWorkingDay} onChange={(e) => saveBasics({ lastWorkingDay: e.target.value })} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <select className="pl-input" value={exit.reasonType} onChange={(e) => saveBasics({ reasonType: e.target.value })}>
                <option>Voluntary</option><option>Involuntary</option>
              </select>
              <input className="pl-input" placeholder="Reason" value={exit.reason} onChange={(e) => saveBasics({ reason: e.target.value })} />
            </div>
          </div>

          <div>
            <p className="pl-label"><ShieldCheck size={11} className="inline mr-1" />Clearance ({clearedCount}/4)</p>
            <div className="grid grid-cols-2 gap-1.5 mt-1.5">
              {[["it", "IT"], ["finance", "Finance"], ["hr", "HR"], ["manager", "Manager"]].map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 text-[12.5px] pl-card px-3 py-2 cursor-pointer">
                  <input type="checkbox" checked={exit.clearance[key]} onChange={() => toggleClearance(key)} /> {label}
                </label>
              ))}
            </div>
            <textarea className="pl-input mt-2" rows={2} placeholder="Clearance notes" value={exit.clearance.notes} onChange={(e) => onPatch({ clearance: { ...exit.clearance, notes: e.target.value } })} />
          </div>

          <div>
            <p className="pl-label"><Package size={11} className="inline mr-1" />Asset recovery</p>
            {onboardingRecord?.assets?.length > 0 && (
              <button className="pl-btn pl-btn-ghost px-2.5 py-1 mb-1.5" style={{ fontSize: 11 }} onClick={loadAssetsFromOnboarding}>Load assets from onboarding</button>
            )}
            <div className="flex gap-1.5">
              <input className="pl-input" placeholder="Asset name" value={newAsset} onChange={(e) => setNewAsset(e.target.value)} />
              <button className="pl-btn pl-btn-ghost px-3" style={{ fontSize: 12 }} onClick={addAsset}>Add</button>
            </div>
            {exit.assets.length > 0 && (
              <div className="space-y-1.5 mt-2">
                {exit.assets.map((a) => (
                  <div key={a.id} className="flex items-center justify-between text-[12.5px] pl-card px-3 py-2">
                    <span>{a.name}</span>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5"><input type="checkbox" checked={a.returned} onChange={() => toggleAssetReturned(a.id)} /> Returned</label>
                      <IconBtn danger title="Remove" onClick={() => removeAsset(a.id)}><Trash2 size={12} /></IconBtn>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="pl-label"><MessageSquare size={11} className="inline mr-1" />Exit interview</p>
            <label className="flex items-center gap-2 text-[12.5px]">
              <input type="checkbox" checked={exit.exitInterview.conducted} onChange={(e) => saveInterview({ conducted: e.target.checked, date: e.target.checked ? todayISO() : "" })} /> Conducted
            </label>
            {exit.exitInterview.conducted && (
              <>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[11.5px]" style={{ color: "var(--steel)" }}>Would recommend working here:</span>
                  <MiniStars value={exit.exitInterview.rating} onChange={(v) => saveInterview({ rating: v })} />
                </div>
                <textarea className="pl-input mt-1.5" rows={2} placeholder="Feedback" value={exit.exitInterview.feedback} onChange={(e) => saveInterview({ feedback: e.target.value })} />
              </>
            )}
          </div>

          <div>
            <p className="pl-label"><DollarSign size={11} className="inline mr-1" />Full & final settlement</p>
            <div className="grid grid-cols-2 gap-2">
              <select className="pl-input" value={exit.fnf.status} onChange={(e) => saveFnf({ status: e.target.value })}>
                <option>Pending</option><option>Processed</option><option>Paid</option>
              </select>
              <input type="number" className="pl-input" placeholder="Amount" value={exit.fnf.amount} onChange={(e) => saveFnf({ amount: e.target.value })} />
            </div>
            <textarea className="pl-input mt-2" rows={2} placeholder="Notes" value={exit.fnf.notes} onChange={(e) => saveFnf({ notes: e.target.value })} />
          </div>

          <div>
            <p className="pl-label"><FileText size={11} className="inline mr-1" />Letters</p>
            <div className="flex gap-2">
              <button className="pl-btn pl-btn-ghost flex items-center gap-1.5 px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => issueLetter("relieving")}>
                <Download size={12} /> {exit.relievingIssued ? "Re-download relieving letter" : "Issue relieving letter"}
              </button>
              <button className="pl-btn pl-btn-ghost flex items-center gap-1.5 px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => issueLetter("experience")}>
                <Download size={12} /> {exit.experienceIssued ? "Re-download experience letter" : "Issue experience letter"}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-[12.5px]">
            <input type="checkbox" checked={exit.rehireEligible} onChange={(e) => onPatch({ rehireEligible: e.target.checked })} /> Eligible for rehire
          </label>

          {exit.status !== "Completed" && (
            <button className="pl-btn pl-btn-primary px-4 py-2 w-full" onClick={onComplete} disabled={!allCleared}>
              {allCleared ? "Mark exit completed" : `Complete all clearance items to finish (${clearedCount}/4)`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= STATUTORY COMPLIANCE ================= */

const CHALLAN_TYPES = ["PF", "ESI", "PT", "TDS", "LWF"];
const LWF_EMPLOYEE = 20, LWF_EMPLOYER = 40;

function esiEligible(gross) {
  return gross > 0 && gross <= 21000;
}
function esiEmployeeContribution(gross) {
  return esiEligible(gross) ? Math.round(gross * 0.0075) : 0;
}
function esiEmployerContribution(gross) {
  return esiEligible(gross) ? Math.round(gross * 0.0325) : 0;
}
function yearsOfService(joinDate, endDate) {
  if (!joinDate) return 0;
  const start = new Date(joinDate);
  const end = endDate ? new Date(endDate) : new Date();
  return Math.max((end - start) / (365.25 * 86400000), 0);
}
function gratuityEstimate(basicMonthly, years) {
  if (years < 5) return 0;
  return Math.round((15 / 26) * basicMonthly * years);
}
function blankChallan(month) {
  return { id: uid(), type: "PF", month, dueDate: "", amount: "", status: "Pending", challanNumber: "", filedDate: "", notes: "" };
}
function financialYearOf(monthStr) {
  const [y, m] = monthStr.split("-").map(Number);
  return m >= 4 ? `FY${y}-${String(y + 1).slice(2)}` : `FY${y - 1}-${String(y).slice(2)}`;
}

function ComplianceTab({ payroll, employees, empById, challans, setChallans, gratuityPayouts, setGratuityPayouts, bonusRecords, setBonusRecords, exits }) {
  const [view, setView] = useState("overview");
  const [month, setMonth] = useState(currentMonth());
  const inMonth = payroll.filter((p) => p.month === month);
  const activeEmployees = employees.filter((emp) => emp.status !== "Terminated" && emp.status !== "Resigned");

  const totals = inMonth.reduce((acc, p) => {
    acc.pfEmployee += p.deductions.pf || 0;
    acc.pt += p.deductions.professionalTax || 0;
    acc.tds += p.deductions.tds || 0;
    acc.esiEmployee += esiEmployeeContribution(p.grossEarnings);
    acc.esiEmployer += esiEmployerContribution(p.grossEarnings);
    return acc;
  }, { pfEmployee: 0, pt: 0, tds: 0, esiEmployee: 0, esiEmployer: 0 });
  const pfEmployer = totals.pfEmployee; // standard 12% employer match assumption
  const [, mm] = month.split("-");
  const lwfApplicable = mm === "06" || mm === "12";
  const lwfTotal = lwfApplicable ? activeEmployees.length * (LWF_EMPLOYEE + LWF_EMPLOYER) : 0;

  const gratuityLiability = activeEmployees.reduce((s, emp) => {
    const years = yearsOfService(emp.joinDate);
    const basic = ctcBreakup(emp.salary).basic;
    return s + gratuityEstimate(basic, years);
  }, 0);
  const gratuityEligibleCount = activeEmployees.filter((emp) => yearsOfService(emp.joinDate) >= 5).length;

  const currentFY = financialYearOf(month);
  const bonusProvisioned = bonusRecords.filter((b) => b.financialYear === currentFY && b.status === "Provisioned").reduce((s, b) => s + b.bonusAmount, 0);

  const views = [
    { v: "overview", label: "Overview" },
    { v: "pfesi", label: "PF · ESI · PT" },
    { v: "tds", label: "TDS · Form 16" },
    { v: "bonusgratuity", label: "Bonus · Gratuity" },
    { v: "challans", label: "Challans & Reminders" },
  ];

  return (
    <div>
      <SectionHeader
        title="Statutory Compliance"
        subtitle="PF, ESI, professional tax, TDS, LWF, gratuity, and bonus — computed from payroll, with challan tracking and due-date reminders"
      />
      <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
        {views.map(({ v, label }) => (
          <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
            {label}
          </button>
        ))}
      </div>

      {view !== "challans" && (
        <div className="pl-card p-4 mb-6 flex items-end gap-3">
          <Field label="Month"><input type="month" className="pl-input" value={month} onChange={(e) => setMonth(e.target.value)} /></Field>
          <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>
            {inMonth.length > 0 ? `${inMonth.length} payroll record(s) for ${monthLabel(month)}` : `No payroll run yet for ${monthLabel(month)} — run it under Payroll first.`}
          </p>
        </div>
      )}

      {view === "overview" && (
        <>
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: "PF (employee + employer)", value: fmtMoney(totals.pfEmployee + pfEmployer), icon: Landmark },
              { label: "ESI (employee + employer)", value: fmtMoney(totals.esiEmployee + totals.esiEmployer), icon: ShieldCheck },
              { label: "Professional Tax", value: fmtMoney(totals.pt), icon: Receipt },
              { label: "TDS withheld", value: fmtMoney(totals.tds), icon: Calculator },
            ].map((s) => (
              <div key={s.label} className="pl-card p-4">
                <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
                <p className="pl-display font-bold text-[19px] mt-2 leading-none">{s.value}</p>
                <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="pl-card p-4">
              <p className="pl-display font-bold text-[19px]">{fmtMoney(lwfTotal)}</p>
              <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>LWF this month{lwfApplicable ? "" : " (not due — half-yearly, Jun/Dec)"}</p>
            </div>
            <div className="pl-card p-4">
              <p className="pl-display font-bold text-[19px]">{fmtMoney(gratuityLiability)}</p>
              <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>Gratuity liability — {gratuityEligibleCount} eligible employee(s) (5+ yrs)</p>
            </div>
            <div className="pl-card p-4">
              <p className="pl-display font-bold text-[19px]">{fmtMoney(bonusProvisioned)}</p>
              <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>Bonus provisioned — {currentFY}</p>
            </div>
          </div>
          <p className="text-[11.5px]" style={{ color: "var(--steel)" }}>
            PF is calculated at 12% of Basic (employee + matching employer share). ESI applies where gross monthly pay is ≤ 21,000, at 0.75% employee / 3.25% employer. LWF is a small flat contribution due half-yearly. Gratuity uses the standard (15/26 × last drawn basic × years of service) formula for employees past 5 years. These are standard statutory formulas — always confirm current rates, ceilings, and your state's PT slab before filing, as these change periodically and PT varies by state.
          </p>
        </>
      )}

      {view === "pfesi" && (
        <PfEsiRegister inMonth={inMonth} empById={empById} month={month} />
      )}

      {view === "tds" && (
        <TdsForm16View payroll={payroll} employees={employees} month={month} />
      )}

      {view === "bonusgratuity" && (
        <BonusGratuityView
          employees={employees} activeEmployees={activeEmployees} empById={empById}
          bonusRecords={bonusRecords} setBonusRecords={setBonusRecords}
          gratuityPayouts={gratuityPayouts} setGratuityPayouts={setGratuityPayouts}
          exits={exits} currentFY={currentFY}
        />
      )}

      {view === "challans" && (
        <ChallansView challans={challans} setChallans={setChallans} payroll={payroll} employees={activeEmployees} />
      )}
    </div>
  );
}

function PfEsiRegister({ inMonth, empById, month }) {
  function exportCSV() {
    downloadCSV(
      `pf-esi-pt-register-${month}.csv`,
      inMonth.map((p) => {
        const emp = empById(p.employeeId);
        const esiE = esiEmployeeContribution(p.grossEarnings), esiR = esiEmployerContribution(p.grossEarnings);
        return {
          employee: emp?.name || "", employeeId: emp?.employeeId || "", grossEarnings: p.grossEarnings,
          pfEmployee: p.deductions.pf, pfEmployer: p.deductions.pf,
          esiEligible: esiEligible(p.grossEarnings) ? "Yes" : "No", esiEmployee: esiE, esiEmployer: esiR,
          professionalTax: p.deductions.professionalTax,
        };
      })
    );
  }

  return (
    <div>
      <div className="flex justify-end mb-3">
        {inMonth.length > 0 && <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={exportCSV}>Export CSV</button>}
      </div>
      {inMonth.length === 0 ? (
        <EmptyState icon={Landmark} title="No payroll data for this month" hint="Run payroll for this month to populate the PF/ESI/PT register." />
      ) : (
        <table className="w-full text-[12.5px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Gross", "PF (Employee)", "PF (Employer)", "ESI eligible", "ESI (Employee)", "ESI (Employer)", "Prof. Tax"].map((h) => (
                <th key={h} className="pl-label text-left py-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {inMonth.map((p) => {
              const emp = empById(p.employeeId);
              const eligible = esiEligible(p.grossEarnings);
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2">{emp?.name || "—"}</td>
                  <td className="py-2 pl-mono">{fmtMoney(p.grossEarnings)}</td>
                  <td className="py-2 pl-mono">{fmtMoney(p.deductions.pf)}</td>
                  <td className="py-2 pl-mono">{fmtMoney(p.deductions.pf)}</td>
                  <td className="py-2">{eligible ? "Yes" : "No"}</td>
                  <td className="py-2 pl-mono">{fmtMoney(esiEmployeeContribution(p.grossEarnings))}</td>
                  <td className="py-2 pl-mono">{fmtMoney(esiEmployerContribution(p.grossEarnings))}</td>
                  <td className="py-2 pl-mono">{fmtMoney(p.deductions.professionalTax)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

function TdsForm16View({ payroll, employees, month }) {
  const year = month.slice(0, 4);
  function form16Text(emp, records) {
    const totalTDS = records.reduce((s, r) => s + (r.deductions.tds || 0), 0);
    const totalGross = records.reduce((s, r) => s + r.grossEarnings, 0);
    return `FORM 16 — TAX DEDUCTED AT SOURCE CERTIFICATE (SUMMARY)

Financial year reference: ${year}
Employee: ${emp.name} (${emp.employeeId})
PAN: ${emp.customFields?.find((f) => f.key === "PAN")?.value || "—"}
Department: ${emp.department || "—"}
Designation: ${emp.jobTitle || "—"}

Total gross earnings for the year: ${fmtMoney(totalGross)}
Total tax deducted at source (TDS): ${fmtMoney(totalTDS)}

Month-wise TDS:
${records.map((r) => `  ${monthLabel(r.month)}: ${fmtMoney(r.deductions.tds)}`).join("\n")}

This is a system-generated summary for internal record-keeping and is not a substitute for the official Form 16 issued via the government TRACES portal.`;
  }

  return (
    <div>
      <p className="text-[11.5px] mb-4" style={{ color: "var(--steel)" }}>Showing TDS deducted across all payroll runs in {year}.</p>
      {employees.length === 0 ? (
        <EmptyState icon={Calculator} title="No employees yet" hint="Add employees to see their TDS summary here." />
      ) : (
        <table className="w-full text-[12.5px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Records", "Total TDS", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => {
              const records = payroll.filter((p) => p.employeeId === emp.id && p.month.startsWith(year));
              const totalTDS = records.reduce((s, r) => s + (r.deductions.tds || 0), 0);
              return (
                <tr key={emp.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2">{emp.name}</td>
                  <td className="py-2 pl-mono">{records.length}</td>
                  <td className="py-2 pl-mono">{fmtMoney(totalTDS)}</td>
                  <td className="py-2 text-right">
                    {records.length > 0 && (
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => downloadText(`form16-${emp.name.replace(/\s+/g, "-").toLowerCase()}-${year}.txt`, form16Text(emp, records))}>
                        <Download size={11} className="inline mr-1" />Form 16
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

function BonusGratuityView({ employees, activeEmployees, empById, bonusRecords, setBonusRecords, gratuityPayouts, setGratuityPayouts, exits, currentFY }) {
  const [bonusForm, setBonusForm] = useState({ employeeId: activeEmployees[0]?.id || "", financialYear: currentFY, bonusPct: 8.33 });
  const exitedEmployees = employees.filter((emp) => emp.status === "Resigned" || emp.status === "Terminated");
  const alreadyPaidOut = new Set(gratuityPayouts.map((g) => g.employeeId));
  const [payoutEmployeeId, setPayoutEmployeeId] = useState("");

  async function addBonus(e) {
    e.preventDefault();
    const emp = employees.find((x) => x.id === bonusForm.employeeId);
    if (!emp) return;
    const basicAnnual = ctcBreakup(emp.salary).basic * 12;
    const bonusAmount = Math.round(basicAnnual * (bonusForm.bonusPct / 100));
    await setBonusRecords([{ id: uid(), employeeId: emp.id, financialYear: bonusForm.financialYear, basicAnnual, bonusPct: bonusForm.bonusPct, bonusAmount, status: "Provisioned", paidDate: "" }, ...bonusRecords]);
  }
  async function markBonusPaid(id) {
    await setBonusRecords(bonusRecords.map((b) => (b.id === id ? { ...b, status: "Paid", paidDate: todayISO() } : b)));
  }
  async function removeBonus(id) {
    await setBonusRecords(bonusRecords.filter((b) => b.id !== id));
  }

  async function recordGratuityPayout() {
    const emp = employees.find((x) => x.id === payoutEmployeeId);
    if (!emp) return;
    const years = Math.round(yearsOfService(emp.joinDate, emp.exitDate) * 10) / 10;
    const basic = ctcBreakup(emp.salary).basic;
    const amount = gratuityEstimate(basic, years);
    await setGratuityPayouts([{ id: uid(), employeeId: emp.id, yearsOfService: years, lastDrawnBasic: basic, amount, status: "Pending", paidDate: "", notes: "" }, ...gratuityPayouts]);
    setPayoutEmployeeId("");
  }
  async function markGratuityPaid(id) {
    await setGratuityPayouts(gratuityPayouts.map((g) => (g.id === id ? { ...g, status: "Paid", paidDate: todayISO() } : g)));
  }

  const eligibleForPayout = exitedEmployees.filter((emp) => !alreadyPaidOut.has(emp.id) && yearsOfService(emp.joinDate, emp.exitDate) >= 5);

  return (
    <div>
      <p className="pl-display font-semibold text-[15px] mb-3">Statutory bonus register</p>
      <div className="pl-card p-4 mb-4 grid grid-cols-4 gap-2.5">
        <Field label="Employee">
          <select className="pl-input" value={bonusForm.employeeId} onChange={(e) => setBonusForm({ ...bonusForm, employeeId: e.target.value })}>
            {activeEmployees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </Field>
        <Field label="Financial year"><input className="pl-input" value={bonusForm.financialYear} onChange={(e) => setBonusForm({ ...bonusForm, financialYear: e.target.value })} /></Field>
        <Field label="Bonus % of annual basic"><input type="number" step="0.01" min="8.33" max="20" className="pl-input" value={bonusForm.bonusPct} onChange={(e) => setBonusForm({ ...bonusForm, bonusPct: Number(e.target.value) })} /></Field>
        <div className="flex items-end"><button type="button" onClick={addBonus} className="pl-btn pl-btn-primary px-3.5 py-2">Provision bonus</button></div>
      </div>
      <p className="text-[11px] mb-4" style={{ color: "var(--steel)" }}>Statutory bonus (Payment of Bonus Act) typically runs 8.33%–20% of annual basic for eligible employees. Adjust the percentage to your policy.</p>
      {bonusRecords.length === 0 ? (
        <EmptyState icon={Award} title="No bonus records yet" hint="Provision a bonus above." />
      ) : (
        <table className="w-full text-[12.5px] mb-8">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "FY", "Basic (annual)", "%", "Bonus amount", "Status", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {bonusRecords.map((b) => (
              <tr key={b.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{empById(b.employeeId)?.name || "—"}</td>
                <td className="py-2">{b.financialYear}</td>
                <td className="py-2 pl-mono">{fmtMoney(b.basicAnnual)}</td>
                <td className="py-2 pl-mono">{b.bonusPct}%</td>
                <td className="py-2 pl-mono">{fmtMoney(b.bonusAmount)}</td>
                <td className="py-2"><StatusStamp status={b.status} /></td>
                <td className="py-2 text-right flex items-center justify-end gap-1.5">
                  {b.status === "Provisioned" && <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => markBonusPaid(b.id)}>Mark paid</button>}
                  <IconBtn danger title="Remove" onClick={() => removeBonus(b.id)}><Trash2 size={12} /></IconBtn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="pl-display font-semibold text-[15px] mb-3">Gratuity</p>
      <div className="pl-card p-4 mb-4">
        <p className="pl-label mb-2">Eligible active employees (5+ years of service)</p>
        {activeEmployees.filter((emp) => yearsOfService(emp.joinDate) >= 5).length === 0 ? (
          <p className="text-[12px]" style={{ color: "var(--steel)" }}>No active employees have crossed 5 years yet.</p>
        ) : (
          <div className="space-y-1.5">
            {activeEmployees.filter((emp) => yearsOfService(emp.joinDate) >= 5).map((emp) => {
              const years = Math.round(yearsOfService(emp.joinDate) * 10) / 10;
              const amount = gratuityEstimate(ctcBreakup(emp.salary).basic, years);
              return (
                <div key={emp.id} className="flex items-center justify-between text-[12.5px]">
                  <span>{emp.name} — {years} yrs</span>
                  <span className="pl-mono">{fmtMoney(amount)} liability</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {eligibleForPayout.length > 0 && (
        <div className="pl-card p-4 mb-4 flex items-end gap-3">
          <Field label="Record payout for exited employee">
            <select className="pl-input" style={{ minWidth: 220 }} value={payoutEmployeeId} onChange={(e) => setPayoutEmployeeId(e.target.value)}>
              <option value="">Select…</option>
              {eligibleForPayout.map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </Field>
          <button className="pl-btn pl-btn-primary px-3.5 py-2" onClick={recordGratuityPayout} disabled={!payoutEmployeeId}>Record gratuity payout</button>
        </div>
      )}

      <p className="pl-label mb-2">Payout register</p>
      {gratuityPayouts.length === 0 ? (
        <p className="text-[12.5px]" style={{ color: "var(--steel)" }}>No gratuity payouts recorded yet.</p>
      ) : (
        <table className="w-full text-[12.5px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Years", "Last drawn basic", "Amount", "Status", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {gratuityPayouts.map((g) => (
              <tr key={g.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{empById(g.employeeId)?.name || "—"}</td>
                <td className="py-2 pl-mono">{g.yearsOfService}</td>
                <td className="py-2 pl-mono">{fmtMoney(g.lastDrawnBasic)}</td>
                <td className="py-2 pl-mono">{fmtMoney(g.amount)}</td>
                <td className="py-2"><StatusStamp status={g.status} /></td>
                <td className="py-2 text-right">
                  {g.status === "Pending" && <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => markGratuityPaid(g.id)}>Mark paid</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function ChallansView({ challans, setChallans, payroll, employees }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankChallan(currentMonth()));
  const today = todayISO();

  const pending = [...challans].filter((c) => c.status !== "Paid").sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1));

  async function generateForMonth() {
    const month = currentMonth();
    const inMonth = payroll.filter((p) => p.month === month);
    if (!inMonth.length) return;
    const totals = inMonth.reduce((acc, p) => {
      acc.pf += p.deductions.pf || 0;
      acc.pt += p.deductions.professionalTax || 0;
      acc.tds += p.deductions.tds || 0;
      acc.esi += esiEmployeeContribution(p.grossEarnings) + esiEmployerContribution(p.grossEarnings);
      return acc;
    }, { pf: 0, pt: 0, tds: 0, esi: 0 });
    const existingTypes = new Set(challans.filter((c) => c.month === month).map((c) => c.type));
    const drafts = [];
    if (!existingTypes.has("PF") && totals.pf > 0) drafts.push({ id: uid(), type: "PF", month, dueDate: `${addMonths(month, 1)}-15`, amount: totals.pf * 2, status: "Pending", challanNumber: "", filedDate: "", notes: "" });
    if (!existingTypes.has("ESI") && totals.esi > 0) drafts.push({ id: uid(), type: "ESI", month, dueDate: `${addMonths(month, 1)}-15`, amount: totals.esi, status: "Pending", challanNumber: "", filedDate: "", notes: "" });
    if (!existingTypes.has("PT") && totals.pt > 0) drafts.push({ id: uid(), type: "PT", month, dueDate: `${month}-20`, amount: totals.pt, status: "Pending", challanNumber: "", filedDate: "", notes: "" });
    if (!existingTypes.has("TDS") && totals.tds > 0) drafts.push({ id: uid(), type: "TDS", month, dueDate: `${addMonths(month, 1)}-07`, amount: totals.tds, status: "Pending", challanNumber: "", filedDate: "", notes: "" });
    const [, mm] = month.split("-");
    if ((mm === "06" || mm === "12") && !existingTypes.has("LWF")) drafts.push({ id: uid(), type: "LWF", month, dueDate: `${month}-30`, amount: employees.length * (LWF_EMPLOYEE + LWF_EMPLOYER), status: "Pending", challanNumber: "", filedDate: "", notes: "" });
    if (drafts.length) await setChallans([...drafts, ...challans]);
  }

  async function addChallan(e) {
    e.preventDefault();
    if (!form.amount || !form.dueDate) return;
    await setChallans([{ ...form }, ...challans]);
    setForm(blankChallan(currentMonth()));
    setShowForm(false);
  }
  async function patch(id, p) {
    await setChallans(challans.map((c) => (c.id === id ? { ...c, ...p } : c)));
  }
  async function remove(id) {
    await setChallans(challans.filter((c) => c.id !== id));
  }
  async function advanceStatus(c) {
    if (c.status === "Pending") await patch(c.id, { status: "Filed", filedDate: todayISO() });
    else if (c.status === "Filed") await patch(c.id, { status: "Paid" });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="pl-display font-semibold text-[15px]">Upcoming & overdue</p>
        <div className="flex gap-2">
          <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={generateForMonth}>Generate this month's challans</button>
          <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => setShowForm((s) => !s)}>
            <Plus size={13} /> Add challan
          </button>
        </div>
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-5 grid grid-cols-3 gap-2.5">
          <Field label="Type"><select className="pl-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{CHALLAN_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Month"><input type="month" className="pl-input" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} /></Field>
          <Field label="Due date"><input type="date" className="pl-input" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required /></Field>
          <Field label="Amount"><input type="number" className="pl-input" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></Field>
          <Field label="Challan number (optional)"><input className="pl-input" value={form.challanNumber} onChange={(e) => setForm({ ...form, challanNumber: e.target.value })} /></Field>
          <div className="flex items-end gap-2">
            <button type="button" onClick={addChallan} className="pl-btn pl-btn-primary px-3.5 py-2">Save</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {pending.length === 0 ? (
        <p className="text-[12.5px] mb-8" style={{ color: "var(--steel)" }}>Nothing pending — all caught up.</p>
      ) : (
        <div className="space-y-2 mb-8">
          {pending.map((c) => {
            const overdue = c.dueDate && c.dueDate < today;
            return (
              <div key={c.id} className="pl-card p-3.5 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="text-[13px] font-medium">{c.type} — {monthLabel(c.month)}</p>
                  <p className="text-[12px]" style={{ color: overdue ? "var(--danger)" : "var(--steel)" }}>
                    Due {c.dueDate}{overdue ? " · Overdue" : ""} · {fmtMoney(c.amount)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusStamp status={c.status} />
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => advanceStatus(c)}>
                    {c.status === "Pending" ? "Mark filed" : "Mark paid"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="pl-display font-semibold text-[15px] mb-3">All challans</p>
      {challans.length === 0 ? (
        <EmptyState icon={Receipt} title="No challans yet" hint="Generate this month's challans, or add one manually." />
      ) : (
        <table className="w-full text-[12.5px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Type", "Month", "Due date", "Amount", "Challan #", "Status", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {[...challans].sort((a, b) => (b.month < a.month ? -1 : 1)).map((c) => (
              <tr key={c.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{c.type}</td>
                <td className="py-2 pl-mono">{monthLabel(c.month)}</td>
                <td className="py-2 pl-mono">{c.dueDate}</td>
                <td className="py-2 pl-mono">{fmtMoney(c.amount)}</td>
                <td className="py-2 pl-mono">{c.challanNumber || "—"}</td>
                <td className="py-2"><StatusStamp status={c.status} /></td>
                <td className="py-2 text-right"><IconBtn danger title="Remove" onClick={() => remove(c.id)}><Trash2 size={12} /></IconBtn></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ================= LEARNING / LMS ================= */

function blankCourse() {
  return { id: uid(), title: "", category: "General", description: "", mandatory: false, durationHours: 1, provider: "", passingScore: 70, quiz: [] };
}
function blankEnrollment(employeeId, courseId) {
  return { id: uid(), employeeId, courseId, status: "Not Started", progressPct: 0, quizScore: null, quizAttempts: 0, enrolledDate: todayISO(), completedDate: "", certificateIssued: false };
}

function LmsTab({ courses, setCourses, enrollments, setEnrollments, skills, setSkills, employeeSkills, setEmployeeSkills, employees, empById }) {
  const [view, setView] = useState("library");

  const views = [
    { v: "library", label: "Course library" },
    { v: "learning", label: "My learning" },
    { v: "certifications", label: "Certifications" },
    { v: "skills", label: "Skill matrix" },
    { v: "recommendations", label: "Recommendations" },
  ];

  return (
    <div>
      <SectionHeader
        title="Learning (LMS)"
        subtitle={`${courses.length} course(s) · ${enrollments.filter((e) => e.status === "Completed").length} completions on record`}
      />
      <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
        {views.map(({ v, label }) => (
          <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
            {label}
          </button>
        ))}
      </div>

      {view === "library" && <CourseLibraryView courses={courses} setCourses={setCourses} enrollments={enrollments} setEnrollments={setEnrollments} employees={employees} />}
      {view === "learning" && <MyLearningView courses={courses} enrollments={enrollments} setEnrollments={setEnrollments} employees={employees} />}
      {view === "certifications" && <CertificationsView enrollments={enrollments} courses={courses} empById={empById} />}
      {view === "skills" && <SkillMatrixView skills={skills} setSkills={setSkills} employeeSkills={employeeSkills} setEmployeeSkills={setEmployeeSkills} employees={employees} />}
      {view === "recommendations" && <RecommendationsView employees={employees} courses={courses} enrollments={enrollments} skills={skills} employeeSkills={employeeSkills} />}
    </div>
  );
}

function CourseLibraryView({ courses, setCourses, enrollments, setEnrollments, employees }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankCourse());
  const [enrollingCourseId, setEnrollingCourseId] = useState(null);
  const [enrollEmployeeId, setEnrollEmployeeId] = useState(employees[0]?.id || "");

  function addQuizQuestion() {
    setForm({ ...form, quiz: [...form.quiz, { id: uid(), question: "", options: ["", "", "", ""], correctIndex: 0 }] });
  }
  function updateQuestion(id, patch) {
    setForm({ ...form, quiz: form.quiz.map((q) => (q.id === id ? { ...q, ...patch } : q)) });
  }
  function updateOption(qid, idx, value) {
    setForm({ ...form, quiz: form.quiz.map((q) => (q.id === qid ? { ...q, options: q.options.map((o, i) => (i === idx ? value : o)) } : q)) });
  }
  function removeQuestion(id) {
    setForm({ ...form, quiz: form.quiz.filter((q) => q.id !== id) });
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    await setCourses([form, ...courses]);
    setForm(blankCourse());
    setShowForm(false);
  }
  async function removeCourse(id) {
    await setCourses(courses.filter((c) => c.id !== id));
    await setEnrollments(enrollments.filter((e) => e.courseId !== id));
  }
  async function enrollEmployee(courseId) {
    if (!enrollEmployeeId) return;
    if (enrollments.some((e) => e.employeeId === enrollEmployeeId && e.courseId === courseId)) { setEnrollingCourseId(null); return; }
    await setEnrollments([blankEnrollment(enrollEmployeeId, courseId), ...enrollments]);
    setEnrollingCourseId(null);
  }
  async function enrollAll(courseId) {
    const already = new Set(enrollments.filter((e) => e.courseId === courseId).map((e) => e.employeeId));
    const toAdd = employees.filter((e) => !already.has(e.id)).map((e) => blankEnrollment(e.id, courseId));
    if (toAdd.length) await setEnrollments([...toAdd, ...enrollments]);
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}><Plus size={14} /> New course</button>
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-6 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Title"><input className="pl-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></Field>
            <Field label="Category"><input className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></Field>
            <Field label="Provider"><input className="pl-input" value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} /></Field>
            <Field label="Duration (hours)"><input type="number" min="0" step="0.5" className="pl-input" value={form.durationHours} onChange={(e) => setForm({ ...form, durationHours: Number(e.target.value) })} /></Field>
            <Field label="Passing score (%)"><input type="number" min="0" max="100" className="pl-input" value={form.passingScore} onChange={(e) => setForm({ ...form, passingScore: Number(e.target.value) })} /></Field>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-[12.5px]">
                <input type="checkbox" checked={form.mandatory} onChange={(e) => setForm({ ...form, mandatory: e.target.checked })} /> Mandatory training
              </label>
            </div>
          </div>
          <Field label="Description"><textarea className="pl-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>

          <div>
            <div className="flex items-center justify-between">
              <p className="pl-label" style={{ marginBottom: 0 }}>Quiz questions (optional)</p>
              <button type="button" className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={addQuizQuestion}><Plus size={12} className="inline mr-1" />Add question</button>
            </div>
            {form.quiz.map((q, qi) => (
              <div key={q.id} className="pl-card p-3 mt-2 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <input className="pl-input" placeholder={`Question ${qi + 1}`} value={q.question} onChange={(e) => updateQuestion(q.id, { question: e.target.value })} />
                  <IconBtn danger title="Remove" onClick={() => removeQuestion(q.id)}><Trash2 size={12} /></IconBtn>
                </div>
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-1.5">
                    <input type="radio" name={`correct-${q.id}`} checked={q.correctIndex === oi} onChange={() => updateQuestion(q.id, { correctIndex: oi })} />
                    <input className="pl-input" placeholder={`Option ${oi + 1}`} value={opt} onChange={(e) => updateOption(q.id, oi, e.target.value)} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Save course</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {courses.length === 0 ? (
        <EmptyState icon={BookOpen} title="No courses yet" hint="Add your first course above — with or without a quiz." />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {courses.map((c) => {
            const courseEnrollments = enrollments.filter((e) => e.courseId === c.id);
            const completed = courseEnrollments.filter((e) => e.status === "Completed").length;
            return (
              <div key={c.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14px]">{c.title}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{c.category} · {c.durationHours}h · {c.provider || "—"}</p>
                  </div>
                  {c.mandatory && <span className="pl-mono text-[10.5px]" style={{ color: "var(--danger)" }}>MANDATORY</span>}
                </div>
                {c.description && <p className="text-[12.5px] mt-2">{c.description}</p>}
                <p className="text-[11.5px] mt-2" style={{ color: "var(--steel)" }}>
                  {courseEnrollments.length} enrolled · {completed} completed{c.quiz.length > 0 ? ` · ${c.quiz.length} quiz question(s)` : " · no quiz"}
                </p>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => setEnrollingCourseId(enrollingCourseId === c.id ? null : c.id)}>Enroll someone</button>
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => enrollAll(c.id)}>Enroll everyone</button>
                  <IconBtn danger title="Remove course" onClick={() => removeCourse(c.id)}><Trash2 size={13} /></IconBtn>
                </div>
                {enrollingCourseId === c.id && (
                  <div className="flex gap-2 mt-2">
                    <select className="pl-input" value={enrollEmployeeId} onChange={(e) => setEnrollEmployeeId(e.target.value)}>
                      {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                    </select>
                    <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => enrollEmployee(c.id)}>Enroll</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MyLearningView({ courses, enrollments, setEnrollments, employees }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id || "");
  const [pickCourseId, setPickCourseId] = useState("");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [activeQuizId, setActiveQuizId] = useState(null);

  const mine = enrollments.filter((e) => e.employeeId === employeeId);
  const enrolledCourseIds = new Set(mine.map((e) => e.courseId));
  const available = courses.filter((c) => !enrolledCourseIds.has(c.id));

  async function patchEnrollment(id, p) {
    await setEnrollments(enrollments.map((e) => (e.id === id ? { ...e, ...p } : e)));
  }
  async function enroll() {
    if (!pickCourseId) return;
    await setEnrollments([blankEnrollment(employeeId, pickCourseId), ...enrollments]);
    setPickCourseId("");
  }
  async function advance(enr) {
    const next = Math.min(enr.progressPct + 25, 100);
    await patchEnrollment(enr.id, { progressPct: next, status: next > 0 ? "In Progress" : enr.status });
  }
  async function completeNoQuiz(enr) {
    await patchEnrollment(enr.id, { status: "Completed", progressPct: 100, completedDate: todayISO(), certificateIssued: true });
  }
  function startQuiz(enr) {
    setActiveQuizId(enr.id);
    setQuizAnswers({});
  }
  async function submitQuiz(enr, course) {
    const correct = course.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    const score = Math.round((correct / course.quiz.length) * 100);
    const passed = score >= course.passingScore;
    await patchEnrollment(enr.id, {
      quizScore: score, quizAttempts: enr.quizAttempts + 1,
      status: passed ? "Completed" : "In Progress",
      completedDate: passed ? todayISO() : "",
      certificateIssued: passed,
    });
  }

  return (
    <div>
      <Field label="Employee"><select className="pl-input mb-5" style={{ maxWidth: 260 }} value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>{employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}</select></Field>

      {available.length > 0 && (
        <div className="pl-card p-4 mb-5 flex items-end gap-3">
          <Field label="Enroll in a course">
            <select className="pl-input" style={{ minWidth: 220 }} value={pickCourseId} onChange={(e) => setPickCourseId(e.target.value)}>
              <option value="">Select…</option>
              {available.map((c) => <option key={c.id} value={c.id}>{c.title}{c.mandatory ? " (mandatory)" : ""}</option>)}
            </select>
          </Field>
          <button className="pl-btn pl-btn-primary px-3.5 py-2" onClick={enroll} disabled={!pickCourseId}>Enroll</button>
        </div>
      )}

      {mine.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No courses enrolled" hint="Enroll in a course above to get started." />
      ) : (
        <div className="space-y-3">
          {mine.map((enr) => {
            const course = courses.find((c) => c.id === enr.courseId);
            if (!course) return null;
            const isQuizzing = activeQuizId === enr.id;
            return (
              <div key={enr.id} className="pl-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="pl-display font-semibold text-[14px]">{course.title}{course.mandatory && <span className="pl-mono text-[10px] ml-2" style={{ color: "var(--danger)" }}>MANDATORY</span>}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--steel)" }}>{course.category} · {course.durationHours}h</p>
                  </div>
                  <StatusStamp status={enr.status} />
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px]" style={{ color: "var(--steel)" }}>Progress</span>
                    <span className="pl-mono text-[11px]">{enr.progressPct}%</span>
                  </div>
                  <div style={{ background: "var(--steel-bg)", borderRadius: 2, height: 8 }}>
                    <div style={{ width: `${enr.progressPct}%`, background: enr.status === "Completed" ? "var(--ledger)" : "var(--gold)", height: "100%", borderRadius: 2 }} />
                  </div>
                </div>

                {enr.status !== "Completed" && enr.progressPct < 100 && (
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1 mt-3" style={{ fontSize: 11.5 }} onClick={() => advance(enr)}>Continue (+25%)</button>
                )}

                {enr.status !== "Completed" && enr.progressPct >= 100 && course.quiz.length === 0 && (
                  <button className="pl-btn pl-btn-primary px-2.5 py-1.5 mt-3" style={{ fontSize: 11.5 }} onClick={() => completeNoQuiz(enr)}>Mark complete</button>
                )}

                {enr.status !== "Completed" && enr.progressPct >= 100 && course.quiz.length > 0 && !isQuizzing && (
                  <div className="mt-3">
                    {enr.quizAttempts > 0 && <p className="text-[12px] mb-1.5" style={{ color: "var(--danger)" }}>Last attempt: {enr.quizScore}% — needed {course.passingScore}% to pass.</p>}
                    <button className="pl-btn pl-btn-primary px-2.5 py-1.5" style={{ fontSize: 11.5 }} onClick={() => startQuiz(enr)}>{enr.quizAttempts > 0 ? "Retake quiz" : "Take quiz"}</button>
                  </div>
                )}

                {isQuizzing && (
                  <div className="pl-card p-3 mt-3 space-y-3">
                    {course.quiz.map((q, qi) => (
                      <div key={q.id}>
                        <p className="text-[12.5px] font-medium mb-1">{qi + 1}. {q.question}</p>
                        {q.options.map((opt, oi) => (
                          <label key={oi} className="flex items-center gap-2 text-[12px] mb-0.5">
                            <input type="radio" name={`quiz-${q.id}`} checked={quizAnswers[q.id] === oi} onChange={() => setQuizAnswers({ ...quizAnswers, [q.id]: oi })} /> {opt}
                          </label>
                        ))}
                      </div>
                    ))}
                    <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => { submitQuiz(enr, course); setActiveQuizId(null); }}>Submit quiz</button>
                  </div>
                )}

                {enr.status === "Completed" && (
                  <p className="text-[12px] mt-3" style={{ color: "var(--ledger)" }}>
                    Completed {enr.completedDate}{enr.quizScore !== null ? ` — scored ${enr.quizScore}%` : ""} <BadgeCheck size={12} className="inline ml-1" />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CertificationsView({ enrollments, courses, empById }) {
  const certified = enrollments.filter((e) => e.certificateIssued);

  function certText(enr, course, emp) {
    return `CERTIFICATE OF COMPLETION

This certifies that

${emp?.name || "—"}

has successfully completed the training course

"${course?.title || "—"}"

${enr.quizScore !== null ? `Quiz score: ${enr.quizScore}%\n` : ""}Completed on: ${enr.completedDate}
Provider: ${course?.provider || "Fastinfo L&D"}

Fastinfo HR Management System`;
  }

  return certified.length === 0 ? (
    <EmptyState icon={Trophy} title="No certifications issued yet" hint="Certificates appear here once someone completes a course (and passes its quiz, if it has one)." />
  ) : (
    <table className="w-full text-[12.5px]">
      <thead>
        <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
          {["Employee", "Course", "Completed", "Score", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {certified.map((enr) => {
          const course = courses.find((c) => c.id === enr.courseId);
          const emp = empById(enr.employeeId);
          return (
            <tr key={enr.id} style={{ borderBottom: "1px solid var(--border)" }}>
              <td className="py-2">{emp?.name || "—"}</td>
              <td className="py-2">{course?.title || "—"}</td>
              <td className="py-2 pl-mono">{enr.completedDate}</td>
              <td className="py-2 pl-mono">{enr.quizScore !== null ? `${enr.quizScore}%` : "—"}</td>
              <td className="py-2 text-right">
                <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => downloadText(`certificate-${(emp?.name || "employee").replace(/\s+/g, "-").toLowerCase()}-${course?.id}.txt`, certText(enr, course, emp))}>
                  <Download size={11} className="inline mr-1" />Download
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function SkillMatrixView({ skills, setSkills, employeeSkills, setEmployeeSkills, employees }) {
  const [newSkill, setNewSkill] = useState({ name: "", category: "General" });

  async function addSkill(e) {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    await setSkills([...skills, { id: uid(), ...newSkill }]);
    setNewSkill({ name: "", category: "General" });
  }
  async function removeSkill(id) {
    await setSkills(skills.filter((s) => s.id !== id));
    await setEmployeeSkills(employeeSkills.filter((es) => es.skillId !== id));
  }
  function levelFor(employeeId, skillId) {
    return employeeSkills.find((es) => es.employeeId === employeeId && es.skillId === skillId)?.level || 0;
  }
  async function setLevel(employeeId, skillId, level) {
    const existing = employeeSkills.find((es) => es.employeeId === employeeId && es.skillId === skillId);
    if (existing) {
      await setEmployeeSkills(employeeSkills.map((es) => (es === existing ? { ...es, level } : es)));
    } else {
      await setEmployeeSkills([...employeeSkills, { id: uid(), employeeId, skillId, level }]);
    }
  }

  return (
    <div>
      <div className="pl-card p-4 mb-5 flex items-end gap-2.5">
        <Field label="Skill name"><input className="pl-input" value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} required /></Field>
        <Field label="Category"><input className="pl-input" value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })} /></Field>
        <button type="button" onClick={addSkill} className="pl-btn pl-btn-primary px-3.5 py-2">Add skill</button>
      </div>

      {skills.length === 0 || employees.length === 0 ? (
        <EmptyState icon={Layers} title="No skill matrix yet" hint="Add a skill above, then rate each employee's proficiency (0–5)." />
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="text-[12px]" style={{ minWidth: 600 }}>
            <thead>
              <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
                <th className="pl-label text-left py-2 pr-3" style={{ position: "sticky", left: 0, background: "var(--paper)" }}>Employee</th>
                {skills.map((s) => (
                  <th key={s.id} className="pl-label text-center py-2 px-2" style={{ minWidth: 90 }}>
                    {s.name}
                    <button className="pl-btn pl-btn-ghost ml-1" style={{ padding: 1 }} onClick={() => removeSkill(s.id)} title="Remove skill"><X size={9} /></button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-1.5 pr-3" style={{ position: "sticky", left: 0, background: "var(--paper)" }}>{emp.name}</td>
                  {skills.map((s) => (
                    <td key={s.id} className="py-1.5 px-2 text-center">
                      <select className="pl-input" style={{ width: 54, padding: "3px 4px", fontSize: 11.5 }} value={levelFor(emp.id, s.id)} onChange={(ev) => setLevel(emp.id, s.id, Number(ev.target.value))}>
                        {[0, 1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-[11px] mt-3" style={{ color: "var(--steel)" }}>0 = no experience, 5 = expert. Used by Recommendations to flag skill gaps.</p>
    </div>
  );
}

function RecommendationsView({ employees, courses, enrollments, skills, employeeSkills }) {
  function recommendationsFor(emp) {
    const myEnrollments = enrollments.filter((e) => e.employeeId === emp.id);
    const completedCourseIds = new Set(myEnrollments.filter((e) => e.status === "Completed").map((e) => e.courseId));
    const enrolledCourseIds = new Set(myEnrollments.map((e) => e.courseId));

    const mandatoryGaps = courses.filter((c) => c.mandatory && !completedCourseIds.has(c.id)).map((c) => ({ course: c, reason: "Mandatory training not yet completed" }));

    const mySkills = employeeSkills.filter((es) => es.employeeId === emp.id);
    const weakCategories = new Set(
      skills.filter((s) => {
        const lvl = mySkills.find((es) => es.skillId === s.id)?.level || 0;
        return lvl > 0 && lvl < 3;
      }).map((s) => s.category)
    );
    const skillGapCourses = courses.filter((c) => weakCategories.has(c.category) && !completedCourseIds.has(c.id) && !enrolledCourseIds.has(c.id) && !c.mandatory).map((c) => ({ course: c, reason: `Skill gap in ${c.category}` }));

    return [...mandatoryGaps, ...skillGapCourses];
  }

  const withGaps = employees.map((emp) => ({ emp, recs: recommendationsFor(emp) })).filter((x) => x.recs.length > 0);
  const totalMandatoryGaps = withGaps.reduce((s, x) => s + x.recs.filter((r) => r.reason.includes("Mandatory")).length, 0);

  return (
    <div>
      {totalMandatoryGaps > 0 && (
        <div className="pl-card p-4 mb-5" style={{ borderColor: "var(--danger-bg)" }}>
          <p className="text-[13px]" style={{ color: "var(--danger)" }}>{totalMandatoryGaps} incomplete mandatory training assignment(s) across the team.</p>
        </div>
      )}
      {withGaps.length === 0 ? (
        <EmptyState icon={GraduationCap} title="Everyone's caught up" hint="No mandatory training gaps or flagged skill gaps right now." />
      ) : (
        <div className="space-y-3">
          {withGaps.map(({ emp, recs }) => (
            <div key={emp.id} className="pl-card p-4">
              <p className="pl-display font-semibold text-[14px]">{emp.name}</p>
              <div className="space-y-1.5 mt-2">
                {recs.map((r) => (
                  <div key={r.course.id} className="flex items-center justify-between text-[12.5px]">
                    <span>{r.course.title}</span>
                    <span className="pl-mono text-[11px]" style={{ color: r.reason.includes("Mandatory") ? "var(--danger)" : "var(--gold)" }}>{r.reason}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-[11px] mt-4" style={{ color: "var(--steel)" }}>
        Recommendations are rule-based: mandatory courses not yet completed are always flagged; other suggestions come from matching a course's category against skills where you're rated below 3 in the Skill Matrix.
      </p>
    </div>
  );
}

/* ================= EXPENSE MANAGEMENT ================= */

function blankExpensePolicy() {
  return { id: uid(), category: EXPENSE_CATEGORIES[0], limitPerClaim: "", limitPerMonth: "", notes: "" };
}
function blankAdvance(employeeId) {
  return { id: uid(), employeeId, amount: "", purpose: "", issuedDate: todayISO(), status: "Issued", settledAmount: 0, notes: "" };
}
function blankFullClaim(employeeId) {
  return { id: uid(), employeeId, category: "Travel", claimType: "Standard", amount: "", description: "", date: todayISO(), status: "Pending", receiptNote: "", fromLocation: "", toLocation: "", distance: "", mileageRate: 8, advanceId: "" };
}
function policyFor(category, policies) {
  return (policies || []).find((p) => p.category === category);
}

function ExpenseManagementTab({ expenseClaims, setExpenseClaims, expensePolicies, setExpensePolicies, expenseAdvances, setExpenseAdvances, employees, empById }) {
  const [view, setView] = useState("overview");
  const views = [
    { v: "overview", label: "Overview" },
    { v: "claims", label: "All claims" },
    { v: "advances", label: "Advances" },
    { v: "policies", label: "Policy limits" },
  ];

  const totalThisMonth = expenseClaims.filter((c) => c.date?.startsWith(currentMonth())).reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const pendingCount = expenseClaims.filter((c) => c.status === "Pending").length;
  const byCategory = EXPENSE_CATEGORIES.map((cat) => ({ cat, total: expenseClaims.filter((c) => c.category === cat && c.status !== "Rejected").reduce((s, c) => s + (Number(c.amount) || 0), 0) })).filter((c) => c.total > 0);
  const outstandingAdvances = expenseAdvances.filter((a) => a.status === "Issued").reduce((s, a) => s + (Number(a.amount) - Number(a.settledAmount || 0)), 0);

  return (
    <div>
      <SectionHeader
        title="Expense Management"
        subtitle={`${expenseClaims.length} claim(s) total · ${pendingCount} pending approval`}
      />
      <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
        {views.map(({ v, label }) => (
          <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
            {label}
          </button>
        ))}
      </div>

      {view === "overview" && (
        <>
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { label: "Claimed this month", value: fmtMoney(totalThisMonth), icon: Wallet },
              { label: "Pending approval", value: pendingCount, icon: ClipboardList },
              { label: "Outstanding advances", value: fmtMoney(outstandingAdvances), icon: CreditCard },
              { label: "Total claims on file", value: expenseClaims.length, icon: Receipt },
            ].map((s) => (
              <div key={s.label} className="pl-card p-4">
                <s.icon size={16} color="var(--steel)" strokeWidth={1.75} />
                <p className="pl-display font-bold text-[20px] mt-2 leading-none">{s.value}</p>
                <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.label}</p>
              </div>
            ))}
          </div>
          {byCategory.length > 0 && (
            <>
              <p className="pl-label mb-2">Spend by category</p>
              <div className="pl-card p-5 mb-6 flex flex-col gap-2.5">
                {byCategory.map((c) => <HBar key={c.cat} label={c.cat} value={c.total} max={Math.max(...byCategory.map((x) => x.total))} color="var(--ledger)" />)}
              </div>
            </>
          )}
        </>
      )}

      {view === "claims" && (
        <AllClaimsView expenseClaims={expenseClaims} setExpenseClaims={setExpenseClaims} expenseAdvances={expenseAdvances} setExpenseAdvances={setExpenseAdvances} expensePolicies={expensePolicies} employees={employees} empById={empById} />
      )}
      {view === "advances" && (
        <AdvancesView expenseAdvances={expenseAdvances} setExpenseAdvances={setExpenseAdvances} expenseClaims={expenseClaims} employees={employees} empById={empById} />
      )}
      {view === "policies" && (
        <PolicyLimitsView expensePolicies={expensePolicies} setExpensePolicies={setExpensePolicies} />
      )}
    </div>
  );
}

function AllClaimsView({ expenseClaims, setExpenseClaims, expenseAdvances, setExpenseAdvances, expensePolicies, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankFullClaim(employees[0]?.id || ""));
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  function mileageAmount() {
    return Math.round((Number(form.distance) || 0) * (Number(form.mileageRate) || 0) * 100) / 100;
  }

  async function submit(e) {
    e.preventDefault();
    const amount = form.claimType === "Mileage" ? mileageAmount() : Number(form.amount);
    if (!amount) return;
    await setExpenseClaims([{ ...form, amount }, ...expenseClaims]);
    if (form.advanceId) {
      const adv = expenseAdvances.find((a) => a.id === form.advanceId);
      if (adv) await setExpenseAdvances(expenseAdvances.map((a) => (a.id === adv.id ? { ...a, settledAmount: (Number(a.settledAmount) || 0) + amount, status: (Number(a.settledAmount) || 0) + amount >= Number(a.amount) ? "Settled" : "Issued" } : a)));
    }
    setForm(blankFullClaim(employees[0]?.id || ""));
    setShowForm(false);
  }
  async function decide(id, status) {
    await setExpenseClaims(expenseClaims.map((c) => (c.id === id ? { ...c, status } : c)));
  }
  async function remove(id) {
    await setExpenseClaims(expenseClaims.filter((c) => c.id !== id));
  }

  const employeeAdvances = expenseAdvances.filter((a) => a.employeeId === form.employeeId && a.status === "Issued");
  const filtered = expenseClaims.filter((c) => (!statusFilter || c.status === statusFilter) && (!categoryFilter || c.category === categoryFilter));

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
          <Plus size={14} /> New claim
        </button>
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-5 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Employee">
              <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value, advanceId: "" })}>
                {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </Field>
            <Field label="Category"><select className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
            <Field label="Claim type">
              <select className="pl-input" value={form.claimType} onChange={(e) => setForm({ ...form, claimType: e.target.value })}>
                <option>Standard</option><option>Mileage</option>
              </select>
            </Field>
          </div>

          {form.claimType === "Mileage" ? (
            <div className="grid grid-cols-4 gap-2.5">
              <Field label="From"><input className="pl-input" value={form.fromLocation} onChange={(e) => setForm({ ...form, fromLocation: e.target.value })} /></Field>
              <Field label="To"><input className="pl-input" value={form.toLocation} onChange={(e) => setForm({ ...form, toLocation: e.target.value })} /></Field>
              <Field label="Distance (km)"><input type="number" className="pl-input" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} /></Field>
              <Field label="Rate per mile"><input type="number" step="0.01" className="pl-input" value={form.mileageRate} onChange={(e) => setForm({ ...form, mileageRate: e.target.value })} /></Field>
            </div>
          ) : (
            <Field label="Amount"><input type="number" className="pl-input" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></Field>
          )}
          {form.claimType === "Mileage" && <p className="text-[12px]" style={{ color: "var(--steel)" }}>Computed amount: {fmtMoney(mileageAmount())}</p>}

          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Date"><input type="date" className="pl-input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Field>
            <Field label="Receipt reference / note"><input className="pl-input" value={form.receiptNote} onChange={(e) => setForm({ ...form, receiptNote: e.target.value })} /></Field>
            {employeeAdvances.length > 0 && (
              <Field label="Settle against advance (optional)">
                <select className="pl-input" value={form.advanceId} onChange={(e) => setForm({ ...form, advanceId: e.target.value })}>
                  <option value="">None</option>
                  {employeeAdvances.map((a) => <option key={a.id} value={a.id}>{a.purpose || "Advance"} — {fmtMoney(Number(a.amount) - Number(a.settledAmount || 0))} left</option>)}
                </select>
              </Field>
            )}
          </div>
          <Field label="Description"><textarea className="pl-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>

          {(() => {
            const policy = policyFor(form.category, expensePolicies);
            const amt = form.claimType === "Mileage" ? mileageAmount() : Number(form.amount) || 0;
            if (policy?.limitPerClaim && amt > Number(policy.limitPerClaim)) {
              return <p className="text-[12px]" style={{ color: "var(--danger)" }}>Exceeds policy limit of {fmtMoney(policy.limitPerClaim)} per claim for {form.category}.</p>;
            }
            return null;
          })()}

          <div className="flex gap-2">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Submit claim</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {expenseClaims.length > 0 && (
        <div className="flex items-center gap-2.5 mb-3">
          <select className="pl-input" style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {["Pending", "Approved", "Rejected", "Paid"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className="pl-input" style={{ width: 170 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">All categories</option>
            {EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      )}

      {expenseClaims.length === 0 ? (
        <EmptyState icon={Wallet} title="No expense claims yet" hint="Submit a claim above, or claims submitted via Employee Self-Service will appear here too." />
      ) : (
        <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((c) => {
            const policy = policyFor(c.category, expensePolicies);
            const overLimit = policy?.limitPerClaim && Number(c.amount) > Number(policy.limitPerClaim);
            return (
              <div key={c.id} className="flex items-center justify-between px-4 py-3 flex-wrap gap-2" style={{ borderColor: "var(--border)" }}>
                <div>
                  <p className="text-[13.5px] font-medium">{empById(c.employeeId)?.name || "—"} <span style={{ color: "var(--steel)", fontWeight: 400 }}>· {c.category}{c.claimType === "Mileage" ? " (mileage)" : ""}</span></p>
                  <p className="text-[12px]" style={{ color: "var(--steel)" }}>
                    {fmtMoney(c.amount)} · {c.date}{c.description ? ` · ${c.description}` : ""}
                    {c.claimType === "Mileage" && c.fromLocation && ` · ${c.fromLocation} → ${c.toLocation} (${c.distance}km)`}
                  </p>
                  {overLimit && <p className="text-[11.5px]" style={{ color: "var(--danger)" }}>Exceeds {fmtMoney(policy.limitPerClaim)} policy limit</p>}
                </div>
                <div className="flex items-center gap-2">
                  {c.status === "Pending" ? (
                    <>
                      <button onClick={() => decide(c.id, "Approved")} className="pl-btn" style={{ padding: "4px 9px", background: "var(--ledger-bg)", color: "var(--ledger)" }}><Check size={13} /></button>
                      <button onClick={() => decide(c.id, "Rejected")} className="pl-btn" style={{ padding: "4px 9px", background: "var(--danger-bg)", color: "var(--danger)" }}><X size={13} /></button>
                    </>
                  ) : (
                    <StatusStamp status={c.status} />
                  )}
                  <IconBtn danger title="Remove" onClick={() => remove(c.id)}><Trash2 size={13} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AdvancesView({ expenseAdvances, setExpenseAdvances, expenseClaims, employees, empById }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankAdvance(employees[0]?.id || ""));

  async function submit(e) {
    e.preventDefault();
    if (!form.amount) return;
    await setExpenseAdvances([form, ...expenseAdvances]);
    setForm(blankAdvance(employees[0]?.id || ""));
    setShowForm(false);
  }
  async function remove(id) {
    await setExpenseAdvances(expenseAdvances.filter((a) => a.id !== id));
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)} disabled={employees.length === 0}>
          <Plus size={14} /> Issue advance
        </button>
      </div>
      {showForm && (
        <div className="pl-card p-4 mb-5 grid grid-cols-4 gap-2.5">
          <Field label="Employee">
            <select className="pl-input" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Amount"><input type="number" className="pl-input" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></Field>
          <Field label="Purpose"><input className="pl-input" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} /></Field>
          <Field label="Issued date"><input type="date" className="pl-input" value={form.issuedDate} onChange={(e) => setForm({ ...form, issuedDate: e.target.value })} /></Field>
          <div className="flex items-end gap-2 col-span-4">
            <button type="button" onClick={submit} className="pl-btn pl-btn-primary px-3.5 py-2">Issue advance</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {expenseAdvances.length === 0 ? (
        <EmptyState icon={CreditCard} title="No advances issued" hint="Issue a cash advance above — claims can then be settled against it." />
      ) : (
        <table className="w-full text-[12.5px]">
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              {["Employee", "Amount", "Purpose", "Settled", "Remaining", "Status", ""].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {expenseAdvances.map((a) => (
              <tr key={a.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{empById(a.employeeId)?.name || "—"}</td>
                <td className="py-2 pl-mono">{fmtMoney(a.amount)}</td>
                <td className="py-2">{a.purpose || "—"}</td>
                <td className="py-2 pl-mono">{fmtMoney(a.settledAmount || 0)}</td>
                <td className="py-2 pl-mono">{fmtMoney(Number(a.amount) - Number(a.settledAmount || 0))}</td>
                <td className="py-2"><StatusStamp status={a.status} /></td>
                <td className="py-2 text-right"><IconBtn danger title="Remove" onClick={() => remove(a.id)}><Trash2 size={12} /></IconBtn></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function PolicyLimitsView({ expensePolicies, setExpensePolicies }) {
  async function updatePolicy(category, patch) {
    const existing = expensePolicies.find((p) => p.category === category);
    if (existing) {
      await setExpensePolicies(expensePolicies.map((p) => (p.category === category ? { ...p, ...patch } : p)));
    } else {
      await setExpensePolicies([...expensePolicies, { ...blankExpensePolicy(), category, ...patch }]);
    }
  }

  return (
    <div>
      <p className="text-[12px] mb-4" style={{ color: "var(--steel)" }}>Set per-category limits. Claims over the per-claim limit are flagged (not blocked) when submitted.</p>
      <table className="w-full text-[12.5px]">
        <thead>
          <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
            {["Category", "Limit per claim", "Limit per month", "Notes"].map((h) => <th key={h} className="pl-label text-left py-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {EXPENSE_CATEGORIES.map((cat) => {
            const policy = policyFor(cat, expensePolicies) || blankExpensePolicy();
            return (
              <tr key={cat} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-2">{cat}</td>
                <td className="py-2"><input type="number" min="0" className="pl-input" style={{ width: 100 }} value={policy.limitPerClaim} onChange={(e) => updatePolicy(cat, { limitPerClaim: e.target.value })} /></td>
                <td className="py-2"><input type="number" min="0" className="pl-input" style={{ width: 100 }} value={policy.limitPerMonth} onChange={(e) => updatePolicy(cat, { limitPerMonth: e.target.value })} /></td>
                <td className="py-2"><input className="pl-input" value={policy.notes} onChange={(e) => updatePolicy(cat, { notes: e.target.value })} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ================= ASSET MANAGEMENT ================= */

const ASSET_CATEGORIES = ["Laptop", "Mobile", "SIM Card", "Monitor", "Access Card", "Peripheral", "Other"];
const ASSET_CONDITIONS = ["New", "Good", "Fair", "Poor"];

function nextAssetTag(assets) {
  const nums = assets.map((a) => (a.assetTag || "").match(/(\d+)$/)).filter(Boolean).map((m) => parseInt(m[1], 10));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `AST-${String(next).padStart(4, "0")}`;
}
function blankAsset(assets) {
  return {
    id: uid(), assetTag: nextAssetTag(assets), category: ASSET_CATEGORIES[0], name: "", serialNumber: "",
    purchaseDate: todayISO(), purchaseCost: "", status: "In Stock", assignedTo: "", assignedDate: "",
    condition: "New", notes: "", history: [],
  };
}

function AssetManagementTab({ assets, setAssets, employees, empById }) {
  const [view, setView] = useState("inventory"); // inventory | byEmployee
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blankAsset(assets));
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [detailId, setDetailId] = useState(null);

  async function addAsset(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const entry = { ...form, history: [{ id: uid(), date: todayISO(), event: "Purchased", employeeId: "", notes: `Added to inventory as ${form.assetTag}` }] };
    await setAssets([entry, ...assets]);
    setForm(blankAsset([entry, ...assets]));
    setShowForm(false);
  }
  async function patchAsset(id, patch) {
    await setAssets(assets.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }
  async function removeAsset(id) {
    await setAssets(assets.filter((a) => a.id !== id));
    if (detailId === id) setDetailId(null);
  }

  const totalValue = assets.reduce((s, a) => s + (Number(a.purchaseCost) || 0), 0);
  const byStatus = ["In Stock", "Assigned", "Under Repair", "Retired"].map((s) => ({ s, count: assets.filter((a) => a.status === s).length }));

  const filtered = assets.filter((a) => (!categoryFilter || a.category === categoryFilter) && (!statusFilter || a.status === statusFilter));
  const detailAsset = assets.find((a) => a.id === detailId);

  const employeesWithAssets = employees.map((emp) => ({ emp, assigned: assets.filter((a) => a.assignedTo === emp.id && a.status === "Assigned") })).filter((x) => x.assigned.length > 0);

  return (
    <div>
      <SectionHeader
        title="Asset Management"
        subtitle={`${assets.length} asset(s) in inventory · ${fmtMoney(totalValue)} total purchase value`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex" style={{ border: "1px solid var(--border)", borderRadius: 2 }}>
              {[["inventory", "Inventory"], ["byEmployee", "By employee"]].map(([v, label]) => (
                <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
                  {label}
                </button>
              ))}
            </div>
            <button className="pl-btn pl-btn-primary flex items-center gap-1.5 px-3.5 py-2" onClick={() => setShowForm((s) => !s)}>
              <Plus size={14} /> Add asset
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-4 gap-3 mb-6">
        {byStatus.map((s) => (
          <div key={s.s} className="pl-card p-4">
            <p className="pl-display font-bold text-[22px] leading-none">{s.count}</p>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--steel)" }}>{s.s}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="pl-card p-4 mb-6 grid grid-cols-4 gap-2.5">
          <Field label="Asset tag"><input className="pl-input" value={form.assetTag} onChange={(e) => setForm({ ...form, assetTag: e.target.value })} /></Field>
          <Field label="Category"><select className="pl-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{ASSET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Name / model"><input className="pl-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Serial number"><input className="pl-input" value={form.serialNumber} onChange={(e) => setForm({ ...form, serialNumber: e.target.value })} /></Field>
          <Field label="Purchase date"><input type="date" className="pl-input" value={form.purchaseDate} onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })} /></Field>
          <Field label="Purchase cost"><input type="number" min="0" className="pl-input" value={form.purchaseCost} onChange={(e) => setForm({ ...form, purchaseCost: e.target.value })} /></Field>
          <Field label="Condition"><select className="pl-input" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>{ASSET_CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <div className="flex items-end gap-2">
            <button type="button" onClick={addAsset} className="pl-btn pl-btn-primary px-3.5 py-2">Add to inventory</button>
            <button type="button" className="pl-btn pl-btn-ghost px-3.5 py-2" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {view === "inventory" ? (
        <>
          {assets.length > 0 && (
            <div className="flex items-center gap-2.5 mb-3">
              <select className="pl-input" style={{ width: 160 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All categories</option>
                {ASSET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <select className="pl-input" style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All statuses</option>
                {["In Stock", "Assigned", "Under Repair", "Retired"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <span className="flex-1" />
              <button className="pl-btn pl-btn-ghost px-3 py-2" style={{ fontSize: 12 }} onClick={() => downloadCSV("asset-register.csv", assets.map((a) => ({
                assetTag: a.assetTag, category: a.category, name: a.name, serialNumber: a.serialNumber, status: a.status,
                assignedTo: empById(a.assignedTo)?.name || "", purchaseDate: a.purchaseDate, purchaseCost: a.purchaseCost, condition: a.condition,
              })))}>Export CSV</button>
            </div>
          )}

          {assets.length === 0 ? (
            <EmptyState icon={Monitor} title="No assets in inventory" hint="Add laptops, phones, SIMs, and other equipment above to start tracking them." />
          ) : (
            <div className="pl-card divide-y" style={{ borderColor: "var(--border)" }}>
              {filtered.map((a) => (
                <div key={a.id} className="flex items-center justify-between px-4 py-3 flex-wrap gap-2 cursor-pointer" style={{ borderColor: "var(--border)" }} onClick={() => setDetailId(a.id)}>
                  <div>
                    <p className="text-[13.5px] font-medium">{a.name} <span className="pl-mono" style={{ color: "var(--steel)", fontWeight: 400 }}>· {a.assetTag}</span></p>
                    <p className="text-[12px]" style={{ color: "var(--steel)" }}>
                      {a.category}{a.serialNumber ? ` · SN ${a.serialNumber}` : ""}{a.assignedTo ? ` · assigned to ${empById(a.assignedTo)?.name || "—"}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2" onClick={(ev) => ev.stopPropagation()}>
                    <StatusStamp status={a.status} />
                    <IconBtn title="Open" onClick={() => setDetailId(a.id)}><ChevronRight size={13} /></IconBtn>
                    <IconBtn danger title="Remove" onClick={() => removeAsset(a.id)}><Trash2 size={13} /></IconBtn>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        employeesWithAssets.length === 0 ? (
          <EmptyState icon={Users} title="No assets assigned yet" hint="Assign assets from the inventory to see them grouped by employee." />
        ) : (
          <div className="space-y-3">
            {employeesWithAssets.map(({ emp, assigned }) => (
              <div key={emp.id} className="pl-card p-4">
                <p className="pl-display font-semibold text-[14px]">{emp.name}</p>
                <div className="space-y-1.5 mt-2">
                  {assigned.map((a) => (
                    <div key={a.id} className="flex items-center justify-between text-[12.5px] cursor-pointer" onClick={() => setDetailId(a.id)}>
                      <span>{a.name} <span className="pl-mono" style={{ color: "var(--steel)" }}>· {a.assetTag}</span></span>
                      <span style={{ color: "var(--steel)" }}>since {a.assignedDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {detailAsset && (
        <AssetDetailPanel
          asset={detailAsset}
          employees={employees} empById={empById}
          onPatch={(patch) => patchAsset(detailAsset.id, patch)}
          onClose={() => setDetailId(null)}
          onReplace={async (newAssetData) => {
            const replacement = { ...blankAsset(assets), ...newAssetData, assignedTo: detailAsset.assignedTo, assignedDate: todayISO(), status: "Assigned", history: [{ id: uid(), date: todayISO(), event: "Assigned", employeeId: detailAsset.assignedTo, notes: `Replacement for ${detailAsset.assetTag}` }] };
            const updatedAssets = assets.map((a) => (a.id === detailAsset.id
              ? { ...a, status: "Retired", assignedTo: "", history: [{ id: uid(), date: todayISO(), event: "Retired", employeeId: detailAsset.assignedTo, notes: `Replaced by ${replacement.assetTag}` }, ...a.history] }
              : a));
            await setAssets([replacement, ...updatedAssets]);
            setDetailId(null);
          }}
        />
      )}
    </div>
  );
}

function AssetDetailPanel({ asset, employees, empById, onPatch, onClose, onReplace }) {
  const [assignTo, setAssignTo] = useState(asset.assignedTo || employees[0]?.id || "");
  const [repairVendor, setRepairVendor] = useState("");
  const [showReplace, setShowReplace] = useState(false);
  const [replaceForm, setReplaceForm] = useState({ name: asset.name, serialNumber: "", purchaseDate: todayISO(), purchaseCost: "", condition: "New" });

  async function assign() {
    await onPatch({
      status: "Assigned", assignedTo: assignTo, assignedDate: todayISO(),
      history: [{ id: uid(), date: todayISO(), event: "Assigned", employeeId: assignTo, notes: "" }, ...asset.history],
    });
  }
  async function returnAsset() {
    await onPatch({
      status: "In Stock", assignedTo: "", assignedDate: "",
      history: [{ id: uid(), date: todayISO(), event: "Returned", employeeId: asset.assignedTo, notes: "" }, ...asset.history],
    });
  }
  async function sendForRepair() {
    await onPatch({
      status: "Under Repair",
      history: [{ id: uid(), date: todayISO(), event: "Repair Started", employeeId: asset.assignedTo, notes: repairVendor ? `Vendor: ${repairVendor}` : "" }, ...asset.history],
    });
    setRepairVendor("");
  }
  async function repairComplete() {
    await onPatch({
      status: asset.assignedTo ? "Assigned" : "In Stock",
      history: [{ id: uid(), date: todayISO(), event: "Repair Completed", employeeId: asset.assignedTo, notes: "" }, ...asset.history],
    });
  }
  async function retire() {
    await onPatch({
      status: "Retired", assignedTo: "",
      history: [{ id: uid(), event: "Retired", date: todayISO(), employeeId: asset.assignedTo, notes: "" }, ...asset.history],
    });
  }

  return (
    <div className="fixed inset-0 flex items-center justify-end z-50" style={{ background: "rgba(28,35,33,0.35)" }} onClick={onClose}>
      <div className="pl-card pl-scrollbar h-full" style={{ width: 460, maxWidth: "94vw", borderRadius: 0, overflowY: "auto", background: "var(--paper)" }} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 flex items-start justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <p className="pl-display font-bold text-[18px]">{asset.name}</p>
            <p className="pl-mono text-[11.5px] mt-0.5" style={{ color: "var(--steel)" }}>{asset.assetTag} · {asset.category}</p>
            <div className="mt-2"><StatusStamp status={asset.status} /></div>
          </div>
          <IconBtn title="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>

        <div className="p-5 space-y-5">
          <div className="text-[12.5px] space-y-1">
            {asset.serialNumber && <p>Serial: {asset.serialNumber}</p>}
            <p style={{ color: "var(--steel)" }}>Purchased {asset.purchaseDate} · {fmtMoney(asset.purchaseCost)} · {asset.condition} condition</p>
            {asset.assignedTo && <p style={{ color: "var(--steel)" }}>Assigned to <b style={{ color: "var(--ink)" }}>{empById(asset.assignedTo)?.name || "—"}</b> since {asset.assignedDate}</p>}
          </div>

          {(asset.status === "In Stock") && (
            <div>
              <p className="pl-label">Assign</p>
              <div className="flex gap-2">
                <select className="pl-input" value={assignTo} onChange={(e) => setAssignTo(e.target.value)}>
                  {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
                <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={assign}>Assign</button>
              </div>
            </div>
          )}

          {asset.status === "Assigned" && (
            <div className="flex gap-2">
              <button className="pl-btn pl-btn-ghost px-2.5 py-1.5" style={{ fontSize: 12 }} onClick={returnAsset}><RefreshCcw size={12} className="inline mr-1" />Mark returned</button>
              <button className="pl-btn pl-btn-ghost px-2.5 py-1.5" style={{ fontSize: 12 }} onClick={() => setShowReplace((s) => !s)}><RefreshCcw size={12} className="inline mr-1" />Replace</button>
            </div>
          )}

          {(asset.status === "In Stock" || asset.status === "Assigned") && (
            <div>
              <p className="pl-label"><Wrench size={11} className="inline mr-1" />Repair</p>
              <div className="flex gap-2">
                <input className="pl-input" placeholder="Vendor (optional)" value={repairVendor} onChange={(e) => setRepairVendor(e.target.value)} />
                <button className="pl-btn pl-btn-ghost px-3 py-1.5" style={{ fontSize: 12 }} onClick={sendForRepair}>Send for repair</button>
              </div>
            </div>
          )}
          {asset.status === "Under Repair" && (
            <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={repairComplete}>Repair completed — return to service</button>
          )}

          {showReplace && (
            <div className="pl-card p-3 space-y-2">
              <p className="pl-label" style={{ marginBottom: 0 }}>New replacement asset</p>
              <input className="pl-input" placeholder="Name / model" value={replaceForm.name} onChange={(e) => setReplaceForm({ ...replaceForm, name: e.target.value })} />
              <input className="pl-input" placeholder="Serial number" value={replaceForm.serialNumber} onChange={(e) => setReplaceForm({ ...replaceForm, serialNumber: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <input type="date" className="pl-input" value={replaceForm.purchaseDate} onChange={(e) => setReplaceForm({ ...replaceForm, purchaseDate: e.target.value })} />
                <input type="number" className="pl-input" placeholder="Cost" value={replaceForm.purchaseCost} onChange={(e) => setReplaceForm({ ...replaceForm, purchaseCost: e.target.value })} />
              </div>
              <button className="pl-btn pl-btn-primary px-3 py-1.5" style={{ fontSize: 12 }} onClick={() => onReplace(replaceForm)}>Retire this asset &amp; issue replacement</button>
            </div>
          )}

          {asset.status !== "Retired" && (
            <button className="pl-btn pl-btn-ghost px-2.5 py-1.5" style={{ fontSize: 12, color: "var(--danger)" }} onClick={retire}>Retire this asset</button>
          )}

          <div>
            <p className="pl-label">History</p>
            {asset.history.length === 0 ? (
              <p className="text-[12px]" style={{ color: "var(--steel)" }}>No history yet.</p>
            ) : (
              <div className="space-y-1.5">
                {asset.history.map((h) => (
                  <div key={h.id} className="text-[12px] pl-card px-3 py-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{h.event}</span>
                      <span className="pl-mono" style={{ color: "var(--steel)" }}>{h.date}</span>
                    </div>
                    {h.employeeId && <p style={{ color: "var(--steel)" }}>{empById(h.employeeId)?.name || "—"}</p>}
                    {h.notes && <p style={{ color: "var(--steel)" }}>{h.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= AI RECRUITMENT ================= */

async function callClaudeAI(systemPrompt, userPrompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  if (!response.ok) throw new Error(`AI request failed (HTTP ${response.status}). This feature needs this app to be running as a live Claude.ai artifact.`);
  const data = await response.json();
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
  if (!text) throw new Error("The AI returned an empty response — try again.");
  return text;
}
function parseAIJson(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}
function normName(s) { return (s || "").toLowerCase().trim().replace(/\s+/g, " "); }
function normEmail(s) { return (s || "").toLowerCase().trim(); }
function normPhone(s) { return (s || "").replace(/\D/g, ""); }

function findDuplicateGroups(applicants) {
  const used = new Set();
  const groups = [];
  for (let i = 0; i < applicants.length; i++) {
    if (used.has(applicants[i].id)) continue;
    const group = [applicants[i]];
    for (let j = i + 1; j < applicants.length; j++) {
      if (used.has(applicants[j].id)) continue;
      const a = applicants[i], b = applicants[j];
      const emailMatch = a.email && b.email && normEmail(a.email) === normEmail(b.email);
      const phoneMatch = a.phone && b.phone && normPhone(a.phone).length >= 7 && normPhone(a.phone) === normPhone(b.phone);
      const na = normName(a.name), nb = normName(b.name);
      const nameMatch = na.length > 3 && nb.length > 3 && levenshtein(na, nb) <= 2;
      if (emailMatch || phoneMatch || nameMatch) {
        group.push(b);
        used.add(b.id);
      }
    }
    if (group.length > 1) {
      group.forEach((g) => used.add(g.id));
      groups.push(group);
    }
  }
  return groups;
}

function statisticalJoiningProbability(applicant, applicants) {
  const sameSource = applicants.filter((a) => a.source === applicant.source && a.id !== applicant.id && (a.stage === "Hired" || (a.joiningOutcome && a.joiningOutcome !== "Pending")));
  if (sameSource.length < 3) return null;
  const joined = sameSource.filter((a) => a.joiningOutcome !== "Did Not Join").length;
  return Math.round((joined / sameSource.length) * 100);
}

function AIRecruitmentTab({ applicants, setApplicants, jobs }) {
  const [view, setView] = useState("workspace");
  const [applicantId, setApplicantId] = useState(applicants[0]?.id || "");
  const applicant = applicants.find((a) => a.id === applicantId);
  const job = applicant ? jobs.find((j) => j.id === applicant.jobId) : null;

  const [resumeDraft, setResumeDraft] = useState(applicant?.resumeText || "");
  useEffect(() => { setResumeDraft(applicant?.resumeText || ""); }, [applicantId]);

  const [loadingAction, setLoadingAction] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function patchApplicant(patch) {
    await setApplicants(applicants.map((a) => (a.id === applicantId ? { ...a, ...patch } : a)));
  }
  async function saveResumeText() {
    await patchApplicant({ resumeText: resumeDraft });
  }

  async function runAction(key, fn) {
    setErrorMsg("");
    setLoadingAction(key);
    try {
      await fn();
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setLoadingAction(null);
    }
  }

  async function runMatch() {
    const system = "You are an expert technical recruiter. Given a candidate's resume/notes and a job, output ONLY valid JSON (no markdown, no preamble) in this exact shape: {\"score\": <integer 0-100>, \"strengths\": [<3-5 short strings>], \"gaps\": [<2-4 short strings>], \"summary\": \"<2-3 sentence assessment>\"}";
    const user = `JOB: ${job?.title || "—"}\nDepartment: ${job?.department || "—"}\n\nCANDIDATE RESUME / NOTES:\n${resumeDraft || applicant.resumeNotes || "(no resume text provided)"}\n\nScore the fit and respond with JSON only.`;
    const text = await callClaudeAI(system, user);
    const parsed = parseAIJson(text);
    await patchApplicant({ aiMatch: { ...parsed, computedAt: new Date().toISOString() } });
  }

  async function runQuestions() {
    const system = "You are an expert interviewer. Given a job and a candidate's background, generate tailored interview questions. Output ONLY valid JSON in this exact shape: {\"questions\": [{\"category\": \"Technical\"|\"Behavioral\"|\"Culture Fit\", \"question\": \"...\"}]} with 6-8 questions spread across the three categories.";
    const user = `JOB: ${job?.title || "—"} — ${job?.department || "—"}\n\nCANDIDATE BACKGROUND:\n${resumeDraft || applicant.resumeNotes || "(no resume text provided)"}\n\nGenerate tailored interview questions as JSON.`;
    const text = await callClaudeAI(system, user);
    const parsed = parseAIJson(text);
    await patchApplicant({ aiQuestions: { questions: parsed.questions, computedAt: new Date().toISOString() } });
  }

  async function runSummary() {
    const system = "You are an HR assistant. Summarize this candidate for a hiring manager in 3-4 concise sentences covering background, key strengths, and any notable gaps or risks. Output ONLY valid JSON in this exact shape: {\"summary\": \"...\"}";
    const scorecardNotes = (applicant.scorecards || []).map((sc) => `Interviewer ${sc.interviewer}: ${sc.recommendation} — ${sc.notes}`).join("\n");
    const user = `CANDIDATE: ${applicant.name}\nApplying for: ${job?.title || "—"}\nSource: ${applicant.source}\nStage: ${applicant.stage}\n\nRESUME / NOTES:\n${resumeDraft || applicant.resumeNotes || "(none provided)"}\n\nSCORECARD NOTES:\n${scorecardNotes || "(none yet)"}\n\nSummarize as JSON.`;
    const text = await callClaudeAI(system, user);
    const parsed = parseAIJson(text);
    await patchApplicant({ aiSummary: { text: parsed.summary, computedAt: new Date().toISOString() } });
  }

  async function runJoiningProbability() {
    const statistical = statisticalJoiningProbability(applicant, applicants);
    const system = "You are a recruiting analyst. Based on the candidate's situation described below and typical hiring patterns, estimate the probability (0-100) that they will actually join if offered the role, and briefly explain the key factors. Output ONLY valid JSON in this exact shape: {\"probability\": <integer 0-100>, \"reasoning\": \"<2-3 sentences>\"}";
    const user = `CANDIDATE: ${applicant.name}\nSource: ${applicant.source}\nCurrent stage: ${applicant.stage}\nOffer start date: ${applicant.offer?.startDate || "not yet set"}\n\nRESUME / NOTES:\n${resumeDraft || applicant.resumeNotes || "(none provided)"}\n\nEstimate joining probability as JSON.`;
    const text = await callClaudeAI(system, user);
    const parsed = parseAIJson(text);
    await patchApplicant({ aiJoiningProbability: { statisticalPct: statistical, aiPct: parsed.probability, aiReasoning: parsed.reasoning, computedAt: new Date().toISOString() } });
  }

  return (
    <div>
      <SectionHeader
        title="AI Recruitment"
        subtitle="CV-job matching, AI scoring, duplicate detection, interview questions, summaries, and joining-probability estimates"
      />

      <div className="pl-card p-3.5 mb-6" style={{ borderColor: "var(--gold-bg)" }}>
        <p className="text-[12px]" style={{ color: "var(--steel)" }}>
          <Wand2 size={13} className="inline mr-1.5" style={{ color: "var(--gold)" }} />
          The AI features below call Claude directly from this app and work when it's running as a live Claude.ai artifact. Duplicate detection doesn't need AI and always works. If this file is deployed outside Claude.ai, the AI actions will show an error — you'd need to wire up your own API endpoint in <span className="pl-mono">callClaudeAI()</span> near the top of the file.
        </p>
      </div>

      <div className="flex flex-wrap mb-6" style={{ border: "1px solid var(--border)", borderRadius: 2, width: "fit-content" }}>
        {[["workspace", "Candidate AI tools"], ["duplicates", "Duplicate detection"]].map(([v, label]) => (
          <button key={v} onClick={() => setView(v)} className="pl-btn" style={{ padding: "7px 12px", fontSize: 12.5, background: view === v ? "var(--ink)" : "transparent", color: view === v ? "#fff" : "var(--ink)" }}>
            {label}
          </button>
        ))}
      </div>

      {view === "workspace" ? (
        applicants.length === 0 ? (
          <EmptyState icon={Wand2} title="No candidates yet" hint="Add candidates in Recruitment / ATS first." />
        ) : (
          <div>
            <Field label="Candidate">
              <select className="pl-input mb-4" style={{ maxWidth: 320 }} value={applicantId} onChange={(e) => setApplicantId(e.target.value)}>
                {applicants.map((a) => <option key={a.id} value={a.id}>{a.name} — {jobs.find((j) => j.id === a.jobId)?.title || "—"}</option>)}
              </select>
            </Field>

            {applicant && (
              <>
                <div className="pl-card p-4 mb-5">
                  <p className="pl-label mb-1.5">Resume / notes (used by the AI actions below)</p>
                  <textarea className="pl-input" rows={5} placeholder="Paste resume text, LinkedIn summary, or detailed notes here…" value={resumeDraft} onChange={(e) => setResumeDraft(e.target.value)} onBlur={saveResumeText} />
                  <p className="text-[11px] mt-1.5" style={{ color: "var(--steel)" }}>Saved automatically when you click away.</p>
                </div>

                {errorMsg && (
                  <div className="pl-card p-3 mb-4" style={{ borderColor: "var(--danger-bg)" }}>
                    <p className="text-[12px]" style={{ color: "var(--danger)" }}>{errorMsg}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {/* CV Match & Score */}
                  <div className="pl-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="pl-display font-semibold text-[14px]"><Target size={14} className="inline mr-1.5" />CV-job match &amp; score</p>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => runAction("match", runMatch)} disabled={loadingAction === "match"}>
                        {loadingAction === "match" ? "Running…" : "Run"}
                      </button>
                    </div>
                    {applicant.aiMatch ? (
                      <div className="mt-2.5">
                        <p className="pl-display font-bold text-[26px]">{applicant.aiMatch.score}<span className="text-[13px] font-normal" style={{ color: "var(--steel)" }}>/100</span></p>
                        <p className="text-[12.5px] mt-1.5">{applicant.aiMatch.summary}</p>
                        {applicant.aiMatch.strengths?.length > 0 && (
                          <div className="mt-2">
                            <p className="text-[11px] font-semibold" style={{ color: "var(--ledger)" }}>STRENGTHS</p>
                            <ul className="text-[12px] mt-0.5" style={{ paddingLeft: 16 }}>{applicant.aiMatch.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                          </div>
                        )}
                        {applicant.aiMatch.gaps?.length > 0 && (
                          <div className="mt-2">
                            <p className="text-[11px] font-semibold" style={{ color: "var(--rust)" }}>GAPS</p>
                            <ul className="text-[12px] mt-0.5" style={{ paddingLeft: 16 }}>{applicant.aiMatch.gaps.map((s, i) => <li key={i}>{s}</li>)}</ul>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-[12px] mt-2" style={{ color: "var(--steel)" }}>Not run yet.</p>
                    )}
                  </div>

                  {/* AI Summary */}
                  <div className="pl-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="pl-display font-semibold text-[14px]"><FileText size={14} className="inline mr-1.5" />AI candidate summary</p>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => runAction("summary", runSummary)} disabled={loadingAction === "summary"}>
                        {loadingAction === "summary" ? "Running…" : "Run"}
                      </button>
                    </div>
                    {applicant.aiSummary ? (
                      <p className="text-[12.5px] mt-2.5">{applicant.aiSummary.text}</p>
                    ) : (
                      <p className="text-[12px] mt-2" style={{ color: "var(--steel)" }}>Not run yet.</p>
                    )}
                  </div>

                  {/* Interview Questions */}
                  <div className="pl-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="pl-display font-semibold text-[14px]"><MessageSquare size={14} className="inline mr-1.5" />Interview questions</p>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => runAction("questions", runQuestions)} disabled={loadingAction === "questions"}>
                        {loadingAction === "questions" ? "Running…" : "Run"}
                      </button>
                    </div>
                    {applicant.aiQuestions ? (
                      <div className="space-y-1.5 mt-2.5">
                        {applicant.aiQuestions.questions.map((q, i) => (
                          <div key={i} className="text-[12.5px]">
                            <span className="pl-mono text-[10px]" style={{ color: "var(--gold)" }}>{q.category?.toUpperCase()}</span>
                            <p>{q.question}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[12px] mt-2" style={{ color: "var(--steel)" }}>Not run yet.</p>
                    )}
                  </div>

                  {/* Joining probability */}
                  <div className="pl-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="pl-display font-semibold text-[14px]"><TrendingDown size={14} className="inline mr-1.5" style={{ transform: "scaleY(-1)" }} />Joining probability</p>
                      <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11.5 }} onClick={() => runAction("joining", runJoiningProbability)} disabled={loadingAction === "joining"}>
                        {loadingAction === "joining" ? "Running…" : "Run"}
                      </button>
                    </div>
                    {applicant.aiJoiningProbability ? (
                      <div className="mt-2.5">
                        <div className="flex gap-4">
                          <div>
                            <p className="pl-display font-bold text-[22px]">{applicant.aiJoiningProbability.statisticalPct !== null ? `${applicant.aiJoiningProbability.statisticalPct}%` : "—"}</p>
                            <p className="text-[10.5px]" style={{ color: "var(--steel)" }}>Historical (by source)</p>
                          </div>
                          <div>
                            <p className="pl-display font-bold text-[22px]">{applicant.aiJoiningProbability.aiPct}%</p>
                            <p className="text-[10.5px]" style={{ color: "var(--steel)" }}>AI estimate</p>
                          </div>
                        </div>
                        <p className="text-[12px] mt-2">{applicant.aiJoiningProbability.aiReasoning}</p>
                        {applicant.aiJoiningProbability.statisticalPct === null && (
                          <p className="text-[11px] mt-1" style={{ color: "var(--steel)" }}>Not enough historical data for this source yet — showing the AI estimate only.</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-[12px] mt-2" style={{ color: "var(--steel)" }}>Not run yet.</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )
      ) : (
        <DuplicateDetectionView applicants={applicants} setApplicants={setApplicants} jobs={jobs} />
      )}
    </div>
  );
}

function DuplicateDetectionView({ applicants, setApplicants, jobs }) {
  const groups = findDuplicateGroups(applicants);

  async function rejectAsDuplicate(applicant, keeper) {
    await setApplicants(applicants.map((a) => (a.id === applicant.id ? { ...a, stage: "Rejected", rejectReason: `Duplicate of ${keeper.name} (${a.id !== keeper.id ? "detected by matching name/email/phone" : ""})`.trim() } : a)));
  }

  return groups.length === 0 ? (
    <EmptyState icon={Search} title="No duplicates found" hint="Matches on exact email, exact phone, or very similar names across all candidates." />
  ) : (
    <div className="space-y-4">
      {groups.map((group, gi) => (
        <div key={gi} className="pl-card p-4">
          <p className="pl-label mb-2">Possible duplicate group {gi + 1}</p>
          <div className="space-y-2">
            {group.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-[12.5px]">
                <div>
                  <p className="font-medium">{a.name} <span style={{ color: "var(--steel)", fontWeight: 400 }}>· {jobs.find((j) => j.id === a.jobId)?.title || "—"}</span></p>
                  <p style={{ color: "var(--steel)" }}>{a.email || "—"} · {a.phone || "—"} · applied {a.appliedDate} · <StatusStamp status={a.stage} /></p>
                </div>
                {a.stage !== "Rejected" && (
                  <button className="pl-btn pl-btn-ghost px-2.5 py-1" style={{ fontSize: 11 }} onClick={() => rejectAsDuplicate(a, group.find((g) => g.id !== a.id))}>
                    Reject as duplicate
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

