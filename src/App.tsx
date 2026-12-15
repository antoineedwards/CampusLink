import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import campusLinkLogo from './campuslink-logo.png'

const icons = {
  today: 'M3 10.5 12 3l9 7.5V21H3z M9 21v-7h6v7',
  explore: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M16 8l-2 6-6 2 2-6z',
  path: 'M4 20h5V9h6v7h5V4 M17 7l3-3 3 3 M1 20h3',
  inbox: 'M4 4h16v13H9l-5 4z M8 9h8 M8 13h5',
  you: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6 6-6-6 6-6',
  chevron: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  lock: 'M6 10h12v11H6z M9 10V7a3 3 0 0 1 6 0v3 M12 14v3',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  bookmark: 'M6 4h12v17l-6-4-6 4z',
  swap: 'M3 7h16l-4-4m4 4-4 4 M21 17H5l4-4m-4 4 4 4',
  case: 'M3 7h18v14H3z M8 7V3h8v4 M3 12c5 3 13 3 18 0 M10 14h4',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M18 6 6 18',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M14.5 14.5 21 21',
  filters: 'M4 7h16M4 17h16 M8 4v6m8 4v6',
  plus: 'M12 4v16M4 12h16',
  file: 'M6 3h8l4 4v14H6z M14 3v5h4M9 12h6m-6 4h6',
  more: 'M4 12h1m6 0h1m6 0h1',
  flag: 'M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0',
}
type IconName = keyof typeof icons
function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function Brand({ onNavy = false }: { onNavy?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`flex min-h-10 w-44 min-w-0 max-w-full items-center ${onNavy ? 'rounded-lg bg-white px-2' : ''}`}>
    {failed ? <span className="font-display text-lg font-semibold text-brand-navy">CampusLink</span> : <img src={campusLinkLogo} alt="CampusLink" width={960} height={190} className="h-auto w-full" onError={() => setFailed(true)}/>}
  </div>
}

function Contours({ stamp = false, className = '' }: { stamp?: boolean; className?: string }) {
  const rings = Array.from({ length: 19 }, (_, n) => {
    const points = Array.from({ length: 109 }, (_, i) => {
      const a = i * Math.PI * 2 / 108
      const r = (22 + n * 11) * (1 + .14 * Math.sin(3 * a + n * .12) + .09 * Math.cos(5 * a - .4) + .04 * Math.sin(9 * a))
      return `${(268 + n * 2.1 + Math.cos(a) * r * 1.37).toFixed(1)},${(117 - n * 1.2 + Math.sin(a) * r).toFixed(1)}`
    })
    return <polyline key={n} points={points.join(' ')} />
  })
  return <svg aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 h-full w-full mask-[linear-gradient(to_right,transparent_16%,black_85%)] sm:w-[66%] sm:mask-[linear-gradient(to_right,transparent,black_60%)] ${className}`} viewBox="0 0 540 255" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="currentColor" strokeWidth="1" className="opacity-[.04] sm:opacity-[.08]">{rings}</g>
    {stamp && <g transform="translate(345 122)" fill="none" stroke="currentColor" strokeWidth="1.2" className="hidden opacity-45 md:block">
      <circle r="70" opacity=".62" fill="var(--color-blush)"/><circle r="61" strokeDasharray="2 4" opacity=".6"/>
      <path d="M-23-32h34l3 7 1 13 7 18-2 20-32 1 1 7-10 1-5-25z" strokeWidth="1.6"/>
      <path d="m-4 1 2-6 2 6 6 2-6 2-2 6-2-6-6-2z" fill="currentColor" stroke="none"/>
      <path d="M0-76v11M0 65v11m-76-76h11m130 0h11"/>
      <text x="0" y="50" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9" fontFamily="monospace" letterSpacing="2">ALABAMA</text>
    </g>}
  </svg>
}

const companies = [
  { id: 'red', name: 'Meta', mark: 'M', city: 'Montgomery', field: 'Technology', desc: 'Explore hands-on data center operations in this demo.', tint: 'bg-blush text-rust' },
  { id: 'rocket', name: 'Rocket Works', mark: 'RW', city: 'Huntsville', field: 'Aerospace', desc: 'Building the next generation of flight systems.', tint: 'bg-sage text-pine' },
  { id: 'magnolia', name: 'Nebius', mark: 'N', city: 'Birmingham', field: 'Cloud infrastructure', desc: 'Explore operations for AI cloud infrastructure in this demo.', tint: 'bg-oat text-ink' },
]
type Company = (typeof companies)[number]
type Job = { id: string; company: string; title: string; city: string; type: string; skills: string[]; desc: string; status: 'Active' | 'Paused' | 'Closed'; closes?: string }
const seedJobs: Job[] = [
  { id: 'data', company: 'red', title: 'Data Center Technician', city: 'Montgomery', type: 'Full-time', skills: ['Python', 'Linux', 'Server hardware', 'Networking', 'Structured cabling', 'Troubleshooting'], desc: 'In this sample role, you’ll install and maintain servers, diagnose hardware and network issues, and document repairs so the next shift can pick up where you left off.', status: 'Active' },
  { id: 'software', company: 'rocket', title: 'Software Engineering Intern', city: 'Huntsville', type: 'Internship', skills: ['Python', 'Git', 'SQL', 'REST APIs', 'Testing'], desc: 'Work alongside flight software engineers to build internal tools and automate checks on mission data.', status: 'Active' },
  { id: 'operations', company: 'magnolia', title: 'Operations Associate', city: 'Birmingham', type: 'Full-time', skills: ['Excel', 'SQL', 'Statistics', 'Process mapping', 'Communication'], desc: 'In this sample role, you’ll track operational metrics, document workflows, and help coordinate day-to-day cloud infrastructure operations.', status: 'Active' },
]
const schools = ['Alabama State University', 'Tuskegee University']
const visibility = ['Private', 'Followed companies', 'Approved employers', 'Paused']
const visibilityCopy = ['Only you can see your profile.', 'Only companies you follow can see a short version of your profile.', 'Approved Alabama employers can find you in demo search.', 'Hidden for now. Your profile stays in this session.']
const seedProfile = { name: 'Antoine Edwards', school: schools[0], major: 'Computer Science', grad: '2027', type: 'Student', headline: 'Curious about data and how it can serve my community.', skills: 'Python, SQL, Excel, Data visualization, Statistics, Git', proof: 'Built a Python dashboard to track neighborhood transit access.' }
const otherProfiles = [
  { ...seedProfile, name: 'Maya Brooks', school: schools[1], major: 'Computer Science', headline: 'Data storytelling and accessible software.', skills: 'Python, SQL, Tableau, Git', proof: 'Built a Tableau dashboard for campus food access.', grad: '2027' },
  { ...seedProfile, name: 'Jordan Ellis', major: 'Information Systems', headline: 'Interested in making everyday systems work better.', skills: 'Excel, SQL, Process mapping', proof: 'Mapped the student help desk workflow for a capstone project.', grad: '2028' },
  { ...seedProfile, name: 'Nia Williams', school: schools[1], major: 'Electrical Engineering', headline: 'Hands-on with embedded systems and testing.', skills: 'Python, Git, Testing', proof: 'Developed test scripts for a student robotics team.', grad: '2027' },
]
type Profile = typeof seedProfile & { experience?: string; certification?: string; graduationMonth?: string }
const resumeSections = [
  { title: 'Education', key: 'major', item: 'Computer Science' },
  { title: 'Skills', key: 'skills', item: 'Linux', evidence: 'Configured a Linux lab machine and documented the setup.' },
  { title: 'Experience', key: 'experience', item: 'Campus IT help desk volunteer' },
  { title: 'Projects', key: 'proof', item: 'Set up a Linux home lab and documented how to troubleshoot failed services.' },
  { title: 'Certifications', key: 'certification', item: 'CompTIA A+', uncertain: true },
] as const
type Thread = { candidate: string; text: string; status: string; messages: { from: string; text: string }[] }
const seedThread: Thread = { candidate: seedProfile.name, text: `Your Python project caught my eye. Could we talk about the ${seedJobs[0].title} role?`, status: 'Pending', messages: [] }
const stages = ['Saved', 'Contacted', 'Talking', 'Interview', 'Closed']
const skillList = (skills: string) => skills.split(',').map(s => s.trim()).filter(Boolean)
const initial = (value: string) => value.trim().split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase()).join('')
const norm = (s: string) => s.toLowerCase().trim()
const matching = (job: Job, profile: Profile) => job.skills.filter(s => skillList(profile.skills).some(p => norm(p) === norm(s)))
const label = 'font-mono text-xs tracking-[.15em] uppercase'
const input = 'min-h-11 w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink placeholder:text-stone'
const heading = 'font-display text-3xl leading-tight tracking-tight sm:text-4xl'
const card = 'rounded-student border border-line bg-card'
const tile = 'rounded-xl border border-line bg-white'
const sTabs: { text: string; icon: IconName }[] = [{ text: 'Today', icon: 'today' }, { text: 'Explore', icon: 'explore' }, { text: 'Path', icon: 'path' }, { text: 'Inbox', icon: 'inbox' }, { text: 'You', icon: 'you' }]
const eTabs: typeof sTabs = [{ text: 'Pulse', icon: 'today' }, { text: 'Talent', icon: 'search' }, { text: 'Roles', icon: 'case' }, { text: 'Inbox', icon: 'inbox' }, { text: 'Company', icon: 'you' }]

function Button({ children, onClick, variant = 'primary', type = 'button', disabled = false, className = '' }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'outline' | 'text'; type?: 'button' | 'submit'; disabled?: boolean; className?: string }) {
  const style = variant === 'primary' ? 'bg-[var(--button-fill)] text-[color:var(--button-text)] hover:brightness-105' : variant === 'outline' ? 'border border-line bg-card text-ink hover:bg-mist' : 'text-[var(--action)] hover:underline'
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-brand-navy disabled:opacity-50 ${style} ${className}`}>{children}</button>
}
function IconButton({ icon, text, onClick, active }: { icon: IconName; text: string; onClick: () => void; active?: boolean }) {
  return <button type="button" aria-label={text} aria-pressed={active} onClick={onClick} className="grid size-11 shrink-0 place-items-center rounded-xl text-stone hover:bg-paper hover:text-rust aria-pressed:text-rust"><Icon name={icon} size={19} filled={active}/></button>
}
function Monogram({ mark, tint = 'bg-sage text-pine', person = false, large = false }: { mark: string; tint?: string; person?: boolean; large?: boolean }) {
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center font-display font-semibold ${large ? 'size-16 text-2xl' : 'size-11 text-base'} ${person ? 'rounded-full' : 'rounded-xl'} ${tint}`}>{mark}</span>
}
function Fit({ have, total }: { have: number; total: number }) {
  return <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-pine"><span className="flex gap-1" aria-hidden="true">{Array.from({ length: total }, (_, i) => <span key={i} className={`size-1.5 rounded-full ${i < have ? 'bg-pine' : 'bg-line'}`}/>)}</span><span className="font-mono text-xs">{have} of {total} skills</span></div>
}
function Empty({ children }: { children: ReactNode }) {
  return <div className={`${card} relative isolate overflow-hidden p-7 text-stone`}><Contours/><div className="relative text-sm">{children}</div></div>
}
function Field({ name, children }: { name: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-1.5 text-sm font-semibold">{name}{children}</label>
}
function DemoCode({ onVerified }: { onVerified: () => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  return <form className="grid gap-4" onSubmit={e => { e.preventDefault(); if (code === '123456') onVerified(); else setError(true) }}>
    <p className="text-sm text-stone">No email was sent. Enter <strong>123456</strong> to simulate verification.</p>
    <label className="relative block w-fit max-w-full">
      <span className="sr-only">Six-digit demo verification code</span>
      <input className="peer absolute inset-0 h-full w-full opacity-0" inputMode="numeric" maxLength={6} value={code} aria-invalid={error} aria-describedby={error ? 'code-error' : undefined} onChange={e => {setCode(e.target.value.replace(/\D/g, '')); setError(false)}}/>
      <span aria-hidden="true" className="grid grid-cols-6 gap-1 rounded-lg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:gap-2">
        {Array.from({ length: 6 }, (_, i) => <span key={i} className={`grid h-12 w-10 place-items-center rounded-lg border border-line font-mono text-lg sm:w-12 ${code[i] ? 'bg-sage text-pine' : 'bg-card'}`}>{code[i] ?? '–'}</span>)}
      </span>
    </label>
    {error && <p id="code-error" role="alert" className="text-sm text-danger">That code doesn’t match. Try 123456.</p>}
    <Button type="submit" disabled={code.length !== 6}>Verify demo email</Button>
  </form>
}
function Sheet({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close() }, [])
  return <dialog ref={ref} aria-labelledby="sheet-title" onCancel={e => {e.preventDefault(); close()}} onClick={e => {if (e.target === e.currentTarget) close()}} className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-[24px] border border-line bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-ink shadow-xl backdrop:bg-ink/45 sm:inset-0 sm:m-auto sm:max-w-lg sm:rounded-[24px] sm:p-7">
    <div onClick={e => e.stopPropagation()}><div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden"/><div className="mb-4 flex items-start justify-between gap-2"><h2 id="sheet-title" className="pt-1 font-display text-2xl">{title}</h2><IconButton icon="close" text="Close dialog" onClick={close}/></div>{children}</div>
  </dialog>
}

export default function App() {
  const [role, setRole] = useState<'student' | 'employer'>('student')
  const employer = role === 'employer'
  const [tab, setTab] = useState('Today')
  const [detail, setDetail] = useState('')
  const [trail, setTrail] = useState<{ detail: string; id: string; roleView: string }[]>([])
  const [modal, setModal] = useState('')
  const [notice, setNotice] = useState('')
  const [profile, setProfile] = useState<Profile>(seedProfile)
  const [company, setCompany] = useState<Company>(companies[0])
  const [vis, setVis] = useState(0)
  const [contact, setContact] = useState('Companies I allow')
  const [jobs, setJobs] = useState(seedJobs)
  const [saved, setSaved] = useState<string[]>([])
  const [applied, setApplied] = useState<Record<string, { date: string; note: string; profile: Profile }>>({})
  const [follows, setFollows] = useState<Record<string, 'quiet' | 'signal'>>({ rocket: 'signal' })
  const [pipeline, setPipeline] = useState<Record<string, { stage: string; note: string }>>({})
  const [stage, setStage] = useState('Saved')
  const [threads, setThreads] = useState<Thread[]>([seedThread])
  const [explore, setExplore] = useState('Companies')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState({ city: '', school: '', type: '', skill: '', field: '', interested: false })
  const [target, setTarget] = useState('data')
  const [node, setNode] = useState(() => seedJobs[0].skills.find(skill => !matching(seedJobs[0], seedProfile).includes(skill)) ?? '')
  const [resources, setResources] = useState<Record<string, number>>({})
  const [onboard, setOnboard] = useState(0)
  const [interests, setInterests] = useState<string[]>([])
  const [suggestion, setSuggestion] = useState('Tableau')
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')
  const [resumeConsent, setResumeConsent] = useState(false)
  const [parseStep, setParseStep] = useState(0)
  const [reviewStep, setReviewStep] = useState(0)
  const [reviewValues, setReviewValues] = useState<string[]>([])
  const [reviewChoices, setReviewChoices] = useState<Record<number, 'keep' | 'skip'>>({})
  const [editingResume, setEditingResume] = useState(false)
  const [pickerQuery, setPickerQuery] = useState('')
  const [roleDraft, setRoleDraft] = useState<Job | null>(null)
  const [roleStep, setRoleStep] = useState(0)
  const [roleView, setRoleView] = useState('Applicants')
  const [activeId, setActiveId] = useState('')
  const activeJob = jobs.find(j => j.id === activeId)
  const activeCompany = [company, ...companies].find(c => c.id === activeId)
  const ownJobs = jobs.filter(j => j.company === company.id)
  const publicJobs = jobs.filter(j => j.status === 'Active' && (!j.closes || j.closes >= new Date().toLocaleDateString('en-CA')))
  const targetJob = jobs.find(j => j.id === target) ?? seedJobs[0]
  const topJobs = [...publicJobs].sort((a, b) => matching(b, profile).length - matching(a, profile).length)
  const have = matching(targetJob, profile)
  const gap = targetJob.skills.find(s => !have.includes(s))
  const pending = threads.filter(t => t.status === 'Pending' && t.candidate === profile.name)
  const canSee = vis === 2 || (vis === 1 && follows[company.id] !== undefined)
  const candidates = [...otherProfiles, ...(canSee ? [profile] : [])]
  const interested = (p: Profile) => p.name === profile.name ? follows[company.id] === 'signal' : p.name === 'Maya Brooks' && company.id === 'red'
  const candidate = candidates.find(p => p.name === activeId)
  const thread = threads.find(t => t.candidate === activeId)
  const [applicantCount, openCount, followCount] = [ownJobs.filter(j => applied[j.id]).length, ownJobs.filter(j => publicJobs.includes(j)).length, candidates.filter(interested).length]
  const navigation = employer ? eTabs : sTabs

  const homeHeading = useRef<HTMLElement>(null)
  const navigated = useRef(false)
  useEffect(() => {
    if (navigated.current) { window.scrollTo(0, 0); homeHeading.current?.focus({ preventScroll: true }) }
    navigated.current = true
  }, [tab, detail, role, onboard, reviewStep])
  useEffect(() => {
    if (onboard !== 8) return
    const timers = [window.setTimeout(() => setParseStep(1), 450), window.setTimeout(() => setParseStep(2), 900), window.setTimeout(() => setOnboard(9), 1450)]
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [onboard])
  useEffect(() => { if (notice) { const timer = window.setTimeout(() => setNotice(''), 3500); return () => window.clearTimeout(timer) } }, [notice])
  const go = (next: string) => { setTab(next); setDetail(''); setTrail([]); setQuery('') }
  const open = (next: string, id = '') => {
    setTrail(prev => detail ? [...prev, { detail, id: activeId, roleView }] : [])
    setDetail(next); setActiveId(id); setRoleView('Applicants')
  }
  const backToParent = () => {
    const parent = trail[trail.length - 1]
    setDetail(parent?.detail ?? '')
    setActiveId(parent?.id ?? '')
    setRoleView(parent?.roleView ?? 'Applicants')
    setTrail(prev => prev.slice(0, -1))
  }
  const enterDemo = (next: 'student' | 'employer') => { setRole(next); go(next === 'student' ? 'Today' : 'Pulse'); setOnboard(-1); setModal('') }
  const changeRole = () => { setRole(employer ? 'student' : 'employer'); go(employer ? 'Today' : 'Pulse'); setOnboard(-1); setModal(''); setFilter({ city: '', school: '', type: '', skill: '', field: '', interested: false }) }
  const toggleSave = (id: string) => setSaved(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id])
  const companyFor = (id: string) => [company, ...companies].find(c => c.id === id) ?? companies[0]
  const updateThread = (name: string, status: string) => setThreads(prev => prev.map(t => t.candidate === name ? { ...t, status } : t))
  const begin = (next: 'student' | 'employer') => { setRole(next); go(next === 'student' ? 'Today' : 'Pulse'); setOnboard(1); setModal(''); if (next === 'student') { setVis(0); setContact('No one right now'); setFileName(''); setFileError(''); setResumeConsent(false) } }
  const aimFor = (job: Job) => { setTarget(job.id); setNode(job.skills.find(skill => !matching(job, profile).includes(skill)) ?? '') }
  const startRole = (job?: Job) => {
    setRoleDraft(job ?? { id: `job-${Date.now()}`, title: '', city: company.city, type: 'Full-time', company: company.id, skills: [], desc: '', status: 'Active' })
    setRoleStep(0); open('New role')
  }
  const headline = (eyebrow: string, title: string, desc?: string) => <header className="mb-6"><p className={`${label} mb-2 text-[var(--action)]`}>{eyebrow}</p><h1 className={heading}>{title}</h1>{desc && <p className="mt-2 text-stone">{desc}</p>}</header>
  const row = (text: string, action: () => void, meta?: string) => <button key={text} onClick={action} className="flex min-h-12 w-full items-center justify-between gap-3 border-b border-line px-1 py-2 text-left text-sm font-semibold last:border-b-0 hover:text-[var(--action)]"><span>{text}{meta && <span className="ml-2 font-normal text-stone">{meta}</span>}</span><Icon name="chevron" size={16}/></button>
  const segmented = (values: string[], value: string, set: (s: string) => void) => <div className="flex flex-wrap gap-1 rounded-xl border border-line bg-card p-1">{values.map(v => <button key={v} aria-pressed={v === value} onClick={() => set(v)} className={`min-h-11 rounded-lg px-3 text-sm font-semibold ${v === value ? 'bg-[var(--action)] text-white' : 'text-stone hover:bg-paper'}`}>{v}</button>)}</div>
  const chips = (values: string[], filled: string[] = [], proof?: string) => <div className="flex flex-wrap gap-2">{values.map(s => filled.includes(s) && proof ? <button key={s} onClick={() => {setSuggestion(proof); setModal('Skill evidence')}} className="min-h-11 rounded-full bg-sage px-3 text-sm font-semibold text-pine underline underline-offset-4">{s}</button> : <span key={s} className={`rounded-full border border-line px-3 py-2 text-sm ${filled.includes(s) ? 'bg-sage text-pine' : 'text-stone'}`}>{s}</span>)}</div>
  const dial = <div className={`${card} p-5 sm:p-6`}><Field name="Profile visibility"><input className="h-11 w-full accent-rust" type="range" min="0" max="3" step="1" value={vis} aria-valuetext={visibility[vis]} onChange={e => setVis(+e.target.value)}/></Field><div className="grid grid-cols-4 gap-1">{visibility.map((v, i) => <button key={v} aria-pressed={vis === i} onClick={() => setVis(i)} className={`min-h-11 rounded-lg px-1 text-sm leading-tight ${vis === i ? 'bg-blush font-bold text-rust' : 'text-stone'}`}>{v}</button>)}</div><p className="mt-5 font-display text-xl">{visibilityCopy[vis]}</p><Button variant="text" className="mt-2 !px-0" onClick={() => setModal('Employer preview')}>What employers would see <Icon name="arrow" size={16}/></Button></div>

  function jobCard(job: Job) {
    const co = companyFor(job.company)
    return <article key={job.id} className={`${card} flex min-w-0 flex-col px-4 py-3.5 sm:px-5`}>
      <div className="flex items-start justify-between"><Monogram mark={co.mark} tint={co.tint}/><IconButton icon="bookmark" text={saved.includes(job.id) ? `Unsave ${job.title}` : `Save ${job.title}`} active={saved.includes(job.id)} onClick={() => toggleSave(job.id)}/></div>
      <button onClick={() => open('Job', job.id)} className="mt-2 flex min-h-11 flex-col items-start justify-center text-left hover:text-rust"><span className="font-display text-[19px] leading-tight font-medium">{job.title}</span><span className="mt-1 text-sm text-stone">{co.name}</span></button>
      <div className="mt-3 flex items-center gap-1.5 text-sm text-stone"><Icon name="pin" size={15}/>{job.city}<span aria-hidden="true">·</span>{job.type}</div>
      <div className="mt-3 border-t border-line pt-3"><Fit have={matching(job, profile).length} total={job.skills.length}/></div>
    </article>
  }

  function candidateCard(p: Profile) {
    return <article key={p.name} className={`${tile} p-4`}><div className="flex items-start gap-3"><Monogram mark={initial(p.name)} person/><button className="min-h-11 flex-1 text-left hover:text-pine" onClick={() => open('Candidate', p.name)}><span className="flex items-center gap-2 font-display text-xl">{p.name}{interested(p) && <span aria-label="Follows your company" className="size-2 rounded-full bg-signal"/>}</span><span className="text-sm text-stone">{p.school} · {p.major} · {p.grad}</span></button><IconButton icon="bookmark" text={pipeline[p.name] ? `Edit saved candidate ${p.name}` : `Save ${p.name}`} active={!!pipeline[p.name]} onClick={() => {setActiveId(p.name); setModal('Save candidate')}}/></div><p className="my-3 text-sm">{p.headline}</p>{chips(skillList(p.skills).slice(0, 3), skillList(p.skills), p.proof)}<p className="mt-3 text-sm text-pine"><strong>Why:</strong> {p.proof}</p></article>
  }

  const search = (placeholder: string) => <div className="mb-4 flex gap-2"><label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-card px-3"><Icon name="search" size={18}/><input aria-label="Search" className="min-h-11 w-full min-w-0 text-sm outline-offset-0 placeholder:text-stone" placeholder={placeholder} value={query} onChange={e => setQuery(e.target.value)}/></label><Button variant="outline" onClick={() => setModal('Filters')}><Icon name="filters" size={17}/> Filters{Object.values(filter).filter(Boolean).length > 0 && ` (${Object.values(filter).filter(Boolean).length})`}</Button></div>

  const today = <div className="space-y-6 sm:space-y-7">
    <header><p className={`${label} mb-2 text-rust`}><span className="mr-2 inline-block h-px w-5 align-middle bg-clay"/>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p><h1 className="font-display text-[clamp(2.25rem,4.5vw,3.55rem)] leading-[1.08] tracking-[-.045em]">Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, <em className="font-medium text-rust">{profile.name.split(' ')[0]}.</em></h1><p className="mt-2 text-stone">Good things grow one step at a time.</p></header>
    <section aria-labelledby="next-move" className="relative isolate overflow-hidden rounded-student border border-line bg-blush px-5 py-6 text-rust sm:px-8 sm:py-7"><Contours stamp className="opacity-27 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] [--figma-make-local-effect-type:DROP_SHADOW]"/><div className="relative z-10 max-w-lg"><p className={`${label} mb-2 flex items-center gap-2`}><Icon name="explore" size={16}/> Your next move</p><h2 id="next-move" className="font-next-move text-[clamp(1.65rem,3vw,2.35rem)] leading-tight tracking-tight text-ink">{pending.length ? `Review ${pending.length} intro request${pending.length === 1 ? '' : 's'}.` : 'Give your skills some proof.'}</h2><p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">{pending.length ? 'A local employer noticed your work. Take a look and decide if you’d like to connect.' : 'A project or experience helps employers see what you can do.'}</p><Button className="mt-4" onClick={() => pending.length ? go('Inbox') : open('Edit profile')}>{pending.length ? 'Review request' : 'Add evidence'} <Icon name="arrow" size={17}/></Button></div></section>
    <section aria-labelledby="roles-title"><div className="mb-3 flex flex-wrap items-end justify-between gap-x-3"><div><p className={`${label} mb-1 text-stone`}>Find your fit</p><h2 id="roles-title" className="font-display text-[28px] leading-tight tracking-tight">Roles for you</h2></div><Button variant="text" className="!px-1" onClick={() => {setExplore('Roles'); go('Explore')}}>Explore all <Icon name="arrow" size={17}/></Button></div>{topJobs.length ? <div className="grid auto-cols-[minmax(78%,1fr)] grid-flow-col gap-3 overflow-x-auto pb-1 snap-x [&>article]:snap-start md:grid-flow-row md:grid-cols-3">{topJobs.slice(0, 3).map(jobCard)}</div> : <Empty>Follow a few companies to see roles picked for you.</Empty>}</section>
    <section aria-labelledby="path-title"><div className="mb-3"><p className={`${label} mb-1 text-stone`}>Build what’s next</p><h2 id="path-title" className="font-display text-[28px] leading-tight tracking-tight">Your path</h2></div><button onClick={() => go('Path')} className={`${card} flex min-h-20 w-full items-center gap-3 p-4 text-left hover:border-pine sm:gap-4 sm:px-5`}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage text-pine"><Icon name="path" size={22}/></span><span className="min-w-0 flex-1"><span className="block font-display text-lg">{targetJob.title}</span><span className="block text-sm text-stone">{gap ? `Next milestone: Build ${gap} evidence` : 'All listed skills are on your profile'}</span></span><span className="hidden sm:block"><Fit have={have.length} total={targetJob.skills.length}/></span><Icon name="chevron" size={18}/></button></section>
  </div>

  function studentView() {
    if (tab === 'Today') return today
    if (tab === 'Explore') {
      const included = (s: string) => norm(s).includes(norm(query))
      const showCompanies = companies.filter(c => included(`${c.name} ${c.city} ${c.field}`) && (!filter.city || c.city === filter.city) && (!filter.field || c.field === filter.field))
      const showJobs = publicJobs.filter(j => included(`${j.title} ${j.city} ${companyFor(j.company).name} ${j.skills.join(' ')}`) && (!filter.city || j.city === filter.city) && (!filter.type || j.type === filter.type) && (!filter.skill || j.skills.some(s => norm(s).includes(norm(filter.skill)))) && (!filter.interested || matching(j, profile).length > 0))
      return <>{headline('Discover locally', 'Explore', 'Find Alabama companies and roles that fit what you want to do.')}<div className="mb-4 inline-block">{segmented(['Companies', 'Roles'], explore, setExplore)}</div>{search(explore === 'Companies' ? 'Search companies' : 'Search roles or skills')}{explore === 'Roles' ? (showJobs.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{showJobs.map(jobCard)}</div> : <Empty>No roles match your search.</Empty>) : (showCompanies.length ? <div className="grid gap-3">{showCompanies.map(c => <div key={c.id} className={`${card} flex flex-wrap items-center gap-3 p-4`}><Monogram mark={c.mark} tint={c.tint}/><button className="min-h-11 min-w-32 flex-1 text-left hover:text-rust" onClick={() => open('Company detail', c.id)}><span className="block font-display text-xl">{c.name}</span><span className="block text-sm text-stone">{c.desc}</span><span className="block text-sm text-stone">{c.field} · {c.city}</span></button><Button variant="outline" onClick={() => {setActiveId(c.id); setModal(follows[c.id] ? 'Manage follow' : 'Let them know?')}}>{follows[c.id] && <span className="size-2 rounded-full bg-signal"/>}{follows[c.id] ? 'Following' : 'Follow'}</Button></div>)}</div> : <Empty>No companies match your search.</Empty>)}</>
    }
    if (tab === 'Path') return <>{headline('The trail', 'Your career path', 'A guide to building toward a role, not a promise of a job.')}
      <div className={`${card} mb-5 p-4`}><button className="flex min-h-11 w-full items-center justify-between gap-3 text-left" aria-haspopup="dialog" onClick={() => {setPickerQuery(''); setModal('Choose a target role')}}><span><span className="block text-sm text-stone">Aiming for</span><span className="block font-display text-xl">{targetJob.title}</span></span><Icon name="down" size={18}/></button><div className="mt-3"><Fit have={have.length} total={targetJob.skills.length}/></div></div>
      <div className="ml-3 border-l border-pine/40 pl-6"><p className="relative mb-3 font-semibold before:absolute before:top-2 before:-left-[30px] before:size-3 before:rounded-full before:bg-pine">You today</p>{targetJob.skills.map(s => <div key={s} className="relative mb-3"><span className={`absolute top-4 -left-[30px] size-3 rounded-full border border-pine ${have.includes(s) ? 'bg-pine' : resources[s] ? 'bg-pine/40' : 'bg-paper'}`}/><div className={`${card} px-4`}><button aria-expanded={node === s} className="flex min-h-11 w-full items-center justify-between gap-2 text-left font-semibold" onClick={() => setNode(node === s ? '' : s)}>{s}<Icon name={node === s ? 'down' : 'chevron'} size={16}/></button>{node === s && <div className="pb-4 text-sm text-stone">{have.includes(s) ? <>On your profile.{s === 'Python' && ` ${profile.proof}`}</> : <><p>Build toward {s} with a small portfolio project: create a work sample, then write a short note explaining your approach.</p><Button className="mt-2" variant="outline" onClick={() => {setSuggestion(s); setModal('Training resource')}}>{['View project', 'Saved', 'In progress', 'Done'][resources[s] ?? 0]}</Button></>}</div>}</div></div>)}<p className="mt-4 pb-1 font-display text-xl">{targetJob.title}</p></div></>
    if (tab === 'Inbox') return inbox()
    return <>{headline('Your space', 'You')}<div className={`${card} p-5`}><div className="flex items-start gap-3"><Monogram mark={initial(profile.name)} person large/><div><h2 className="font-display text-2xl">{profile.name}</h2><p className="mt-1 text-sm text-stone">{profile.headline}</p><p className="mt-1 text-sm text-stone">{profile.school} · {profile.major} · {profile.grad}</p></div></div><div className="mt-4 flex max-w-44 gap-1" aria-label="Profile sections completed">{[profile.name, profile.headline, profile.school, profile.skills, profile.proof].map((v, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${v ? 'bg-pine' : 'bg-line'}`}/>)}</div><div className="mt-4 flex flex-wrap gap-2"><Button onClick={() => open('Edit profile')}>Edit profile</Button><Button variant="outline" onClick={() => setModal('Employer preview')}>Preview as employer</Button></div></div><div className={`${card} mt-4 px-4`}>{['Skills & evidence', 'Projects', 'Experience', 'Education', 'Applications', 'Saved roles', 'Privacy', 'Account'].map(s => row(s, () => open(s), s === 'Applications' ? String(Object.keys(applied).length) : s === 'Saved roles' ? String(saved.length) : undefined))}</div></>
  }

  function inbox() {
    const visibleThreads = threads.filter(t => employer || t.candidate === profile.name)
    return <>{headline(employer ? 'Recruiting desk' : 'Make a connection', 'Inbox', 'Introductions and text-only conversations.')}<div className="space-y-5">{!employer && <section><h2 className="mb-3 font-display text-2xl">Intro requests <span className="font-mono text-sm text-stone">{pending.length}</span></h2>{pending.length ? pending.map(t => <div key={t.candidate} className={`${card} p-4`}><div className="flex items-center gap-3"><Monogram mark={company.mark} tint={company.tint}/><div><strong>Avery Reed</strong><p className="text-sm text-stone">Recruiter · {company.name}</p></div></div><p className="mt-3 text-sm">{t.text}</p><p className="mt-2 text-sm text-pine"><strong>Why they reached out:</strong> {profile.proof || 'Your profile skills'}</p><div className="mt-3 flex flex-wrap gap-2"><Button onClick={() => {updateThread(t.candidate, 'Accepted'); open('Conversation', t.candidate)}}>Accept</Button><Button variant="outline" onClick={() => updateThread(t.candidate, 'Declined')}>Decline</Button><IconButton icon="more" text="Request options" onClick={() => {setActiveId(t.candidate); setModal('Conversation options')}}/></div></div>) : <Empty>No new intro requests.</Empty>}</section>}<section><h2 className="mb-3 font-display text-2xl">Conversations</h2>{visibleThreads.filter(t => employer || t.status !== 'Pending').length ? <div className={`${employer ? tile : card} px-4`}>{visibleThreads.filter(t => employer || t.status !== 'Pending').map(t => row(employer ? t.candidate : 'Avery Reed', () => open('Conversation', t.candidate), t.status === 'Pending' ? 'Waiting on student' : t.status))}</div> : <Empty>No messages yet. Accepted intros show up here.</Empty>}</section></div></>
  }

  function employerView() {
    if (tab === 'Inbox') return inbox()
    if (tab === 'Pulse') return <>{headline('Recruiting desk', 'Pulse', 'A quick look at what’s moving today.')}<div className="grid grid-cols-3 gap-2 sm:gap-3">{[['Open roles', openCount, 'Roles'], ['New applicants', applicantCount, 'Roles'], ['Following you', followCount, 'Talent']].map(([text, count, next]) => <button key={text} onClick={() => go(String(next))} className={`${tile} min-w-0 p-3 text-left hover:border-pine sm:p-5`}><span className="block font-mono text-2xl text-pine">{count}</span><span className="text-sm text-stone">{text}{text === 'Following you' && <span className="ml-1.5 inline-block size-2 rounded-full bg-signal"/>}</span></button>)}</div><div className="mt-6"><h2 className="mb-3 font-display text-2xl">Today’s picks</h2>{openCount ? <div className="grid gap-3 xl:grid-cols-3">{[...candidates].sort((a, b) => matching(ownJobs[0], b).length - matching(ownJobs[0], a).length).slice(0, 3).map(candidateCard)}</div> : <Empty>Post your first role to see suggested candidates.<Button className="ml-2" onClick={() => startRole()}>New role</Button></Empty>}</div><div className="mt-6"><h2 className="mb-3 font-display text-2xl">Waiting on you</h2><div className={`${tile} px-4`}>{row('Applicants to review', () => go('Roles'), String(applicantCount))}{row('Conversations', () => go('Inbox'), String(threads.length))}</div></div></>
    if (tab === 'Talent') {
      const results = candidates.filter(p => norm(query).split(/[\s,]+/).filter(Boolean).every(q => norm(`${p.name} ${p.school} ${p.major} ${p.grad} ${p.headline} ${p.skills} ${p.proof} Alabama`).includes(q)) && (!filter.school || p.school === filter.school) && (!filter.skill || norm(p.skills).includes(norm(filter.skill))) && (!filter.interested || interested(p)))
      return <>{headline('Discovery', 'Talent', 'Find discoverable students by skills, school, and evidence.')}{search('Try Python, Tuskegee, or 2027')}{query && <div className="mb-4 text-sm text-stone">How we read your search: <strong className="text-pine">{query}</strong> · keyword match <Button variant="text" onClick={() => setQuery('')}>Clear</Button></div>}<p className={`${label} mb-3 text-stone`}>{results.length} candidates · all discoverable</p><div className="grid gap-3 lg:grid-cols-2">{results.map(candidateCard)}</div>{!results.length && <Empty>No candidates match. Try removing a filter.</Empty>}</>
    }
    if (tab === 'Roles') return <><div className="flex flex-wrap items-start justify-between gap-2">{headline('Hiring', 'Roles', 'Manage your listings and review applications.')}<Button onClick={() => startRole()}><Icon name="plus" size={17}/> New role</Button></div>{ownJobs.length ? <div className={`${tile} px-4`}>{ownJobs.map(j => row(j.title, () => open('Manage role', j.id), `${j.status} · ${applied[j.id] ? 1 : 0} applicants`))}</div> : <Empty>No roles yet. Post your first role to get started.</Empty>}</>
    return <>{headline('Recruiter workspace', 'Company')}<div className={`${tile} flex items-center gap-4 p-4`}><Monogram mark={company.mark} tint={company.tint} large/><div><h2 className="font-display text-2xl">{company.name}</h2><p className="text-sm text-pine">Verified for demo · {company.city}</p></div></div><div className={`${tile} mt-4 px-4`}>{['Company profile', 'Team', 'Saved talent', 'Company settings', 'Help', 'Sign out'].map(s => row(s, () => s === 'Sign out' ? setOnboard(0) : open(s)))}</div></>
  }

  function profileProjection(p: Profile) {
    return <div className="space-y-4"><div className="flex items-center gap-3"><Monogram person large mark={initial(p.name)}/><div><h2 className="font-display text-2xl">{p.name}</h2><p className="text-sm text-stone">{p.school} · {p.major} · {p.grad}</p></div></div><p>{p.headline}</p>{chips(skillList(p.skills), p.proof ? ['Python'] : [])}{p.proof && <p className="border-l-2 border-pine pl-3 text-sm text-pine">{p.proof}</p>}</div>
  }

  function details() {
    if (detail === 'Privacy') return <>{headline('You decide', 'Privacy', 'You can change these settings at any time.')}{dial}<fieldset className={`${card} mt-4 space-y-1 p-5`}><legend className="px-2 font-display text-xl">Who can message me?</legend>{['Companies I allow', 'Only companies I follow', 'No one right now'].map(c => <label key={c} className="flex min-h-11 items-center gap-3 text-sm"><input type="radio" name="contact" checked={c === contact} onChange={() => setContact(c)} className="accent-rust"/>{c}</label>)}</fieldset><div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" onClick={() => {setVis(3); setNotice('Your profile is paused.')}}>Pause my profile</Button><Button variant="text" onClick={() => setModal('Reset demo profile?')}>Reset my demo profile</Button></div></>
    if (detail === 'Edit profile') return <>{headline('Your space', 'Edit profile')}<form className={`${card} grid gap-4 p-5 sm:grid-cols-2`} onSubmit={e => {e.preventDefault(); const form = new FormData(e.currentTarget); const next = Object.fromEntries(form) as unknown as Partial<Profile>; setThreads(prev => prev.map(t => t.candidate === profile.name ? {...t, candidate: next.name ?? profile.name} : t)); setProfile({...profile, ...next}); setNotice('Profile saved.'); setDetail('')}}>{(['name', 'school', 'major', 'grad', 'headline', 'skills', 'proof'] as const).map(k => <Field key={k} name={{ name: 'Name', school: 'School', major: 'Major', grad: 'Graduation year', headline: 'Headline', skills: 'Skills (comma separated)', proof: 'Project or experience evidence' }[k]}><input className={input} name={k} defaultValue={profile[k]} required={['name', 'school', 'major', 'grad'].includes(k)}/></Field>)}<div className="sm:col-span-2"><Button type="submit">Save profile</Button></div></form></>
    if (detail === 'Saved roles' || detail === 'Applications') {
      const list = jobs.filter(j => detail === 'Saved roles' ? saved.includes(j.id) : applied[j.id])
      return <>{headline('Your space', detail)}{list.length ? <div className="grid gap-3 sm:grid-cols-2">{list.map(j => <div key={j.id}>{jobCard(j)}{detail === 'Applications' && <p className="mt-2 text-sm text-pine">Submitted · {applied[j.id].date}</p>}</div>)}</div> : <Empty>{detail === 'Saved roles' ? 'Roles you bookmark will show up here.' : 'Roles you apply to will show up here.'}</Empty>}</>
    }
    if (detail === 'Job' && activeJob) {
      const co = companyFor(activeJob.company)
      return <>{headline(activeJob.type, activeJob.title)}<button className="mb-4 flex min-h-11 items-center gap-3 text-left font-semibold hover:text-rust" onClick={() => open('Company detail', co.id)}><Monogram mark={co.mark} tint={co.tint}/><span>{co.name}<span className="block text-sm font-normal text-stone">{activeJob.city}{activeJob.closes && ` · Closes ${activeJob.closes}`}</span></span><Icon name="chevron" size={16}/></button><div className={`${card} space-y-4 p-5`}><Fit have={matching(activeJob, profile).length} total={activeJob.skills.length}/><h2 className="font-display text-2xl">What they’re looking for</h2>{chips(activeJob.skills, matching(activeJob, profile), profile.proof)}<p className="text-stone">{activeJob.desc}</p><Button variant="text" className="!px-0" onClick={() => {setTarget(activeJob.id); setNode(activeJob.skills.find(s => !matching(activeJob, profile).includes(s)) ?? ''); go('Path')}}>See your path to this role <Icon name="arrow" size={16}/></Button></div><div className="sticky bottom-20 mt-4 flex flex-wrap gap-2 rounded-xl border border-line bg-card p-3 shadow-sm md:bottom-4"><Button disabled={!!applied[activeJob.id] || !publicJobs.includes(activeJob)} onClick={() => setModal('Apply')}>{applied[activeJob.id] ? 'Application submitted' : !publicJobs.includes(activeJob) ? 'Not accepting applications' : 'Apply'}</Button><Button variant="outline" onClick={() => toggleSave(activeJob.id)}>{saved.includes(activeJob.id) ? 'Unsave' : 'Save'}</Button></div></>
    }
    if (detail === 'Company detail' && activeCompany) return <><div className={`${card} relative isolate overflow-hidden p-5 text-pine`}><Contours/><div className="relative"><Monogram mark={activeCompany.mark} tint={activeCompany.tint} large/><h1 className={`${heading} mt-3 text-ink`}>{activeCompany.name}</h1><p className="mt-2 text-stone">{activeCompany.desc} · {activeCompany.city}</p><Button className="mt-3" onClick={() => setModal(follows[activeCompany.id] ? 'Manage follow' : 'Let them know?')}>{follows[activeCompany.id] ? 'Following' : 'Follow'}</Button></div></div><h2 className="my-4 font-display text-2xl">Open roles</h2><div className="grid gap-3 sm:grid-cols-2">{publicJobs.filter(j => j.company === activeCompany.id).map(jobCard)}</div>{!publicJobs.some(j => j.company === activeCompany.id) && <Empty>No open roles right now.</Empty>}</>
    if (detail === 'Candidate' && candidate) {
      const allowed = candidate.name !== profile.name || contact === 'Companies I allow' || (contact === 'Only companies I follow' && !!follows[company.id])
      const existing = threads.find(t => t.candidate === candidate.name)
      return <><p className="mb-3 rounded-xl bg-sage p-3 text-sm text-pine">{candidate.name === profile.name && vis === 1 ? 'Visible to you because they follow your company.' : 'Visible to approved employers.'}</p><div className={`${tile} p-5`}>{profileProjection(candidate)}<h3 className="mt-5 font-display text-xl">Why this match</h3><p className="mt-1 text-sm text-stone">Based on the candidate’s own profile evidence.</p><p className="mt-2 text-sm">{candidate.proof || 'No project evidence added yet.'}</p></div><div className="sticky bottom-20 mt-4 rounded-xl border border-line bg-white p-3 md:bottom-4"><div className="flex flex-wrap gap-2"><Button disabled={!allowed || !!existing} onClick={() => setModal('Request intro')}>{existing ? 'Intro already sent' : 'Request intro'}</Button><Button variant="outline" onClick={() => setModal('Save candidate')}>Save</Button></div>{!allowed && <p className="mt-2 text-sm text-stone">This student isn’t accepting new messages.</p>}</div></>
    }
    if (detail === 'Conversation' && thread) return <>{headline('Conversation', employer ? thread.candidate : 'Avery Reed', employer ? 'Student introduction' : `Recruiter · ${company.name}`)}<div className={`${employer ? tile : card} space-y-3 p-4`}><p className="text-sm text-stone">{thread.text}</p>{thread.messages.map((m, i) => <p key={i} className={`w-fit max-w-[90%] rounded-xl px-3 py-2 text-sm break-words ${m.from === role ? 'ml-auto bg-blush' : 'bg-sage'}`}>{m.text}</p>)}{thread.status === 'Accepted' ? <form className="flex gap-2" onSubmit={e => {e.preventDefault(); const form = e.currentTarget; const text = String(new FormData(form).get('message') ?? '').trim(); if (!text) return; setThreads(prev => prev.map(t => t.candidate === activeId ? {...t, messages: [...t.messages, {from: role, text}]} : t)); form.reset()}}><input className={input} name="message" aria-label="Message" placeholder="Write a message" required maxLength={1000}/><Button type="submit">Send</Button></form> : <p className="text-sm font-semibold text-stone">{thread.status === 'Pending' ? 'Messaging opens when the student accepts.' : `Messaging is unavailable. Status: ${thread.status.toLowerCase()}.`}</p>}<Button variant="text" onClick={() => setModal('Conversation options')}>Conversation options</Button></div></>
    if (detail === 'New role' && roleDraft) return <>{headline(`Step ${roleStep + 1} of 4`, ['Role basics', 'Required skills', 'Role description', 'Review role'][roleStep])}<form key={roleStep} className={`${tile} grid gap-4 p-5`} onSubmit={e => {e.preventDefault(); const data = new FormData(e.currentTarget); if (roleStep === 3) {setJobs(prev => prev.some(j => j.id === roleDraft.id) ? prev.map(j => j.id === roleDraft.id ? roleDraft : j) : [...prev, roleDraft]); setNotice('Role saved in this demo.'); open('Manage role', roleDraft.id); return} if (roleStep === 0) setRoleDraft({...roleDraft, title: String(data.get('title')), city: String(data.get('city')), type: String(data.get('type')), closes: String(data.get('closes'))}); if (roleStep === 1) setRoleDraft({...roleDraft, skills: skillList(String(data.get('skills')))}); if (roleStep === 2) setRoleDraft({...roleDraft, desc: String(data.get('desc'))}); setRoleStep(roleStep + 1)}}>
      {roleStep === 0 && <><Field name="Title"><input name="title" className={input} defaultValue={roleDraft.title} required/></Field><Field name="City"><input name="city" className={input} defaultValue={roleDraft.city} required/></Field><Field name="Employment type"><select className={input} name="type" defaultValue={roleDraft.type}><option>Full-time</option><option>Internship</option><option>Part-time</option></select></Field><Field name="Closing date"><input type="date" className={input} name="closes" defaultValue={roleDraft.closes}/></Field></>}
      {roleStep === 1 && <Field name="Required skills (comma separated)"><input name="skills" className={input} defaultValue={roleDraft.skills.join(', ')} required/></Field>}
      {roleStep === 2 && <Field name="Description and application instructions"><textarea name="desc" className={input} rows={4} defaultValue={roleDraft.desc} required/></Field>}
      {roleStep === 3 && <><h2 className="font-display text-2xl">{roleDraft.title}</h2><p>{roleDraft.city} · {roleDraft.type}</p>{chips(roleDraft.skills)}<p>{roleDraft.desc}</p></>}
      <div className="flex gap-2">{roleStep > 0 && <Button variant="outline" onClick={() => setRoleStep(roleStep - 1)}>Previous</Button>}<Button type="submit">{roleStep === 3 ? 'Publish changes' : 'Continue'}</Button></div></form></>
    if (detail === 'Manage role' && activeJob) return <>{headline(activeJob.status, activeJob.title, `${activeJob.city} · ${activeJob.type}`)}<div className="mb-4 flex flex-wrap gap-2"><Button onClick={() => startRole(activeJob)}>Edit role</Button><Button variant="outline" onClick={() => setJobs(prev => prev.map(j => j.id !== activeJob.id ? j : {...j, status: j.status === 'Active' ? 'Paused' : 'Active'}))}>{activeJob.status === 'Active' ? 'Pause' : ' Reopen'}</Button><Button variant="outline" disabled={activeJob.status === 'Closed'} onClick={() => setJobs(prev => prev.map(j => j.id === activeJob.id ? {...j, status: 'Closed'} : j))}>Close role</Button></div><div className="mb-4 inline-block">{segmented(['Applicants', 'Suggested', 'Details'], roleView, setRoleView)}</div>{roleView === 'Applicants' ? (applied[activeJob.id] ? <div className={`${tile} p-4`}>{profileProjection(applied[activeJob.id].profile)}{applied[activeJob.id].note && <p className="mt-3 text-sm">{applied[activeJob.id].note}</p>}</div> : <Empty>No applications yet.</Empty>) : roleView === 'Suggested' ? <div className="grid gap-3 lg:grid-cols-2">{[...candidates].sort((a,b) => matching(activeJob, b).length - matching(activeJob,a).length).map(candidateCard)}</div> : <div className={`${tile} space-y-3 p-4`}><p>{activeJob.desc}</p>{chips(activeJob.skills)}</div>}</>
    if (detail === 'Saved talent') return <>{headline('Private pipeline', 'Saved talent')}<div className="mb-4">{segmented(stages, stage, setStage)}</div><div className="space-y-3">{candidates.filter(p => pipeline[p.name]?.stage === stage).map(p => <div key={p.name}>{candidateCard(p)}{pipeline[p.name].note && <p className="mt-2 text-sm text-stone">Private note: {pipeline[p.name].note}</p>}</div>)}</div>{!candidates.some(p => pipeline[p.name]?.stage === stage) && <Empty>Nobody here yet.</Empty>}</>
    if (detail === 'Company profile' || detail === 'Company settings') return <>{headline('Recruiter workspace', detail)}{companyForm(() => {setNotice('Company updated.'); setDetail('')})}</>
    if (['Skills & evidence', 'Projects', 'Experience', 'Education'].includes(detail)) return <>{headline('Your profile', detail)}<div className={`${card} space-y-3 p-5`}>
      {detail === 'Skills & evidence' && <>{chips(skillList(profile.skills), profile.proof ? ['Python'] : [], profile.proof)}{profile.certification && <p className="text-sm">Certification: {profile.certification}</p>}</>}
      {detail === 'Projects' && <p className="text-sm">{profile.proof || 'No project evidence yet.'}</p>}
      {detail === 'Experience' && <p className="text-sm">{profile.experience || 'No experience entries yet.'}</p>}
      {detail === 'Education' && <p className="text-sm">{profile.school} · {profile.major} · {[profile.graduationMonth, profile.grad].filter(Boolean).join(' ')}</p>}
      <Button onClick={() => open('Edit profile')}>Edit profile</Button>
    </div></>
    return <>{headline(employer ? 'Recruiter workspace' : 'Your space', detail)}<Empty>{detail === 'Team' ? 'Avery Reed · Demo recruiter' : 'This is a synthetic-data workspace. Changes last until you reload.'}</Empty>{detail === 'Account' && <Button className="mt-4" onClick={() => setOnboard(0)}>Open welcome screen</Button>}</>
  }

  function companyForm(done: () => void) {
    return <form className={`${tile} grid gap-3 p-4`} onSubmit={e => {e.preventDefault(); const data = new FormData(e.currentTarget); const name = String(data.get('name')); setCompany({...company, name, mark: initial(name), city: String(data.get('city')), field: String(data.get('field')), desc: String(data.get('pitch'))}); done()}}><Field name="Company name"><input className={input} name="name" defaultValue={company.name} required/></Field><Field name="Industry"><input className={input} name="field" defaultValue={company.field} required/></Field><Field name="City"><input className={input} name="city" defaultValue={company.city} required/></Field><Field name="One-line pitch"><input className={input} name="pitch" defaultValue={company.desc} maxLength={80} required/></Field><Button type="submit">{onboard >= 0 ? 'Create demo company' : 'Save company'}</Button></form>
  }

  function onboarding() {
    const next = () => setOnboard(onboard + 1)
    const finish = () => enterDemo(role)
    const manual = () => {enterDemo('student'); go('You'); setDetail('Edit profile')}
    const draftResume = () => {
      setReviewValues(resumeSections.map(section => section.item)); setReviewChoices({}); setReviewStep(0); setEditingResume(false); setParseStep(0); setOnboard(8)
    }
    const section = resumeSections[reviewStep]
    const lastSection = reviewStep === resumeSections.length - 1
    const steps = ['', employer ? 'Find Alabama talent.' : 'Let’s get you set up.', 'Check your inbox.', employer ? 'Set up your company.' : 'Where are you studying?', employer ? 'Company verified for demo.' : 'What do you want to do?', 'Who can find you?', 'How do you want to start?', 'Choose a sample resume.', 'Preparing your sample draft.', 'Review suggestions']
    if (onboard === 0) return <section className={`${card} relative isolate mx-auto flex min-h-[31rem] max-w-5xl items-center overflow-hidden bg-blush text-rust`}>
      <Contours stamp/>
      <div className="relative z-10 w-full px-5 py-9 sm:w-[62%] sm:px-10 sm:py-14 lg:px-14">
        <p className={`${label} mb-3 flex items-center gap-2`}><Icon name="explore" size={16}/> Alabama’s talent network</p>
        <h1 className="max-w-lg font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] tracking-tight text-ink">Be found for <em className="text-rust">what you can do.</em></h1>
        <p className="mt-4 max-w-sm text-stone">Alabama employers look for students by skill, not just by resume. You choose who sees you.</p>
        <div className="mt-6 grid max-w-sm gap-2">
          <Button onClick={() => begin('student')}>I’m a student or grad <Icon name="arrow" size={17}/></Button>
          <Button variant="outline" onClick={() => begin('employer')}>I’m hiring</Button>
          <Button variant="text" onClick={() => setModal('Choose a demo workspace')}>Skip setup and explore the demo</Button>
        </div>
      </div>
    </section>
    return <div className={`${card} relative isolate mx-auto max-w-xl overflow-hidden p-5 sm:p-8`}><Contours/><div className="relative">
      <Button variant="text" className="!px-0" onClick={() => {
        if (onboard === 9 && reviewStep > 0) {setReviewStep(reviewStep - 1); setEditingResume(false)}
        else setOnboard(onboard >= 8 ? 7 : onboard - 1)
      }}><Icon name="back" size={17}/> Back</Button>
      {headline(onboard === 9 ? `Sample review · ${reviewStep + 1} of ${resumeSections.length}` : `Demo setup · ${onboard} of ${employer ? 4 : 9}`, steps[onboard])}
      {onboard === 1 && <form className="grid gap-3" onSubmit={(e: FormEvent<HTMLFormElement>) => {e.preventDefault(); const name = String(new FormData(e.currentTarget).get('name')); if (!employer) {setThreads(prev => prev.map(t => t.candidate === profile.name ? {...t, candidate: name} : t)); setProfile({...profile, name})} next()}}>{!employer && segmented(['Student', 'Graduate'], profile.type, type => setProfile({...profile, type}))}<Field name="Name"><input name="name" className={input} placeholder="Demo name" required/></Field><Field name={employer ? 'Work email (fictional)' : 'School email (fictional)'}><input type="email" name="email" className={input} placeholder="name@example.com" required/></Field><p className="text-sm text-stone">Use fictional details. No account is created.</p><Button type="submit">Continue</Button></form>}
      {onboard === 2 && <DemoCode onVerified={next}/>}
      {onboard === 3 && (employer ? companyForm(next) : <form className="grid gap-3" onSubmit={e => {e.preventDefault(); const data = new FormData(e.currentTarget); setProfile({...profile, major: String(data.get('major')), grad: String(data.get('grad')), graduationMonth: String(data.get('month'))}); next()}}>
        <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-semibold">Demo institutions</legend>{schools.map((school, i) => <label key={school} className={`${card} flex min-h-14 items-center gap-3 p-3 has-checked:border-rust`}><input type="radio" name="school" required checked={profile.school === school} onChange={() => setProfile({...profile, school})} className="accent-rust"/><Monogram mark={i === 0 ? 'AS' : 'TU'} tint={i === 0 ? 'bg-sage text-pine' : 'bg-oat text-ink'}/><span><span className="block font-semibold">{school}</span><span className="block text-sm text-stone">{i === 0 ? 'Montgomery' : 'Tuskegee'}</span></span></label>)}</fieldset>
        <Field name="Major"><input className={input} name="major" defaultValue={profile.major} required/></Field>
        <div className="grid grid-cols-2 gap-3"><Field name="Graduation month"><select className={input} name="month" defaultValue={profile.graduationMonth ?? 'May'}>{Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat('en', {month: 'long', timeZone: 'UTC'}).format(new Date(Date.UTC(2020, i, 1)))).map(month => <option key={month}>{month}</option>)}</select></Field><Field name="Graduation year"><input className={input} name="grad" defaultValue={profile.grad} inputMode="numeric" pattern="[0-9]{4}" required/></Field></div>
        <Button type="submit">Continue</Button>
      </form>)}
      {onboard === 4 && (employer ? <><p className="mb-4 text-sm text-stone">Your company is automatically verified in this demo. No real verification was performed.</p><Button onClick={finish}>Go to Pulse</Button></> : <><p className="mb-3 text-sm text-stone">Pick up to five interests. {interests.length} of 5 selected.</p><div className="flex flex-wrap gap-2">{['Software','Healthcare','Aerospace','Logistics','Finance','Education','Engineering','Manufacturing','Public service','Data','Design','Research'].map(v => <button key={v} aria-pressed={interests.includes(v)} className="min-h-11 rounded-full border border-line px-3 text-sm aria-pressed:bg-rust aria-pressed:text-white" onClick={() => setInterests(prev => prev.includes(v) ? prev.filter(i => i !== v) : prev.length < 5 ? [...prev,v] : prev)}>{v}</button>)}</div><Button className="mt-4" onClick={next}>Continue</Button></>)}
      {onboard === 5 && <>{dial}<p className="mt-3 text-sm text-stone">You can change this anytime in You → Privacy.</p><Button className="mt-4" onClick={next}>Save and continue</Button></>}
      {onboard === 6 && <div className="grid gap-3">
        {[{ title: 'Try a sample resume', desc: 'Review and approve each suggested entry.', icon: 'file' as const, action: next }, { title: 'Build it by hand', desc: 'Add skills and projects yourself.', icon: 'plus' as const, action: manual }].map(option => <button key={option.title} onClick={option.action} className={`${card} flex items-center gap-3 p-4 text-left hover:border-rust`}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blush text-rust"><Icon name={option.icon}/></span><span className="flex-1"><span className="block font-display text-xl">{option.title}</span><span className="block text-sm text-stone">{option.desc}</span></span><Icon name="chevron" size={17}/></button>)}
        <Button variant="text" onClick={finish}>Skip for now</Button>
      </div>}
      {onboard === 7 && <form className="grid gap-3" onSubmit={e => {e.preventDefault(); if (fileName && resumeConsent) draftResume()}}>
        <p className="text-sm text-stone">Use the built-in sample or choose a fictional PDF or DOCX up to 5 MB. No file is read or uploaded; both options show the same sample draft.</p>
        <div className={`${card} grid gap-2 border-dashed p-4`}>
          <Field name="Choose a fictional file"><input type="file" className={input} accept=".pdf,.docx" onChange={e => {const file = e.target.files?.[0]; const ok = !!file && /\.(pdf|docx)$/i.test(file.name) && file.size > 0 && file.size <= 5_000_000; setFileName(ok ? file.name : ''); setFileError(file && !ok ? 'Choose a non-empty PDF or DOCX up to 5 MB.' : '')}}/></Field>
          <Button variant="outline" onClick={() => {setFileName('Built-in sample resume'); setFileError('')}}>Use the built-in sample</Button>
          {fileName && <p className="text-sm break-words text-pine">Selected: {fileName}</p>}
        </div>
        {fileError && <p role="alert" className="text-sm text-danger">{fileError}</p>}
        <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={resumeConsent} onChange={e => setResumeConsent(e.target.checked)}/> I understand that this shows sample suggestions only.</label>
        <Button type="submit" disabled={!fileName || !resumeConsent}>Prepare sample draft</Button>
      </form>}
      {onboard === 8 && <div className="grid gap-3" role="status" aria-label={`Demo progress: ${['Reading', 'Finding skills', 'Drafting'][parseStep]}`}>
        <p className="text-sm text-stone">Simulating resume review. No file is being processed.</p>
        <div className="h-0.5 bg-line"><div className={`h-full bg-pine transition-[width] ${['w-1/3', 'w-2/3', 'w-full'][parseStep]}`}/></div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">{['Reading', 'Finding skills', 'Drafting'].map((text, i) => <li key={text} className={`text-sm ${i <= parseStep ? 'font-semibold text-pine' : 'text-stone'}`}>{text}</li>)}</ul>
      </div>}
      {onboard === 9 && <div className="grid gap-3">
        <p className="text-sm text-stone">Nothing joins your profile until you say so.</p>
        <div className="flex gap-1" aria-hidden="true">{resumeSections.map((item, i) => <span key={item.key} className={`h-1.5 flex-1 rounded-full ${i <= reviewStep ? 'bg-pine' : 'bg-line'}`}/>)}</div>
        <div className={`${card} space-y-3 border-dashed p-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl">{section.title}</h2><span className={`${label} rounded-full border border-dashed border-pine px-2 py-1 text-pine`}>Suggested</span></div>
          {'uncertain' in section && <p className="rounded-lg bg-oat p-2 text-sm">Check this before keeping it. The credential is not verified.</p>}
          {editingResume ? <Field name={`Edit ${section.title.toLowerCase()} suggestion`}><input className={input} value={reviewValues[reviewStep]} onChange={e => setReviewValues(prev => prev.map((value, i) => i === reviewStep ? e.target.value : value))}/></Field> : <p className="break-words">{reviewValues[reviewStep]}</p>}
          {'evidence' in section && <p className="text-sm text-stone italic">Sample evidence: “{section.evidence}”</p>}
          <div className="flex flex-wrap gap-2">
            <Button variant={reviewChoices[reviewStep] === 'keep' ? 'primary' : 'outline'} disabled={!reviewValues[reviewStep].trim()} onClick={() => {setReviewChoices(prev => ({...prev, [reviewStep]: 'keep'})); setEditingResume(false)}}><Icon name="check" size={16}/> {reviewChoices[reviewStep] === 'keep' ? 'Keeping' : 'Keep'}</Button>
            <Button variant="outline" onClick={() => setEditingResume(!editingResume)}>{editingResume ? 'Done editing' : 'Edit'}</Button>
            <Button variant={reviewChoices[reviewStep] === 'skip' ? 'primary' : 'outline'} onClick={() => {setReviewChoices(prev => ({...prev, [reviewStep]: 'skip'})); setEditingResume(false)}}>{reviewChoices[reviewStep] === 'skip' ? 'Skipping' : 'Skip'}</Button>
          </div>
        </div>
        <Button onClick={() => {
          if (!lastSection) {setReviewStep(reviewStep + 1); setEditingResume(false); return}
          const updates: Partial<Profile> = {}
          resumeSections.forEach(({ key }, i) => {
            const value = reviewValues[i].trim()
            if (reviewChoices[i] === 'keep' && value) updates[key] = key === 'skills' ? [...new Set([...skillList(profile.skills), ...skillList(value)])].join(', ') : value
          })
          setProfile(prev => ({...prev, ...updates})); setNotice(Object.keys(updates).length ? 'Your approved entries are on your profile.' : 'No suggestions were added.'); finish()
        }}>{lastSection ? 'Add to my profile' : 'Next section'} <Icon name="arrow" size={17}/></Button>
      </div>}
    </div></div>
  }

  function modalContent() {
    const close = () => setModal('')
    if (modal === 'Choose a demo workspace') return <div className="grid gap-3"><p className="text-sm text-stone">Open a sample workspace without creating an account.</p><Button onClick={() => enterDemo('student')}>Open student demo</Button><Button variant="outline" onClick={() => enterDemo('employer')}>Open recruiter demo</Button></div>
    if (modal === 'Choose a target role') {
      const matches = [...topJobs].sort((a, b) => Number(saved.includes(b.id)) - Number(saved.includes(a.id))).filter(job => norm(`${job.title} ${companyFor(job.company).name}`).includes(norm(pickerQuery)))
      return <div className="grid gap-3"><Field name="Search roles"><input className={input} value={pickerQuery} onChange={e => setPickerQuery(e.target.value)}/></Field>
        {matches.length ? <div>{matches.map(job => row(job.title, () => {aimFor(job); close()}, `${companyFor(job.company).name}${saved.includes(job.id) ? ' · Saved' : ''}${job.id === target ? ' · Current target' : ''}`))}</div> : <Empty>No roles match that search.</Empty>}
      </div>
    }
    if (modal === 'Application sent') return <div className="grid gap-3"><p className="flex items-center gap-2 text-sm text-pine"><Icon name="check"/> Your sample application was recorded. Nothing was sent outside this demo.</p><Button onClick={() => {close(); go('You'); setDetail('Applications')}}>Track my application</Button><Button variant="text" onClick={close}>Back to the role</Button></div>
    if (modal === 'Filters') return <form className="grid gap-3" onSubmit={e => {e.preventDefault(); const d = new FormData(e.currentTarget); setFilter({city: String(d.get('city') ?? ''), school: String(d.get('school') ?? ''), type: String(d.get('type') ?? ''), skill: String(d.get('skill') ?? ''), field: String(d.get('field') ?? ''), interested: d.has('interested')}); close()}}>
      {employer ? <Field name="Institution"><select name="school" className={input} defaultValue={filter.school}><option value="">All institutions</option>{schools.map(s => <option key={s}>{s}</option>)}</select></Field> : <Field name="City"><select name="city" className={input} defaultValue={filter.city}><option value="">All cities</option>{[...new Set(companies.map(c => c.city).concat(jobs.map(j => j.city)))].map(s => <option key={s}>{s}</option>)}</select></Field>}
      {!employer && explore === 'Roles' && <Field name="Employment type"><select name="type" className={input} defaultValue={filter.type}><option value="">All types</option>{['Full-time','Internship','Part-time'].map(s => <option key={s}>{s}</option>)}</select></Field>}
      {!employer && explore === 'Companies' && <Field name="Industry"><select name="field" className={input} defaultValue={filter.field}><option value="">All industries</option>{companies.map(c => <option key={c.field}>{c.field}</option>)}</select></Field>}
      {(employer || explore === 'Roles') && <><Field name="Skill"><input className={input} name="skill" defaultValue={filter.skill}/></Field><label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="interested" defaultChecked={filter.interested}/>{employer ? 'Interested in my company' : 'Matches at least one of my skills'}</label></>}
      <div className="flex flex-wrap gap-2"><Button type="submit">Apply filters</Button><Button variant="outline" onClick={() => {setFilter({city:'',school:'',type:'',skill:'',field:'',interested:false}); close()}}>Clear filters</Button></div></form>
    if (modal === 'Switch experience') return <div className="grid gap-3"><p className="text-sm text-stone">Explore the other side of the demo. Your changes stay in this session when you switch.</p><Button onClick={changeRole}>Switch to {employer ? 'student' : 'employer'} view</Button><Button variant="outline" onClick={() => {setOnboard(0); close()}}>Open welcome and setup</Button></div>
    if (modal === 'Employer preview') return <><p className="mb-4 rounded-xl bg-sage p-3 text-sm text-pine">{visibilityCopy[vis]} This is the limited profile employers would see when allowed.</p>{profileProjection(profile)}</>
    if (modal === 'Skill evidence') return <p className="text-sm text-pine">{suggestion}</p>
    if (modal === 'Let them know?' || modal === 'Manage follow') {
      const follow = (value: 'quiet' | 'signal') => {setFollows(prev => ({...prev, [activeId]: value})); close(); setNotice(value === 'quiet' ? 'Following quietly.' : 'Interest shared in the demo.')}
      return <div className="grid gap-2"><p className="text-sm text-stone">Following never shares your full profile.</p><Button onClick={() => follow('signal')}>Yes, show I’m interested</Button><Button variant="outline" onClick={() => follow('quiet')}>Follow quietly</Button>{follows[activeId] && <Button variant="text" onClick={() => {setFollows(prev => Object.fromEntries(Object.entries(prev).filter(([id]) => id !== activeId))); close()}}>Unfollow</Button>}</div>
    }
    if (modal === 'Apply' && activeJob) return <form className="grid gap-4" onSubmit={e => {e.preventDefault(); const note = String(new FormData(e.currentTarget).get('note')); setApplied(prev => ({...prev, [activeJob.id]: {date: new Date().toLocaleDateString(), note, profile: {...profile}}})); setModal('Application sent')}}><p className="text-sm text-stone">This profile snapshot will be shared in the demo for <strong>{activeJob.title}</strong>.</p>{profileProjection(profile)}<Field name="Optional note"><textarea name="note" className={input} rows={3} maxLength={800}/></Field><Button type="submit">Send application</Button></form>
    if (modal === 'Training resource') return <div className="space-y-3"><p className="font-display text-xl">{suggestion} portfolio project</p><p className="text-sm text-stone">Self-guided · Free · Helps build evidence for {suggestion}, listed for {targetJob.title}. Guidance only; this does not guarantee a job.</p><Button onClick={() => {setResources(prev => ({...prev, [suggestion]: ((prev[suggestion] ?? 0) + 1) % 4})); close()}}>{['Save project', 'Mark in progress', 'Mark done', 'Reset progress'][resources[suggestion] ?? 0]}</Button></div>
    if (modal === 'Save candidate' && candidate) return <form className="grid gap-3" onSubmit={e => {e.preventDefault(); const data = new FormData(e.currentTarget); setPipeline(prev => ({...prev,[candidate.name]:{stage: String(data.get('stage')), note: String(data.get('note'))}})); close(); setNotice('Candidate saved.')}}><p className="text-sm text-stone">{candidate.name} · My shortlist</p><Field name="Pipeline stage"><select className={input} name="stage" defaultValue={pipeline[candidate.name]?.stage ?? 'Saved'}>{stages.map(s => <option key={s}>{s}</option>)}</select></Field><Field name="Private note"><textarea className={input} name="note" defaultValue={pipeline[candidate.name]?.note} rows={2}/></Field><Button type="submit">Save to shortlist</Button>{pipeline[candidate.name] && <Button variant="text" onClick={() => {setPipeline(prev => Object.fromEntries(Object.entries(prev).filter(([n]) => n !== candidate.name))); close()}}>Remove from shortlist</Button>}</form>
    if (modal === 'Request intro' && candidate) return <form className="grid gap-3" onSubmit={e => {e.preventDefault(); const text = String(new FormData(e.currentTarget).get('intro')).trim(); if (!text) return; setThreads(prev => [...prev, {candidate: candidate.name, text, status:'Pending', messages:[]}]); close(); setNotice('Intro request sent in the demo.')}}><Field name={`Introduce yourself to ${candidate.name.split(' ')[0]}`}><textarea required className={input} name="intro" rows={4} maxLength={500} defaultValue={`Hi ${candidate.name.split(' ')[0]}, I’m Avery from ${company.name}. Your profile evidence stood out: ${candidate.proof || candidate.skills} Would you be open to an introduction?`}/></Field><p className="text-sm text-stone">They can accept or decline. Messaging opens only after they accept.</p><Button type="submit">Send request</Button></form>
    if (modal === 'Conversation options') return <div className="grid gap-2"><Button variant="outline" onClick={() => {updateThread(activeId, 'Blocked'); close(); setNotice('Conversation blocked.')}}>Block conversation</Button><Button variant="text" onClick={() => {updateThread(activeId, 'Reported'); close(); setNotice('Report recorded for this demo only.')}}>Report conversation</Button></div>
    if (modal === 'Reset demo profile?') return <div className="space-y-3"><p className="text-sm text-stone">This resets the demo profile and clears student activity in this session.</p><Button onClick={() => {setProfile(seedProfile); setVis(0); setContact('No one right now'); setSaved([]); setApplied({}); setFollows({}); setResources({}); setThreads(prev => prev.filter(t => t.candidate !== profile.name)); close(); setNotice('Demo profile reset.')}}>Reset profile</Button></div>
    return null
  }

  const skin = employer && onboard !== 0
    ? 'bg-mist [--action:var(--color-brand-navy)] [--button-fill:var(--color-brand-navy)] [--button-text:var(--color-white)]'
    : 'bg-paper [--action:var(--color-brand-navy)] [--button-fill:var(--color-brand-orange)] [--button-text:var(--color-brand-navy)]'

  if (onboard >= 0) return <div className={`min-h-screen ${skin}`}>
    <header className="border-b border-line bg-card"><div className="mx-auto flex min-h-17 max-w-6xl items-center justify-between gap-3 px-4 sm:px-7 max-md:pt-[max(3rem,env(safe-area-inset-top))] max-md:pb-3"><Brand/><span className={`${label} rounded-full border border-line px-2.5 py-1 text-stone`}>Demo</span></div></header>
    <main ref={homeHeading} tabIndex={-1} className="mx-auto max-w-6xl px-4 py-6 outline-none sm:px-7 sm:py-10">{onboarding()}<footer className="mx-auto mt-5 max-w-5xl text-sm text-stone">Sample data only. Changes last until reload.</footer></main>
    {modal && <Sheet key={modal} title={modal} close={() => setModal('')}>{modalContent()}</Sheet>}
  </div>

  return <div className={`min-h-screen ${skin}`}>
    <aside className={`fixed inset-y-0 left-0 z-20 hidden w-56 flex-col border-r border-line p-5 md:flex lg:w-60 lg:p-6 ${employer ? 'bg-brand-navy text-white' : 'bg-card'}`}>
      <Brand onNavy={employer}/><div className={`my-7 h-px ${employer ? 'bg-white/20' : 'bg-line'}`}/><p className={`${label} mb-2 px-2 ${employer ? 'text-mist' : 'text-stone'}`}>{employer ? 'Recruiter workspace' : 'Student workspace'}</p>
      <nav aria-label="Main navigation" className="grid gap-1">{navigation.map(item => <button key={item.text} aria-current={item.text === tab ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${item.text === tab ? employer ? 'bg-brand-orange text-brand-navy focus-visible:outline-white' : 'bg-blush text-brand-navy' : employer ? 'hover:bg-white/10' : 'text-stone hover:bg-mist'}`} onClick={() => {setOnboard(-1); go(item.text)}}><Icon name={item.icon} size={19}/>{item.text}{item.text === 'Inbox' && !employer && pending.length > 0 && <span className="ml-auto rounded-full bg-card px-2 py-0.5 font-mono text-xs text-rust">{pending.length}</span>}</button>)}</nav>
      <div className={`mt-auto border-t pt-4 ${employer ? 'border-white/20' : 'border-line'}`}><button className={`flex min-h-12 w-full items-center gap-3 rounded-xl text-left text-sm ${employer ? 'hover:text-sage' : 'hover:text-rust'}`} onClick={() => setModal('Switch experience')}><Icon name="swap" size={18}/><span className="flex-1">Switch experience</span><Icon name="chevron" size={15}/></button><div className={`mt-3 flex items-center gap-3 border-t pt-4 ${employer ? 'border-white/20' : 'border-line'}`}><Monogram mark={employer ? company.mark : initial(profile.name)} person={!employer}/><div className="min-w-0"><p className="truncate text-sm font-bold">{employer ? company.name : profile.name}</p><p className={`text-sm ${employer ? 'text-mist' : 'text-stone'}`}>{employer ? 'Demo recruiter' : `Demo ${profile.type.toLowerCase()}`}</p></div></div></div>
    </aside>
    <div className="md:ml-56 lg:ml-60">
      <header className={`border-b border-line ${employer ? 'bg-brand-navy text-white' : 'bg-card'}`}><div className="mx-auto flex min-h-17 max-w-6xl items-center justify-between gap-2 px-4 sm:px-7 lg:px-10 max-md:pt-[max(3rem,env(safe-area-inset-top))] max-md:pb-3"><div className="min-w-0 md:hidden"><Brand onNavy={employer}/></div><div className={`hidden md:flex items-center gap-2 text-sm font-semibold ${employer ? 'text-mist' : 'text-stone'}`}><Icon name={navigation.find(i => i.text === tab)?.icon ?? 'today'} size={17}/>{employer ? company.name : tab}{detail && onboard < 0 && <><Icon name="chevron" size={14}/>{detail}</>}</div><div className="flex shrink-0 items-center gap-1 sm:gap-2"><button aria-label="Switch experience" className="grid size-11 place-items-center rounded-xl md:hidden" onClick={() => setModal('Switch experience')}><Icon name="swap" size={18}/></button>{!employer && <button className="flex min-h-11 max-w-32 items-center gap-1.5 rounded-full border border-line bg-card px-2.5 text-sm font-semibold leading-tight text-pine hover:bg-sage" onClick={() => {setOnboard(-1); open('Privacy')}}><Icon name="lock" size={15}/><span>{visibility[vis]}</span></button>}{employer && <span className="hidden text-sm sm:inline">{company.name}</span>}</div></div></header>
      <main ref={homeHeading} tabIndex={-1} className="mx-auto max-w-6xl px-4 pt-6 pb-28 outline-none sm:px-7 sm:pt-8 md:pb-8 lg:px-10">
        {detail && <Button className="mb-3 !px-0" variant="text" onClick={backToParent}><Icon name="back" size={17}/> {trail.length ? 'Back' : `Back to ${tab}`}</Button>}
        {detail ? details() : employer ? employerView() : studentView()}
        <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-stone"><span className={`${label} rounded-full border border-line px-2.5 py-1`}>Demo data</span><span className="text-sm">Sample listings, not live openings · Changes last until reload</span></footer>
      </main>
    </div>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">{navigation.map(item => <button key={item.text} aria-current={item.text === tab ? 'page' : undefined} onClick={() => {setOnboard(-1); go(item.text)}} className={`relative flex min-h-15 flex-col items-center justify-center gap-0.5 px-0.5 text-sm font-semibold ${item.text === tab ? 'bg-blush text-brand-navy before:absolute before:top-0 before:h-0.5 before:w-7 before:rounded-full before:bg-brand-orange' : 'text-stone'}`}><Icon name={item.icon} size={19}/>{item.text}{item.text === 'Inbox' && !employer && pending.length > 0 && <span className="absolute top-2 right-[22%] size-1.5 rounded-full bg-brand-orange"/>}</button>)}</nav>
    {notice && <div role="status" className="fixed right-4 bottom-20 z-30 max-w-[calc(100%-2rem)] rounded-xl bg-pine px-4 py-3 text-sm text-white shadow-lg md:bottom-5">{notice}</div>}
    {modal && <Sheet title={modal} close={() => setModal('')}>{modalContent()}</Sheet>}
  </div>
}
