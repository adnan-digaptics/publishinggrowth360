import Link from 'next/link';
import {ArrowLeft,ArrowRight,Check} from 'lucide-react';
import {Button,ServiceIcon} from './site';
import {Toc} from './toc';
import {Marquee} from './marquee';

const pad=n=>String(n).padStart(2,'0');
const roman=['I','II','III','IV','V'];
const chapters=[['opportunity','The opportunity'],['outcomes','Outcomes'],['deliverables','What we deliver'],['process','How it works'],['faq','Questions']];

function ChapterHead({n,label}){
  return <div className="chapter-head"><span className="chapter-num">{pad(n)}</span><span className="chapter-rule"/><span className="chapter-label">{label}</span></div>;
}

/* Editorial layout for every inner service page */
export function ServiceDetail({service,detail,index,total,prev,next,process,faqs}){
  const [slug,name,summary,icon]=service;
  return <article className="svc">
    {/* ---------- Hero ---------- */}
    <section className="svc-hero">
      <span className="svc-bignum" aria-hidden="true">{pad(index+1)}</span>
      <div className="shell">
        <div className="svc-meta">
          <nav aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>
          <span>Service {pad(index+1)} <em>of</em> {pad(total)}</span>
        </div>
        <div className="svc-hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Publishing growth service</span>
            <h1>{name}</h1>
            <p className="svc-lede">{summary}</p>
            <div className="actions"><Button>Get a free consultation</Button><Button href="#deliverables" secondary>See the full scope</Button></div>
          </div>
          <aside className="glance" aria-label={name+' at a glance'}>
            <div className="glance-head">
              <span className="glance-icon"><ServiceIcon name={icon} size={22}/></span>
              <div><small>At a glance</small><strong>{name}</strong></div>
            </div>
            <ul>{detail.deliverables.slice(0,5).map(d=><li key={d}><Check size={15}/>{d}</li>)}</ul>
            <div className="glance-flow">{detail.outcomes.map(([t],i)=><span key={t}>{i>0&&<ArrowRight size={13} aria-hidden="true"/>}{t}</span>)}</div>
          </aside>
        </div>
      </div>
    </section>

    {/* ---------- Ticker ---------- */}
    <Marquee items={detail.deliverables}/>

    {/* ---------- Chapters ---------- */}
    <div className="shell svc-body">
      <aside className="svc-toc">
        <p className="mega-title">On this page</p>
        <Toc items={chapters}/>
        <div className="toc-card"><p>Have a project in mind?</p><Link href="/book-consultation">Book a consultation <ArrowRight size={14}/></Link></div>
      </aside>

      <div className="svc-main">
        <section id="opportunity" className="svc-chapter" data-reveal>
          <ChapterHead n={1} label="The opportunity"/>
          <h2>{detail.intro}</h2>
          <p className="dropcap">{detail.body}</p>
        </section>

        <section id="outcomes" className="svc-chapter">
          <ChapterHead n={2} label="Outcomes"/>
          <h2>What changes for your team.</h2>
          <div className="svc-outcomes">{detail.outcomes.map(([t,d],i)=><div key={t} data-reveal>
            <span className="roman">{roman[i]}</span><h3>{t}</h3><p>{d}</p>
          </div>)}</div>
        </section>

        <section id="deliverables" className="svc-chapter">
          <ChapterHead n={3} label="What we deliver"/>
          <h2>Everything included in the scope.</h2>
          <ol className="svc-index">{detail.deliverables.map((d,i)=><li key={d}><span>{d}</span><i aria-hidden="true"/><b>{pad(i+1)}</b></li>)}</ol>
          <p className="svc-note">Scope is tailored to your current tools, team structure and growth goals.</p>
        </section>

        <section id="process" className="svc-chapter">
          <ChapterHead n={4} label="How it works"/>
          <h2>From discovery to connected growth.</h2>
          <ol className="svc-timeline">
            <span className="svc-progress" aria-hidden="true"><span className="svc-progress-fill"/></span>
            {process.map(([t,d],i)=><li key={t} data-reveal><span className="svc-dot">{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
        </section>

        <section id="faq" className="svc-chapter">
          <ChapterHead n={5} label="Questions"/>
          <h2>Questions, answered.</h2>
          <div className="svc-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      </div>
    </div>

    {/* ---------- Previous / next service ---------- */}
    <nav className="shell svc-pager" aria-label="More services">
      <Link href={'/'+prev[0]} className="pager"><small><ArrowLeft size={14}/> Previous service</small><strong>{prev[1]}</strong></Link>
      <Link href={'/'+next[0]} className="pager pager-next"><small>Next service <ArrowRight size={14}/></small><strong>{next[1]}</strong></Link>
    </nav>
  </article>;
}
