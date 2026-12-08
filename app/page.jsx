import {Visual} from '../components/visual';
import {Marquee} from '../components/marquee';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,BookOpen,Check,Workflow,Target,Layers,Users,Zap,Mail,Monitor,Settings,FileText,Database,Send} from 'lucide-react';
import {Button,Dashboard,FeatureList,ServiceIcon} from '../components/site';
import {services,crmFeatures,leadFeatures,ghlFeatures,extra,industries,process,faqs} from '../components/data';

const pad=n=>String(n).padStart(2,'0');

const manifesto='We help publishing businesses replace scattered inboxes, spreadsheets and disconnected tools with one connected growth system—so every author, partner and reader relationship gets the attention it deserves.';
const pillars=[[Workflow,'Smarter operations','Connected, reliable workflows instead of manual handoffs.'],[Target,'Automated lead management','Every inquiry captured, qualified and routed.'],[Users,'Better relationships','Full context on every author, partner and account.'],[Layers,'Scalable systems','Infrastructure that grows with your team.']];

export default function Home(){return <>
  {/* ---------- Hero ---------- */}
  <section className="hero home-hero">
    <div className="shell masthead" aria-hidden="true">
      <span>Vol. 01</span><span className="masthead-title">The Publisher’s Growth Edition</span><span>CRM · Automation · Lead generation</span>
    </div>
    <div className="shell split hero-grid">
      <div className="hero-copy">
        <span className="eyebrow">Growth systems for publishers</span>
        <h1>Scale your publishing business with <em>smarter CRM.</em></h1>
        <p>Generate qualified leads, automate operations and manage author relationships with CRM, GoHighLevel and n8n systems built for publishing businesses.</p>
        <div className="actions"><Button>Get a free consultation</Button><Button href="#contents" secondary>Explore our solutions</Button></div>
        <div className="micro">{['Industry-focused strategy','Connected technology','CRM-first growth'].map(x=><span key={x}><Check size={16}/>{x}</span>)}</div>
      </div>
      <div className="hero-stage">
        <Visual name="home-hero" image="editorial-workspace" alt="Modern workspace with laptop analytics, a desk lamp and a small plant" priority/>
        <div className="stage-card stage-pipeline" aria-hidden="true">
          <small>Publishing pipeline · illustrative</small>
          <div className="stage-steps"><span>New inquiry</span><ArrowRight size={12}/><span>Qualified</span><ArrowRight size={12}/><span className="on">Consultation</span></div>
        </div>
        <div className="stage-card stage-auto" aria-hidden="true">
          <span className="stage-icon"><Zap size={16}/></span><div><b>Follow-up sent</b><small>Automation preview</small></div><Check size={16}/>
        </div>
        <span className="stage-seal" aria-hidden="true"><BookOpen size={18}/><svg className="seal-ring" viewBox="0 0 100 100"><defs><path id="seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text><textPath href="#seal">BUILT FOR PUBLISHERS · CRM FIRST · </textPath></text></svg></span>
      </div>
    </div>
    <div className="shell hero-bottom"><span>BUILT AROUND YOUR BUSINESS</span>{['Publishing houses','Independent publishers','Editorial businesses','Publishing service providers'].map(x=><span key={x}><BookOpen size={17}/>{x}</span>)}</div>
  </section>

  {/* ---------- Ticker ---------- */}
  <Marquee items={extra}/>

  {/* ---------- Manifesto ---------- */}
  <section className="section shell manifesto-wrap">
    <div className="chapter-head"><span className="chapter-num">01</span><span className="chapter-rule"/><span className="chapter-label">Our purpose</span></div>
    <p className="manifesto">{manifesto.split(' ').map((w,i)=><span className="mw" key={i}>{w} </span>)}</p>
    <div className="pillars">{pillars.map(([Icon,t,d])=><div key={t} data-reveal><Icon size={20}/><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>

  {/* ---------- Contents (services index) ---------- */}
  <section id="contents" className="section pale">
    <div className="shell">
      <div className="contents-head">
        <div><div className="chapter-head"><span className="chapter-num">02</span><span className="chapter-rule"/><span className="chapter-label">Our services</span></div><h2>Every service your growth engine needs.</h2></div>
        <p>Nine connected services. Start with one, or combine them into a single system that moves every inquiry to the next opportunity.</p>
      </div>
      <ol className="contents">{services.map(([slug,name,desc,icon],i)=><li key={slug} data-reveal>
        <Link href={'/'+slug}>
          <span className="c-num">{pad(i+1)}</span>
          <span className="c-icon"><ServiceIcon name={icon} size={20}/></span>
          <span className="c-name">{name}</span>
          <span className="c-desc">{desc}</span>
          <span className="c-arrow"><ArrowUpRight size={20}/></span>
        </Link>
      </li>)}</ol>
    </div>
  </section>

  {/* ---------- Platform ---------- */}
  <section className="section dark">
    <div className="shell split">
      <div data-reveal>
        <div className="chapter-head on-dark"><span className="chapter-num">03</span><span className="chapter-rule"/><span className="chapter-label">The CRM platform</span></div>
        <h2>One powerful CRM. Everything your publishing business needs.</h2>
        <p>Manage leads, automate follow-ups, streamline pipelines and build stronger relationships from one centralized platform.</p>
        <FeatureList items={crmFeatures.slice(0,8)}/>
        <div className="actions"><Button href="/crm-demo">Get a CRM demo</Button><Button href="/crm-solutions" secondary>Explore CRM</Button></div>
      </div>
      <Dashboard/>
    </div>
  </section>

  {/* ---------- Capabilities bento ---------- */}
  <section className="section shell">
    <div className="contents-head">
      <div><div className="chapter-head"><span className="chapter-num">04</span><span className="chapter-rule"/><span className="chapter-label">Capabilities</span></div><h2>Connected by design.</h2></div>
      <p>Each capability plugs into the same CRM, so campaigns, websites and automations share one source of truth.</p>
    </div>
    <div className="bento">
      <Link href="/lead-generation" className="tile tile-lead" data-reveal>
        <Visual name="books" image="book-reader" alt="A stack of books against a soft neutral background"/>
        <div className="tile-body"><span className="tile-tag">Lead generation</span><h3>Turn more prospects into loyal customers.</h3><FeatureList items={leadFeatures.slice(0,4)}/><span className="tile-link">Explore lead generation <ArrowRight size={15}/></span></div>
      </Link>
      <Link href="/gohighlevel-services" className="tile tile-ghl" data-reveal>
        <span className="tile-tag"><Settings size={14}/> GoHighLevel</span><h3>Make your CRM work the way you do.</h3>
        <div className="chips">{ghlFeatures.slice(0,7).map(f=><span key={f}>{f}</span>)}</div>
        <span className="tile-link">Explore GoHighLevel <ArrowRight size={15}/></span>
      </Link>
      <Link href="/n8n-services" className="tile tile-n8n" data-reveal>
        <span className="tile-tag"><Workflow size={14}/> n8n automation</span><h3>Your tools, finally talking to each other.</h3>
        <div className="flow" aria-hidden="true">{[[FileText,'Form'],[Workflow,'n8n'],[Database,'CRM'],[Send,'Email']].map(([I,l],i)=><span key={l} className="node" style={{'--d':i}}><I size={16}/>{l}</span>)}</div>
        <span className="tile-link">Explore n8n <ArrowRight size={15}/></span>
      </Link>
      <Link href="/marketing-automation" className="tile tile-mail" data-reveal>
        <span className="tile-tag"><Mail size={14}/> Marketing automation</span><h3>The right follow-up at the right time.</h3>
        <ol className="sequence" aria-hidden="true">{[['Day 0','Welcome & resources'],['Day 3','Publishing guide'],['Day 7','Book a consultation']].map(([d,t])=><li key={d}><b>{d}</b><span>{t}</span></li>)}</ol>
        <span className="tile-link">Explore automation <ArrowRight size={15}/></span>
      </Link>
      <Link href="/website-development" className="tile tile-web" data-reveal>
        <span className="tile-tag"><Monitor size={14}/> Website development</span><h3>Websites that turn interest into inquiries.</h3>
        <div className="chips">{['Fast','Accessible','SEO-ready','CRM-connected'].map(f=><span key={f}>{f}</span>)}</div>
        <span className="tile-link">Explore websites <ArrowRight size={15}/></span>
      </Link>
    </div>
  </section>

  <Marquee variant="light" reverse speed={50} items={industries.map(([t])=>t)}/>

  {/* ---------- Industries ---------- */}
  <section id="industries" className="section pale">
    <div className="shell industry-layout">
      <Visual name="open-book" image="library-books" alt="Wall of books in a traditional library"/>
      <div>
        <div className="chapter-head"><span className="chapter-num">05</span><span className="chapter-rule"/><span className="chapter-label">Industry expertise</span></div>
        <h2 className="ind-title">Built for every publishing model.</h2>
        <ul className="ind-list">{industries.map(([t,d],i)=><li key={t} data-reveal><span>{pad(i+1)}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
        <Link className="learn ind-more" href="/industries">Explore industries <ArrowRight size={16}/></Link>
      </div>
    </div>
  </section>

  {/* ---------- Process ---------- */}
  <section className="section shell">
    <div className="contents-head">
      <div><div className="chapter-head"><span className="chapter-num">06</span><span className="chapter-rule"/><span className="chapter-label">Our process</span></div><h2>A clear path from strategy to scale.</h2></div>
      <p>A simple, transparent engagement—from understanding your business to optimizing what we build together.</p>
    </div>
    <div className="four timeline">{process.map(([t,d],i)=><article key={t} data-reveal><span>{pad(i+1)}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
  </section>

  {/* ---------- Principle ---------- */}
  <section className="section dark principle">
    <div className="shell split">
      <figure data-reveal>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>Technology should make good relationships easier to build—and harder to lose.</blockquote>
        <figcaption>The principle behind every system we build</figcaption>
      </figure>
      <div data-reveal>
        <div className="chapter-head on-dark"><span className="chapter-num">07</span><span className="chapter-rule"/><span className="chapter-label">Why PublishingGrowth360</span></div>
        <h2>Growth infrastructure, not disconnected tools.</h2>
        <FeatureList items={['Publishing industry-focused solutions','All-in-one CRM systems','Smart automation','Lead generation expertise','Customized business strategies','Dedicated technical support']}/>
        <Button href="/about">Meet our approach</Button>
      </div>
    </div>
  </section>

  {/* ---------- FAQ ---------- */}
  <section className="section shell faq">
    <div data-reveal><div className="chapter-head"><span className="chapter-num">08</span><span className="chapter-rule"/><span className="chapter-label">Common questions</span></div><h2>Good questions. Clear answers.</h2><p>Need help deciding where to start?</p><Button href="/contact" secondary>Talk to us</Button></div>
    <div>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>

  {/* ---------- CTA ---------- */}
  <section className="section finalcta"><div className="shell" data-reveal><span className="eyebrow">YOUR NEXT STEP</span><h2>Ready to grow your publishing business?</h2><p>Build a smarter system to manage leads, automate operations and scale.</p><Button>Book your free strategy call</Button></div></section>
</>}
