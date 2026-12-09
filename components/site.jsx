'use client';
import {BrandMark} from './brand';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';


import {ArrowUpRight,ArrowRight,BookOpen,Menu,X,Layers,Target,Zap,Filter,Workflow,Megaphone,Settings,Monitor,Check,BarChart3,Users,CalendarDays,Mail,ChevronDown} from 'lucide-react';
import {services} from './data';
const icons={Layers,Target,Zap,Filter,Workflow,Megaphone,Settings,Monitor};
export function ServiceIcon({name,size=22}){const Icon=icons[name]||Layers;return <Icon size={size}/>}
export function Logo(){return <Link className="logo" href="/" aria-label="PublishingGrowth360 home"><BrandMark/><span className="wordmark"><span className="wm-main">Publishing<em>Growth</em></span><span className="wm-num">360</span></span></Link>}
const nav=[['Home','/'],['About Us','/about'],['Solutions','/solutions'],['Services','/services'],['Industries','/industries'],['Resources','/resources'],['Contact','/contact']];
/* Services mega menu: grouped inner service pages */
const serviceGroups=[
  ['CRM & Platforms',[['crm-solutions','One pipeline for every author and partner'],['gohighlevel-services','Setup, workflows, calendars and funnels'],['n8n-services','Custom API-led workflow automation']]],
  ['Growth & Marketing',[['lead-generation','Targeted B2B publishing prospects'],['marketing-automation','Personalized email and SMS nurture'],['digital-marketing','Campaigns that create measurable demand']]],
  ['Conversion & Operations',[['sales-funnel-development','From first visit to booked consultation'],['website-development','Fast websites that generate inquiries'],['business-process-automation','Remove repetitive admin work']]]
];
const serviceSlugs=services.map(s=>s[0]);

function MegaMenu({path,onNavigate}){
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  const active=path==='/services'||serviceSlugs.includes(path.slice(1));
  useEffect(()=>{setOpen(false)},[path]);
  useEffect(()=>{
    if(!open)return;
    const onKey=e=>{if(e.key==='Escape'){setOpen(false);ref.current?.querySelector('button')?.focus()}};
    const onClick=e=>{if(!ref.current?.contains(e.target))setOpen(false)};
    document.addEventListener('keydown',onKey);document.addEventListener('mousedown',onClick);
    return ()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('mousedown',onClick)};
  },[open]);
  const go=()=>{setOpen(false);onNavigate()};
  return <div className={'navitem'+(open?' open':'')} ref={ref}
    onMouseEnter={()=>window.matchMedia('(min-width: 1001px)').matches&&setOpen(true)}
    onMouseLeave={()=>window.matchMedia('(min-width: 1001px)').matches&&setOpen(false)}>
    <button type="button" className="navtrigger" aria-expanded={open} aria-controls="services-menu" data-active={active||undefined} onClick={()=>setOpen(!open)}>Services <ChevronDown size={15}/></button>
    <div className="megamenu" id="services-menu">
      <div className="mega-inner">
        <div className="mega-groups">{serviceGroups.map(([title,items])=><div key={title} className="mega-group">
          <p className="mega-title">{title}</p>
          {items.map(([slug,tag])=>{const s=services.find(x=>x[0]===slug);const Icon=icons[s[3]]||Layers;return <Link key={slug} href={'/'+slug} className="mega-link" aria-current={path==='/'+slug?'page':undefined} onClick={go}>
            <span className="mega-icon"><Icon size={18}/></span><span><strong>{s[1]}</strong><small>{tag}</small></span>
          </Link>})}
        </div>)}</div>
        <aside className="mega-aside">
          <p className="mega-title">Not sure where to start?</p>
          <h3>Get a free growth consultation.</h3>
          <p>We’ll review your current tools and recommend the right mix of services.</p>
          <Link className="btn primary" href="/book-consultation" onClick={go}>Book a consultation <ArrowUpRight size={16}/></Link>
          <Link className="mega-all" href="/services" onClick={go}>View all services <ArrowRight size={15}/></Link>
        </aside>
      </div>
    </div>
  </div>;
}

export function Header(){const [open,setOpen]=useState(false);const path=usePathname();useEffect(()=>{setOpen(false)},[path]);return <header className="header"><div className="shell nav"><Logo/><button className="mobile" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav aria-label="Main navigation" className={open?'navlinks open':'navlinks'}>{nav.map(([name,url])=>name==='Services'?<MegaMenu key={name} path={path} onNavigate={()=>setOpen(false)}/>:<Link key={name} href={url} aria-current={path===url?'page':undefined} onClick={()=>setOpen(false)}>{name}</Link>)}<Link className="btn primary navcta" href="/book-consultation">Free consultation <ArrowUpRight size={16}/></Link></nav></div></header>}
export function Footer(){return <footer><div className="shell footergrid"><div><Logo/><p>Connected CRM and digital growth systems built for the publishing industry.</p></div>{[['Solutions',['CRM Solutions','Lead Generation','GoHighLevel Services','n8n Services','Marketing Automation']],['Company',['About','Resources','Contact','Book Consultation']],['Legal',['Privacy Policy','Terms and Conditions']]].map(([title,links])=><div key={title}><h3>{title}</h3>{links.map(t=><Link key={t} href={'/'+(t==='n8n Services'?'n8n-services':t.toLowerCase().replaceAll(' ','-'))}>{t}</Link>)}</div>)}</div><div className="shell copyright">© {new Date().getFullYear()} PublishingGrowth360. All rights reserved.</div></footer>}
export function Button({href='/book-consultation',children,secondary=false}){return <Link className={'btn '+(secondary?'secondary':'primary')} href={href}>{children}<ArrowUpRight size={17}/></Link>}
export function ServiceCard({service:s}){const Icon=icons[s[3]]||Layers;return <Link data-reveal className="servicecard" href={'/'+s[0]}><span className="iconbox"><Icon size={24}/></span><h3>{s[1]}</h3><p>{s[2]}</p><span className="learn">Explore solution <ArrowRight size={16}/></span></Link>}
export function Dashboard(){return <div className="dashwrap"><div className="dashboard"><div className="dashbar"><span><span className="tinylogo">P</span> Publishing CRM</span><span className="demo">Illustrative demo</span></div><div className="dashbody"><aside><span><Layers/> Overview</span><span><Users/> Contacts</span><span><Target/> Pipeline</span><span><CalendarDays/> Calendar</span><span><Mail/> Campaigns</span></aside><div className="dashcontent"><div className="dashheading"><div><small>WORKSPACE / OVERVIEW</small><h3>Growth overview</h3></div><span className="status">● Demo data</span></div><div className="metrics">{[['Open inquiries','24'],['Consultations','08'],['Active deals','12']].map(([t,v])=><div key={t}><small>{t}</small><strong>{v}</strong></div>)}</div><div className="chart"><div><b>Inquiry activity</b><small>Sample trend</small></div><svg viewBox="0 0 330 100" role="img" aria-label="Illustrative upward inquiry trend"><defs><linearGradient id="fill" x2="0" y2="1"><stop stopColor="#1d3a6b" stopOpacity=".25"/><stop offset="1" stopColor="#1d3a6b" stopOpacity="0"/></linearGradient></defs>{[15,40,65,90].map(y=><path key={y} d={`M0 ${y}H330`} stroke="#eceef2"/>)}<path d="M0 85 Q25 70 45 76 T95 52 T145 61 T195 34 T245 42 T290 17 L330 8 V100 H0Z" fill="url(#fill)"/><path d="M0 85 Q25 70 45 76 T95 52 T145 61 T195 34 T245 42 T290 17 L330 8" stroke="#1d3a6b" strokeWidth="3" fill="none"/></svg></div><div className="pipeline"><b>Publishing pipeline</b><div>{['New inquiry','Qualified','Proposal'].map((x,i)=><section key={x}><small>{x}</small><span>{['Author inquiry','Editorial services','Book partnership'][i]}</span></section>)}</div></div></div></div></div><div className="float-card"><span className="iconbox"><Zap size={19}/></span><div><b>Follow-up workflow</b><small>Automation preview</small></div><Check size={18}/></div></div>}
export function FeatureList({items}){return <div className="featurelist">{items.map(x=><div key={x}><Check size={17}/><span>{x}</span></div>)}</div>}
export function LeadForm({kind='consultation'}){const [state,setState]=useState('');const [busy,setBusy]=useState(false);const endpoint=process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT;async function submit(e){e.preventDefault();if(!endpoint)return;setBusy(true);setState('');try{const data=Object.fromEntries(new FormData(e.currentTarget));const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,kind})});if(!res.ok)throw Error();setState('Thank you. Your inquiry has been received.');e.target.reset()}catch{setState('Your inquiry could not be sent. Please try again later.')}finally{setBusy(false)}}return <form className="leadform" onSubmit={submit}><label>Full name<input name="name" required maxLength={100} autoComplete="name"/></label><label>Business email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label><label>Company<input name="company" required maxLength={150} autoComplete="organization"/></label>{kind==='book-consultation'&&<label>Service you're interested in<span className="selectwrap"><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s[0]} value={s[1]}>{s[1]}</option>)}<option value="Not sure yet">Not sure yet</option></select><ChevronDown size={18}/></span></label>}<label>What can we help with?<textarea name="message" required maxLength={2000} rows={4}/></label><label className="consent"><input type="checkbox" name="consent" required/> I agree to be contacted about this inquiry.</label><button className="btn primary" disabled={busy||!endpoint}>{busy?'Sending…':'Submit inquiry'} <ArrowRight size={17}/></button><p role="status">{state||(!endpoint?'Online form submissions are not set up yet.': '')}</p></form>}
