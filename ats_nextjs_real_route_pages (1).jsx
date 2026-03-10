import React, { useMemo, useState } from 'react';

// Single-file safe ATS routes demo
//
// Why this fixes the error:
// The previous canvas document pasted multiple Next.js files into one executable file.
// That caused duplicate declarations like `import Link from 'next/link'` more than once.
// This rewrite keeps everything in ONE valid React module with no duplicate imports.
//
// In a real Next.js project, each section here should live in its own file.

// -----------------------------------------------------
// Tiny self-tests
// -----------------------------------------------------
function runSelfTests() {
  const menu = getMenuItems();
  const recruiterRows = getRecruiterCandidates();

  return [
    {
      name: 'menu contains dashboard route',
      pass: menu.some((item) => item.href === '/admin/dashboard'),
    },
    {
      name: 'recruiter candidates list is not empty',
      pass: recruiterRows.length > 0,
    },
    {
      name: 'candidate ids are unique',
      pass: new Set(recruiterRows.map((row) => row.id)).size === recruiterRows.length,
    },
    {
      name: 'status badge mapper returns style for Follow-up',
      pass: getStatusClasses('Follow-up').length > 0,
    },
  ];
}

type RouteKey = 'login' | 'admin-dashboard' | 'recruiter-dashboard' | 'recruiter-candidates' | 'recruiter-followups';

type CandidateStatus = 'New' | 'Follow-up' | 'Shortlisted' | 'Selected' | 'RNR';

type CandidateRow = {
  id: number;
  name: string;
  mobile: string;
  role: string;
  status: CandidateStatus;
  nextFollowup: string;
  remark?: string;
};

function getMenuItems() {
  return [
    { label: 'Dashboard', href: '/admin/dashboard', route: 'admin-dashboard' as RouteKey },
    { label: 'Candidates', href: '/recruiter/candidates', route: 'recruiter-candidates' as RouteKey },
    { label: 'Follow-ups', href: '/recruiter/followups', route: 'recruiter-followups' as RouteKey },
    { label: 'Reports', href: '/admin/reports', route: 'admin-dashboard' as RouteKey },
    { label: 'Upload Data', href: '/admin/upload', route: 'admin-dashboard' as RouteKey },
    { label: 'Assignments', href: '/admin/assignments', route: 'admin-dashboard' as RouteKey },
    { label: 'Users', href: '/admin/users', route: 'admin-dashboard' as RouteKey },
    { label: 'Settings', href: '/settings', route: 'admin-dashboard' as RouteKey },
  ];
}

function getRecruiterCandidates(): CandidateRow[] {
  return [
    {
      id: 1,
      name: 'Rahul Verma',
      mobile: '9876543210',
      role: 'BPO Executive',
      status: 'Follow-up',
      nextFollowup: '11 Mar 2026',
      remark: 'Interested, asked to call before 11 AM.',
    },
    {
      id: 2,
      name: 'Neha Gupta',
      mobile: '9765432101',
      role: 'Customer Care',
      status: 'New',
      nextFollowup: '11 Mar 2026',
      remark: 'Fresh profile assigned today.',
    },
    {
      id: 3,
      name: 'Priya Singh',
      mobile: '9811122233',
      role: 'Customer Support',
      status: 'Shortlisted',
      nextFollowup: '12 Mar 2026',
      remark: 'Ready for interview.',
    },
    {
      id: 4,
      name: 'Rohit Mishra',
      mobile: '9900011223',
      role: 'Telecaller',
      status: 'Selected',
      nextFollowup: '13 Mar 2026',
      remark: 'Offer discussion pending.',
    },
    {
      id: 5,
      name: 'Amit Kumar',
      mobile: '9898989898',
      role: 'Sales Executive',
      status: 'RNR',
      nextFollowup: '10 Mar 2026',
      remark: 'Not reachable, retry after lunch.',
    },
  ];
}

function getStatusClasses(status: string) {
  switch (status) {
    case 'Shortlisted':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    case 'Selected':
      return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'Follow-up':
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'RNR':
      return 'bg-rose-50 text-rose-700 border border-rose-200';
    case 'New':
      return 'bg-slate-50 text-slate-700 border border-slate-200';
    default:
      return 'bg-slate-50 text-slate-700 border border-slate-200';
  }
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white">
        ATS
      </div>
      <div>
        <h1 className="text-xl font-bold">Trove ATS</h1>
        <p className="text-sm text-slate-500">Recruitment Portal</p>
      </div>
    </div>
  );
}

function RouteButton({
  label,
  onClick,
  primary = false,
}: {
  label: string;
  onClick?: () => void;
  primary?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={
        primary
          ? 'rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90'
          : 'rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50'
      }
    >
      {label}
    </button>
  );
}

function Sidebar({ currentRoute, onNavigate }: { currentRoute: RouteKey; onNavigate: (route: RouteKey) => void }) {
  const menu = getMenuItems();

  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white lg:block">
      <div className="border-b border-slate-200 px-6 py-6">
        <Brand />
      </div>

      <nav className="p-4">
        <div className="space-y-2">
          {menu.map((item) => {
            const active = item.route === currentRoute || (currentRoute === 'recruiter-dashboard' && item.route === 'admin-dashboard');
            return (
              <button
                key={item.href}
                onClick={() => onNavigate(item.route)}
                className={`block w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                  active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}

function AppShell({
  currentRoute,
  onNavigate,
  title,
  subtitle,
  actions,
  children,
}: {
  currentRoute: RouteKey;
  onNavigate: (route: RouteKey) => void;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar currentRoute={currentRoute} onNavigate={onNavigate} />

        <main className="flex-1">
          <header className="border-b border-slate-200 bg-white">
            <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <div>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="text-sm text-slate-500">{subtitle}</p>
              </div>
              {actions}
            </div>
          </header>

          <section className="px-4 py-6 sm:px-6 lg:px-8">{children}</section>
        </main>
      </div>
    </div>
  );
}

function LoginPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="hidden bg-slate-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-bold text-slate-900">
                ATS
              </div>
              <div>
                <h1 className="text-2xl font-bold">Trove ATS</h1>
                <p className="text-sm text-slate-300">Recruitment Portal</p>
              </div>
            </div>

            <div className="mt-16 max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Login Experience</p>
              <h2 className="mt-5 text-5xl font-bold leading-tight">A clean portal for recruiters, team leaders, and admin.</h2>
              <p className="mt-6 text-base leading-7 text-slate-300">
                Recruiters can call candidates, update status, plan follow-ups, and track daily performance from one dashboard.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Daily Calls', '86'],
              ['Shortlisted', '19'],
              ['Selected', '6'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-300">{label}</p>
                <p className="mt-2 text-3xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
            <div className="lg:hidden">
              <Brand />
            </div>

            <div className="mt-6 lg:mt-0">
              <p className="text-sm font-medium text-slate-500">Welcome back</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Sign in to continue</h2>
              <p className="mt-2 text-sm text-slate-500">Access recruiter dashboard, follow-ups, and live team reports.</p>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <input type="email" placeholder="recruiter@company.com" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <input type="password" placeholder="••••••••" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400" />
              </div>

              <RouteButton label="Sign In" primary onClick={() => onNavigate('admin-dashboard')} />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Role-based access: Admin, Team Leader, Recruiter</div>
          </div>
        </section>
      </div>
    </div>
  );
}

function KPIGrid({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {items.map((item) => (
        <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

function AdminDashboardPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const kpis = [
    { label: 'Total Candidates', value: '1,248' },
    { label: 'Calls Today', value: '86' },
    { label: 'Follow-ups Due', value: '34' },
    { label: 'Shortlisted', value: '19' },
    { label: 'Selected', value: '6' },
    { label: 'Joined', value: '2' },
  ];

  const recruiters = [
    { name: 'Anjali', calls: 18, followups: 9, shortlisted: 4, selected: 1 },
    { name: 'Nisha', calls: 14, followups: 6, shortlisted: 3, selected: 1 },
    { name: 'Ravi', calls: 12, followups: 7, shortlisted: 2, selected: 0 },
    { name: 'Pooja', calls: 16, followups: 5, shortlisted: 5, selected: 2 },
  ];

  return (
    <AppShell
      currentRoute="admin-dashboard"
      onNavigate={onNavigate}
      title="Admin Dashboard"
      subtitle="Recruiter productivity, hiring pipeline, and daily operations."
      actions={
        <div className="flex flex-col gap-3 sm:flex-row">
          <RouteButton label="Export Report" />
          <RouteButton label="Upload Candidates" primary />
        </div>
      }
    >
      <KPIGrid items={kpis} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold">Hiring Pipeline</h3>
          <p className="text-sm text-slate-500">Stage-wise hiring summary.</p>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {[
              ['New', '320'],
              ['Follow-up', '210'],
              ['Shortlisted', '95'],
              ['Interview', '42'],
              ['Selected', '12'],
              ['Joined', '5'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4 text-center">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Recruiter Performance</h3>
          <p className="mt-1 text-sm text-slate-500">Daily productivity snapshot.</p>

          <div className="mt-5 space-y-3">
            {recruiters.map((person) => (
              <div key={person.name} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{person.name}</p>
                  <p className="text-sm text-slate-500">{person.calls} calls</p>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-white p-2">
                    <p className="text-slate-500">Follow-up</p>
                    <p className="mt-1 font-semibold">{person.followups}</p>
                  </div>
                  <div className="rounded-xl bg-white p-2">
                    <p className="text-slate-500">Shortlist</p>
                    <p className="mt-1 font-semibold">{person.shortlisted}</p>
                  </div>
                  <div className="rounded-xl bg-white p-2">
                    <p className="text-slate-500">Selected</p>
                    <p className="mt-1 font-semibold">{person.selected}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function RecruiterDashboardPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const recruiterStats = [
    { label: 'Assigned', value: '148' },
    { label: 'Calls Today', value: '18' },
    { label: 'Follow-ups Due', value: '9' },
    { label: 'Shortlisted', value: '4' },
    { label: 'Selected', value: '1' },
    { label: 'Joined', value: '0' },
  ];

  const todayQueue = getRecruiterCandidates().slice(0, 3);

  return (
    <AppShell
      currentRoute="recruiter-dashboard"
      onNavigate={onNavigate}
      title="Recruiter Dashboard"
      subtitle="Professional recruiter workspace with fast calling and follow-up actions."
      actions={<RouteButton label="Open My Candidates" primary onClick={() => onNavigate('recruiter-candidates')} />}
    >
      <KPIGrid items={recruiterStats} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold">Today Priority Queue</h3>
          <p className="text-sm text-slate-500">Candidates that need immediate recruiter action.</p>

          <div className="mt-5 space-y-3">
            {todayQueue.map((item) => (
              <div
                key={`${item.id}-${item.mobile}`}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role} • {item.mobile}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.remark}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(item.status)}`}>{item.status}</span>
                  <RouteButton label="Update" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Today Summary</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Follow-ups completed</span>
                <strong>7</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Callbacks pending</span>
                <strong>4</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Interviews lined up</span>
                <strong>2</strong>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <div className="mt-4 grid gap-3">
              <RouteButton label="Add Feedback" primary />
              <RouteButton label="Open Follow-ups" onClick={() => onNavigate('recruiter-followups')} />
              <RouteButton label="View Reports" />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function RecruiterCandidatesPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const [search, setSearch] = useState('');
  const rows = getRecruiterCandidates();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((candidate) => `${candidate.name} ${candidate.mobile} ${candidate.role}`.toLowerCase().includes(q));
  }, [rows, search]);

  return (
    <AppShell
      currentRoute="recruiter-candidates"
      onNavigate={onNavigate}
      title="My Candidates"
      subtitle="Fast working table for recruiter calling updates."
      actions={
        <div className="flex gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidate"
            className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-slate-400"
          />
          <RouteButton label="Filter Status" primary />
        </div>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-sm text-slate-500">
                <th className="px-4">Candidate</th>
                <th className="px-4">Mobile</th>
                <th className="px-4">Role</th>
                <th className="px-4">Status</th>
                <th className="px-4">Next Follow-up</th>
                <th className="px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((candidate) => (
                <tr key={candidate.id}>
                  <td className="rounded-l-2xl bg-slate-50 px-4 py-4 text-sm font-medium">{candidate.name}</td>
                  <td className="bg-slate-50 px-4 py-4 text-sm text-slate-600">{candidate.mobile}</td>
                  <td className="bg-slate-50 px-4 py-4 text-sm text-slate-600">{candidate.role}</td>
                  <td className="bg-slate-50 px-4 py-4 text-sm">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(candidate.status)}`}>{candidate.status}</span>
                  </td>
                  <td className="bg-slate-50 px-4 py-4 text-sm text-slate-600">{candidate.nextFollowup}</td>
                  <td className="rounded-r-2xl bg-slate-50 px-4 py-4 text-sm">
                    <RouteButton label="Call / Update" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

function RecruiterFollowupsPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const rows = [
    { name: 'Rahul Verma', role: 'BPO Executive', date: '11 Mar 2026', priority: 'High' },
    { name: 'Amit Kumar', role: 'Sales Executive', date: '10 Mar 2026', priority: 'High' },
    { name: 'Neha Gupta', role: 'Customer Care', date: '11 Mar 2026', priority: 'Medium' },
  ];

  return (
    <AppShell
      currentRoute="recruiter-followups"
      onNavigate={onNavigate}
      title="Follow-ups"
      subtitle="Track due and overdue follow-up actions."
      actions={<RouteButton label="Add Follow-up" primary />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Due Today</p>
          <p className="mt-3 text-3xl font-semibold">9</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Overdue</p>
          <p className="mt-3 text-3xl font-semibold">3</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed Today</p>
          <p className="mt-3 text-3xl font-semibold">7</p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="p-2">Candidate</th>
                <th className="p-2">Role</th>
                <th className="p-2">Follow-up Date</th>
                <th className="p-2">Priority</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.name}-${row.date}`} className="border-t border-slate-200">
                  <td className="p-2">{row.name}</td>
                  <td className="p-2">{row.role}</td>
                  <td className="p-2">{row.date}</td>
                  <td className="p-2">{row.priority}</td>
                  <td className="p-2">
                    <RouteButton label="Update" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

export default function ATSNextjsRealRoutePagesFixed() {
  const [route, setRoute] = useState<RouteKey>('login');
  const tests = runSelfTests();

  return (
    <div>
      {route === 'login' && <LoginPage onNavigate={setRoute} />}
      {route === 'admin-dashboard' && <AdminDashboardPage onNavigate={setRoute} />}
      {route === 'recruiter-dashboard' && <RecruiterDashboardPage onNavigate={setRoute} />}
      {route === 'recruiter-candidates' && <RecruiterCandidatesPage onNavigate={setRoute} />}
      {route === 'recruiter-followups' && <RecruiterFollowupsPage onNavigate={setRoute} />}

      <div className="border-t border-slate-200 bg-white px-4 py-4 text-sm text-slate-600">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold text-slate-900">Self-tests</p>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {tests.map((test) => (
              <div key={test.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>{test.name}</span>
                <span className={test.pass ? 'font-semibold text-green-700' : 'font-semibold text-red-700'}>
                  {test.pass ? 'PASS' : 'FAIL'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Real Next.js file split reference:
// src/app/login/page.tsx
// src/components/ats/sidebar.tsx
// src/components/ats/app-shell.tsx
// src/app/admin/dashboard/page.tsx
// src/app/recruiter/dashboard/page.tsx
// src/app/recruiter/candidates/page.tsx
// src/app/recruiter/followups/page.tsx
//
// In the real project, `next/link` should be imported only inside the file that needs it.
// The previous error happened because multiple file contents were pasted into one executable module.
