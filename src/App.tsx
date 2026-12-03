import { useEffect, useMemo, useState } from 'react'
import {
  LayoutDashboard, CalendarDays, Users, Store, Wallet, Clock3, Mail,
  Settings as SettingsIcon, Search, Plus, ChevronDown, Bell, Sparkles,
  ArrowUpRight, Check, MoreHorizontal, MapPin, Calendar, IndianRupee,
  Heart, Menu, X, Download, Trash2, CheckCircle2, Circle, Send, SlidersHorizontal,
  Camera, Flower2, Utensils, Music2, Cake, LogOut, ChevronRight, TrendingUp
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { initialEvents, initialGuests, initialVendors, initialExpenses, initialTasks } from './data'
import type { Page, Guest, Vendor, Expense, EventItem } from './types'

const nav: { label: Page; icon: any }[] = [
  { label: 'Overview', icon: LayoutDashboard }, { label: 'My events', icon: CalendarDays },
  { label: 'Guest list', icon: Users }, { label: 'Vendors', icon: Store },
  { label: 'Budget', icon: Wallet }, { label: 'Schedule', icon: Clock3 },
  { label: 'Invitations', icon: Mail }, { label: 'Settings', icon: SettingsIcon }
]
const money = (n: number) => '₹' + n.toLocaleString('en-IN')
const load = <T,>(key: string, fallback: T): T => {
  try { const v = localStorage.getItem('vowvenue-' + key); return v ? JSON.parse(v) as T : fallback } catch { return fallback }
}
function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [events, setEvents] = useState<EventItem[]>(() => load('events', initialEvents))
  const [guests, setGuests] = useState<Guest[]>(() => load('guests', initialGuests))
  const [vendors, setVendors] = useState<Vendor[]>(() => load('vendors', initialVendors))
  const [expenses, setExpenses] = useState<Expense[]>(() => load('expenses', initialExpenses))
  const [tasks, setTasks] = useState(() => load('tasks', initialTasks))
  const [modal, setModal] = useState<'event'|'guest'|'expense'|'vendor'|null>(null)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeEvent, setActiveEvent] = useState(1)
  const [guestFilter, setGuestFilter] = useState('All')
  const [vendorFilter, setVendorFilter] = useState('All')
  const [showProfile, setShowProfile] = useState(false)
  const [inviteSent, setInviteSent] = useState(false)

  useEffect(() => { localStorage.setItem('vowvenue-events', JSON.stringify(events)) }, [events])
  useEffect(() => { localStorage.setItem('vowvenue-guests', JSON.stringify(guests)) }, [guests])
  useEffect(() => { localStorage.setItem('vowvenue-vendors', JSON.stringify(vendors)) }, [vendors])
  useEffect(() => { localStorage.setItem('vowvenue-expenses', JSON.stringify(expenses)) }, [expenses])
  useEffect(() => { localStorage.setItem('vowvenue-tasks', JSON.stringify(tasks)) }, [tasks])
  useEffect(() => { if (notice) { const t = window.setTimeout(() => setNotice(''), 2800); return () => window.clearTimeout(t) } }, [notice])

  const currentEvent = events.find(e => e.id === activeEvent) || events[0]
  const spent = expenses.reduce((a, e) => a + e.amount, 0)
  const confirmed = guests.filter(g => g.status === 'Confirmed').length
  const filteredGuests = guests.filter(g => (guestFilter === 'All' || g.status === guestFilter) && (g.name + g.email + g.group).toLowerCase().includes(query.toLowerCase()))
  const filteredVendors = vendors.filter(v => (vendorFilter === 'All' || v.category === vendorFilter) && (v.name + v.category + v.location).toLowerCase().includes(query.toLowerCase()))

  const navigate = (p: Page) => { setPage(p); setMobileOpen(false); setQuery('') }
  const notify = (s: string) => setNotice(s)
  const addEvent = (e: EventItem) => { setEvents([...events, e]); setActiveEvent(e.id); setModal(null); notify('Your event has been created') }
  const addGuest = (g: Guest) => { setGuests([...guests, g]); setModal(null); notify('Guest added to your list') }
  const addExpense = (e: Expense) => { setExpenses([...expenses, e]); setModal(null); notify('Expense saved successfully') }
  const addVendor = (v: Vendor) => { setVendors([...vendors, v]); setModal(null); notify('Vendor added to directory') }
  const toggleTask = (id: number) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const togglePaid = (id: number) => setExpenses(expenses.map(e => e.id === id ? { ...e, paid: !e.paid } : e))
  const toggleBooked = (id: number) => setVendors(vendors.map(v => v.id === id ? { ...v, booked: !v.booked } : v))
  const deleteGuest = (id: number) => { setGuests(guests.filter(g => g.id !== id)); notify('Guest removed') }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Heart size={19} fill="currentColor"/></div><div><strong>vowvenue</strong><span>EVENT STUDIO</span></div><button className="mobile-close icon-btn" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="workspace-switch"><div className="workspace-avatar">A</div><div><b>Atelier Events</b><small>Planner workspace</small></div><ChevronDown size={15}/></div>
      <nav>{nav.map(item => <button key={item.label} className={`nav-item ${page === item.label ? 'active' : ''}`} onClick={() => navigate(item.label)}><item.icon size={18}/><span>{item.label}</span>{item.label === 'Invitations' && <i className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><b>Need a little magic?</b><p>Get inspired with smart planning ideas.</p><button onClick={() => { navigate('Schedule'); notify('Your planning checklist is ready') }}>Explore planner <ArrowUpRight size={14}/></button></div><div className="user-mini"><div className="avatar">SD</div><div><b>Susmitha D.</b><small>Event planner</small></div><button className="icon-btn" onClick={() => setShowProfile(!showProfile)}><MoreHorizontal size={18}/></button></div>{showProfile && <div className="profile-pop"><button onClick={() => navigate('Settings')}>Account settings</button><button onClick={() => notify('You are already in demo mode')}>Sign out</button></div>}</div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="crumb">Workspace <ChevronRight size={14}/> <b>{page}</b></div></div><div className="top-actions"><label className="global-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anything..." /><kbd>⌘ K</kbd></label><button className="icon-btn notification-btn" onClick={() => notify('You’re all caught up — no new notifications')}><Bell size={18}/><i/></button><div className="top-avatar">SD</div></div></header>
      <div className="page-wrap">
        {page === 'Overview' && <Overview events={events} currentEvent={currentEvent} setActiveEvent={setActiveEvent} guests={guests} confirmed={confirmed} spent={spent} expenses={expenses} tasks={tasks} toggleTask={toggleTask} navigate={navigate} openModal={setModal} />}
        {page === 'My events' && <EventsPage events={events} setActiveEvent={setActiveEvent} openModal={setModal} notify={notify}/>}
        {page === 'Guest list' && <GuestsPage guests={filteredGuests} filter={guestFilter} setFilter={setGuestFilter} openModal={setModal} deleteGuest={deleteGuest} />}
        {page === 'Vendors' && <VendorsPage vendors={filteredVendors} filter={vendorFilter} setFilter={setVendorFilter} toggleBooked={toggleBooked} openModal={setModal} notify={notify}/>}
        {page === 'Budget' && <BudgetPage expenses={expenses} spent={spent} budget={currentEvent?.budget || 0} togglePaid={togglePaid} openModal={setModal}/>}
        {page === 'Schedule' && <SchedulePage tasks={tasks} toggleTask={toggleTask} notify={notify}/>}
        {page === 'Invitations' && <InvitationsPage guests={guests} inviteSent={inviteSent} setInviteSent={setInviteSent} notify={notify}/>}
        {page === 'Settings' && <SettingsPage notify={notify}/>}
      </div>
    </main>
    {modal && <Modal type={modal} close={() => setModal(null)} addEvent={addEvent} addGuest={addGuest} addExpense={addExpense} addVendor={addVendor}/>}
    {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
  </div>
}

function PageHeading({eyebrow, title, desc, action, onAction}: {eyebrow:string; title:string; desc:string; action?:string; onAction?:()=>void}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action && <button className="primary-btn" onClick={onAction}><Plus size={17}/>{action}</button>}</div>
}
function Overview({events,currentEvent,setActiveEvent,guests,confirmed,spent,expenses,tasks,toggleTask,navigate,openModal}:any) {
  const chart = [{m:'Jul',v:24},{m:'Aug',v:38},{m:'Sep',v:31},{m:'Oct',v:54},{m:'Nov',v:43},{m:'Dec',v:68}]
  const pct = currentEvent ? Math.min(100, Math.round(spent/currentEvent.budget*100)) : 0
  return <>
    <div className="welcome-row"><div><div className="eyebrow">THURSDAY, DECEMBER 3, 2026</div><h1>Good morning, Susmitha <span className="wave">✦</span></h1><p>Let’s make something unforgettable today.</p></div><button className="outline-btn" onClick={() => navigate('My events')}><CalendarDays size={16}/> View calendar</button></div>
    <div className="hero-banner"><div className="hero-copy"><div className="hero-pill"><Sparkles size={13}/> YOUR NEXT BIG MOMENT</div><h2>{currentEvent?.name || 'Your next celebration'}<br/><em>is taking shape.</em></h2><p>{currentEvent?.venue || 'Add a venue to get started'} · {currentEvent?.date ? new Date(currentEvent.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}) : 'Choose a date'}</p><button className="light-btn" onClick={() => navigate('My events')}>Explore event details <ArrowUpRight size={15}/></button></div><div className="hero-art"><div className="sun-disc"/><div className="arch arch-one"/><div className="arch arch-two"/><div className="flower f1">✿</div><div className="flower f2">✽</div><div className="hero-caption">THE ART OF<br/>CELEBRATING</div></div></div>
    <div className="section-head"><div><h2>Your planning snapshot</h2><p>A little progress goes a long way.</p></div><button className="text-btn" onClick={() => navigate('My events')}>All events <ArrowUpRight size={14}/></button></div>
    <div className="stat-grid">
      <StatCard icon={<CalendarDays/>} label="Active events" value={String(events.length).padStart(2,'0')} sub="Across your workspace" tone="lavender"/>
      <StatCard icon={<Users/>} label="Guests confirmed" value={`${confirmed}/${guests.length}`} sub={`${guests.length-confirmed} responses to follow up`} tone="peach"/>
      <StatCard icon={<Wallet/>} label="Budget allocated" value={money(currentEvent?.budget || 0)} sub={`${pct}% of budget committed`} tone="mint"/>
      <StatCard icon={<CheckCircle2/>} label="Tasks completed" value={`${tasks.filter((t:any)=>t.done).length}/${tasks.length}`} sub="Keep the momentum going" tone="butter"/>
    </div>
    <div className="content-grid overview-grid">
      <section className="panel chart-panel"><div className="panel-head"><div><h3>Planning activity</h3><p>Task completion over the last 6 months</p></div><button className="select-lite">Last 6 months <ChevronDown size={14}/></button></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart} barSize={27}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#eeeae5"/><XAxis dataKey="m" axisLine={false} tickLine={false} tick={{fill:'#9a948d',fontSize:11}}/><YAxis hide/><Tooltip cursor={{fill:'#f8f5f0'}}/><Bar dataKey="v" fill="#a78b79" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div><div className="chart-foot"><span><i className="legend-dot"/> Completed planning tasks</span><b><TrendingUp size={14}/> +18.6% <small>vs last period</small></b></div></section>
      <section className="panel budget-panel"><div className="panel-head"><div><h3>Budget overview</h3><p>{currentEvent?.name || 'Current event'}</p></div><button className="more-btn" onClick={() => navigate('Budget')}><MoreHorizontal size={19}/></button></div><div className="budget-total"><strong>{money(spent)}</strong><span>of {money(currentEvent?.budget || 0)}</span></div><div className="progress-track"><div style={{width:`${pct}%`}}/></div><div className="budget-meta"><span>{pct}% used</span><b>{money(Math.max(0,(currentEvent?.budget||0)-spent))} remaining</b></div><div className="mini-expenses">{expenses.slice(0,3).map((e:Expense)=><div key={e.id}><span className="expense-dot"/><span>{e.title}</span><b>{money(e.amount)}</b></div>)}</div><button className="panel-link" onClick={() => navigate('Budget')}>Manage budget <ArrowUpRight size={14}/></button></section>
    </div>
    <div className="content-grid lower-grid"><section className="panel task-panel"><div className="panel-head"><div><h3>Up next on your list</h3><p>Your next steps, all in one place</p></div><button className="text-btn" onClick={() => navigate('Schedule')}>View all <ArrowUpRight size={14}/></button></div>{tasks.slice(0,4).map((t:any)=><button className={`task-row ${t.done?'task-done':''}`} key={t.id} onClick={()=>toggleTask(t.id)}><span className="task-check">{t.done?<Check size={13}/>:null}</span><span className="task-name">{t.title}</span><span className="task-tag">{t.tag}</span><time>{t.date}</time></button>)}</section>
      <section className="panel event-switch-panel"><div className="panel-head"><div><h3>Your celebrations</h3><p>Switch between events</p></div><button className="more-btn" onClick={()=>navigate('My events')}><ArrowUpRight size={17}/></button></div>{events.slice(0,3).map((e:EventItem)=><button className={`event-mini ${currentEvent?.id===e.id?'selected':''}`} key={e.id} onClick={()=>setActiveEvent(e.id)}><div className={`event-thumb ${e.accent}`}><Heart size={17}/></div><div><b>{e.name}</b><small>{e.type} · {new Date(e.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</small></div><ChevronRight size={16}/></button>)}</section></div>
  </>
}
function StatCard({icon,label,value,sub,tone}:any){return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span>{label}</span><strong>{value}</strong><small>{sub}</small></div>}
function EventsPage({events,setActiveEvent,openModal,notify}:any){
 return <><PageHeading eyebrow="YOUR CELEBRATIONS" title="My events" desc="Every occasion deserves a little something extraordinary." action="Create event" onAction={()=>openModal('event')}/><div className="filter-row"><div className="filter-note"><Calendar size={16}/> {events.length} events in your workspace</div><button className="outline-btn" onClick={()=>notify('Calendar view is up to date')}><CalendarDays size={16}/> Calendar view</button></div><div className="event-card-grid">{events.map((e:EventItem)=><div className="large-event-card" key={e.id}><div className={`event-cover ${e.accent}`}><span>{e.type.toUpperCase()}</span><Heart size={25}/><div className="cover-title">{e.name}</div><small>{new Date(e.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</small></div><div className="event-card-info"><div><MapPin size={14}/>{e.venue}</div><div className="event-card-stats"><span><Users size={14}/>{e.guests} guests</span><span><Wallet size={14}/>{money(e.budget)}</span></div><button className="panel-link" onClick={()=>{setActiveEvent(e.id);notify(`${e.name} selected as active event`)}}>Open event workspace <ArrowUpRight size={14}/></button></div></div>)}</div></>
}
function GuestsPage({guests,filter,setFilter,openModal,deleteGuest}:any){
 return <><PageHeading eyebrow="PEOPLE & RSVP" title="Guest list" desc="Keep every important person in the loop." action="Add guest" onAction={()=>openModal('guest')}/><div className="panel table-panel"><div className="table-toolbar"><div className="filter-tabs">{['All','Confirmed','Pending','Declined'].map(x=><button className={filter===x?'chosen':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><span className="muted-count">{guests.length} guests</span></div><div className="table-scroll"><table><thead><tr><th>GUEST</th><th>GROUP</th><th>EMAIL</th><th>RSVP STATUS</th><th></th></tr></thead><tbody>{guests.map((g:Guest)=><tr key={g.id}><td><div className="guest-cell"><div className="guest-avatar">{g.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><b>{g.name}</b></div></td><td>{g.group}</td><td className="email-cell">{g.email}</td><td><span className={`status ${g.status.toLowerCase()}`}>{g.status}</span></td><td><button className="icon-btn row-delete" title="Remove guest" onClick={()=>deleteGuest(g.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table>{guests.length===0&&<div className="empty-state">No guests match this filter.</div>}</div><div className="table-footer">Guest responses are saved automatically in this browser.</div></div></>
}
function VendorsPage({vendors,filter,setFilter,toggleBooked,openModal,notify}:any){
 const cats=['All','Decor','Photography','Catering','Music','Beauty']
 return <><PageHeading eyebrow="YOUR CREATIVE TEAM" title="Find your people" desc="A trusted team makes every celebration feel effortless." action="Add vendor" onAction={()=>openModal('vendor')}/><div className="vendor-toolbar"><div className="filter-tabs">{cats.map(c=><button className={filter===c?'chosen':''} key={c} onClick={()=>setFilter(c)}>{c}</button>)}</div><button className="outline-btn" onClick={()=>notify('Showing vendors saved in your workspace')}><SlidersHorizontal size={15}/> Filters</button></div><div className="vendor-grid">{vendors.map((v:Vendor)=><div className="vendor-card" key={v.id}><div className="vendor-top"><div className="vendor-monogram">{v.initials}</div><button className={`bookmark ${v.booked?'saved':''}`} onClick={()=>toggleBooked(v.id)} title="Toggle booked status"><Heart size={17} fill={v.booked?'currentColor':'none'}/></button></div><div className="vendor-category">{v.category}</div><h3>{v.name}</h3><p><MapPin size={13}/>{v.location}</p><div className="vendor-bottom"><div><b>{money(v.price)}</b><small>Starting package</small></div><span className="rating">★ {v.rating.toFixed(1)}</span></div><button className={v.booked?'booked-btn':'outline-btn full-btn'} onClick={()=>{toggleBooked(v.id);notify(v.booked?'Vendor booking status updated':'Vendor marked as booked')}}>{v.booked?'✓ Booked':'Mark as booked'}</button></div>)}</div></>
}
function BudgetPage({expenses,spent,budget,togglePaid,openModal}:any){
 const remaining=Math.max(0,budget-spent)
 return <><PageHeading eyebrow="THE NUMBERS, BEAUTIFULLY" title="Budget planner" desc="A clear view of every rupee, from first deposit to final detail." action="Add expense" onAction={()=>openModal('expense')}/><div className="budget-summary-grid"><div className="budget-summary-card dark"><span>Total budget</span><strong>{money(budget)}</strong><small>For the selected event</small></div><div className="budget-summary-card"><span>Allocated / recorded</span><strong>{money(spent)}</strong><small>{Math.round(spent/Math.max(1,budget)*100)}% of total budget</small></div><div className="budget-summary-card"><span>Remaining</span><strong>{money(remaining)}</strong><small>Available to allocate</small></div></div><div className="panel table-panel"><div className="panel-head inner"><div><h3>Expense breakdown</h3><p>Track payments and outstanding balances.</p></div><span className="muted-count">{expenses.length} entries</span></div><div className="table-scroll"><table><thead><tr><th>EXPENSE</th><th>CATEGORY</th><th>AMOUNT</th><th>PAYMENT</th><th></th></tr></thead><tbody>{expenses.map((e:Expense)=><tr key={e.id}><td><b>{e.title}</b></td><td>{e.category}</td><td><b>{money(e.amount)}</b></td><td><span className={`status ${e.paid?'confirmed':'pending'}`}>{e.paid?'Paid':'Pending'}</span></td><td><button className="small-action" onClick={()=>togglePaid(e.id)}>{e.paid?'Mark pending':'Mark paid'}</button></td></tr>)}</tbody></table></div><div className="table-footer">Tip: update payment status when you pay a vendor or receive a refund.</div></div></>
}
function SchedulePage({tasks,toggleTask,notify}:any){
 const done=tasks.filter((t:any)=>t.done).length
 return <><PageHeading eyebrow="THE ROAD TO THE BIG DAY" title="Planning checklist" desc="Small steps, thoughtfully planned, make the big day happen."/><div className="schedule-layout"><div className="panel schedule-main"><div className="panel-head"><div><h3>Your to-do list</h3><p>{done} of {tasks.length} tasks completed</p></div><span className="progress-count">{Math.round(done/Math.max(1,tasks.length)*100)}%</span></div><div className="wide-progress"><div style={{width:`${done/Math.max(1,tasks.length)*100}%`}}/></div>{tasks.map((t:any)=><div className={`schedule-task ${t.done?'task-done':''}`} key={t.id}><button className="check-button" onClick={()=>toggleTask(t.id)}>{t.done?<CheckCircle2 size={20}/>:<Circle size={20}/>}</button><div><b>{t.title}</b><small>{t.tag} · Due {t.date}</small></div><span className="task-state">{t.done?'Completed':'To do'}</span></div>)}<button className="outline-btn full-btn add-task-btn" onClick={()=>notify('Your planner is ready — add tasks in your next planning session') }><Plus size={16}/> Add a planning task</button></div><div className="panel tips-panel"><div className="tips-art"><Sparkles size={28}/></div><div className="eyebrow">A LITTLE PLANNER WISDOM</div><h3>Leave room for the lovely surprises.</h3><p>Build a 10–15% buffer into your budget for last-minute details. Future you will be grateful.</p><div className="tip-divider"/><b>This week’s focus</b><p>Confirm your venue, shortlist your photographer, and send save-the-dates.</p></div></div></>
}
function InvitationsPage({guests,inviteSent,setInviteSent,notify}:any){
 const [message,setMessage]=useState('We would be delighted to have you celebrate this special day with us. Please let us know if you can join!')
 return <><PageHeading eyebrow="SPREAD THE JOY" title="Invitations" desc="A thoughtful note is the beginning of a beautiful memory."/><div className="invitation-layout"><div className="panel invite-editor"><div className="invite-preview"><div className="invite-flourish">✦ &nbsp; WITH JOYFUL HEARTS &nbsp; ✦</div><div className="invite-script">You’re invited</div><div className="invite-rule"/><h2>Aarav <i>&</i> Ananya</h2><p>REQUEST THE PLEASURE OF YOUR COMPANY</p><div className="invite-date">18 DECEMBER 2026 · HYDERABAD</div><div className="invite-flourish bottom-flourish">❧</div></div><div className="invite-edit-fields"><label>Personal message</label><textarea value={message} onChange={e=>setMessage(e.target.value)} rows={3}/><div className="invite-actions"><span>{guests.length} guests in your list</span><button className="primary-btn" onClick={()=>{setInviteSent(true);notify('Invitation marked as sent in demo mode')}}><Send size={15}/> Send invitations</button></div>{inviteSent&&<div className="inline-success"><CheckCircle2 size={16}/> Invitation batch marked as sent. This demo does not send real email.</div>}</div></div><div className="panel invite-side"><div className="side-icon"><Mail size={21}/></div><h3>Make it personal</h3><p>Personalize the message before sending. In this demo, sending updates the invitation status without contacting guests.</p><div className="side-stat"><span>Guest list</span><b>{guests.length} people</b></div><div className="side-stat"><span>Confirmed</span><b>{guests.filter((g:Guest)=>g.status==='Confirmed').length} RSVPs</b></div><button className="outline-btn full-btn" onClick={()=>{navigator.clipboard?.writeText(message);notify('Message copied to clipboard')}}>Copy message <Download size={15}/></button></div></div></>
}
function SettingsPage({notify}:any){
 const [name,setName]=useState('Susmitha D.')
 const [email,setEmail]=useState('susmitha@example.com')
 const [currency,setCurrency]=useState('INR — Indian Rupee')
 return <><PageHeading eyebrow="MAKE IT YOURS" title="Workspace settings" desc="Your workspace, your preferences, your way."/><div className="settings-layout"><div className="panel settings-panel"><h3>Profile details</h3><p>Manage the details associated with your planner profile.</p><label>Display name<input value={name} onChange={e=>setName(e.target.value)}/></label><label>Email address<input value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Preferred currency<select value={currency} onChange={e=>setCurrency(e.target.value)}><option>INR — Indian Rupee</option><option>USD — US Dollar</option><option>EUR — Euro</option><option>GBP — British Pound</option></select></label><button className="primary-btn" onClick={()=>notify('Workspace preferences saved locally')}>Save changes</button></div><div className="panel settings-panel"><h3>Workspace preferences</h3><p>Useful defaults for your planning workspace.</p><div className="setting-line"><div><b>Email reminders</b><small>Get reminders for upcoming planning tasks</small></div><Toggle/></div><div className="setting-line"><div><b>Weekly planning digest</b><small>A summary of your event progress</small></div><Toggle/></div><div className="setting-line"><div><b>Compact tables</b><small>Show more rows on guest and budget lists</small></div><Toggle/></div><div className="settings-note"><Sparkles size={16}/> Changes in this demo are stored in your browser only.</div></div></div></>
}
function Toggle(){const [on,setOn]=useState(true);return <button className={`toggle ${on?'on':''}`} onClick={()=>setOn(!on)} aria-label="Toggle setting"><i/></button>}
function Modal({type,close,addEvent,addGuest,addExpense,addVendor}:any){
 const [fields,setFields]=useState<any>({})
 const set=(k:string,v:any)=>setFields((p:any)=>({...p,[k]:v}))
 const submit=(e:any)=>{e.preventDefault();const id=Date.now();if(type==='event')addEvent({id,name:fields.name||'New celebration',date:fields.date||'2027-03-01',venue:fields.venue||'Venue to be decided',type:fields.type||'Wedding',guests:Number(fields.guests)||100,budget:Number(fields.budget)||500000,accent:'rose'});if(type==='guest')addGuest({id,name:fields.name||'New guest',email:fields.email||'guest@example.com',group:fields.group||'Friends',status:'Pending'});if(type==='expense')addExpense({id,title:fields.title||'New expense',category:fields.category||'Other',amount:Number(fields.amount)||0,paid:false});if(type==='vendor')addVendor({id,name:fields.name||'New vendor',category:fields.category||'Decor',location:fields.location||'Hyderabad',price:Number(fields.price)||0,rating:5,booked:false,initials:(fields.name||'NV').split(' ').map((x:string)=>x[0]).join('').slice(0,2).toUpperCase()})}
 const title={event:'Create a new event',guest:'Add a guest',expense:'Add an expense',vendor:'Add a vendor'}[type as string]
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><form className="modal-card" onSubmit={submit}><div className="modal-head"><div><div className="eyebrow">VOWVENUE WORKSPACE</div><h2>{title}</h2></div><button type="button" className="icon-btn" onClick={close}><X size={19}/></button></div>
 {type==='event'&&<><Field label="Event name" placeholder="e.g. Aarav & Ananya" onChange={v=>set('name',v)}/><div className="form-row"><Field label="Event date" type="date" onChange={v=>set('date',v)}/><Field label="Event type" select={['Wedding','Reception','Birthday','Engagement','Corporate','Other']} onChange={v=>set('type',v)}/></div><Field label="Venue" placeholder="Venue and city" onChange={v=>set('venue',v)}/><div className="form-row"><Field label="Guest estimate" type="number" placeholder="150" onChange={v=>set('guests',v)}/><Field label="Total budget (₹)" type="number" placeholder="500000" onChange={v=>set('budget',v)}/></div></>}
 {type==='guest'&&<><Field label="Full name" placeholder="Guest name" onChange={v=>set('name',v)}/><Field label="Email address" type="email" placeholder="name@example.com" onChange={v=>set('email',v)}/><Field label="Guest group" select={['Family','Friends','Colleagues','VIP','Other']} onChange={v=>set('group',v)}/></>}
 {type==='expense'&&<><Field label="Expense name" placeholder="e.g. Floral arrangements" onChange={v=>set('title',v)}/><div className="form-row"><Field label="Category" select={['Venue','Decor','Photography','Food','Entertainment','Travel','Other']} onChange={v=>set('category',v)}/><Field label="Amount (₹)" type="number" placeholder="25000" onChange={v=>set('amount',v)}/></div></>}
 {type==='vendor'&&<><Field label="Vendor / business name" placeholder="Business name" onChange={v=>set('name',v)}/><div className="form-row"><Field label="Category" select={['Decor','Photography','Catering','Music','Beauty','Venue','Other']} onChange={v=>set('category',v)}/><Field label="Starting price (₹)" type="number" placeholder="50000" onChange={v=>set('price',v)}/></div><Field label="Location" placeholder="City" onChange={v=>set('location',v)}/></>}
 <div className="modal-actions"><button type="button" className="outline-btn" onClick={close}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save</button></div></form></div>
}
function Field({label,placeholder,type='text',select,onChange}:any){return <label className="form-field">{label}{select?<select defaultValue={select[0]} onChange={e=>onChange(e.target.value)}>{select.map((x:string)=><option key={x}>{x}</option>)}</select>:<input type={type} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/>}</label>}
export default App
