import {Visual} from '../../components/visual';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {AlertCircle,ArrowRight,ArrowUpRight,BookOpen,CalendarDays,Check,Compass,Eye,FileText,GraduationCap,Handshake,Library,Lightbulb,LineChart,Mail,MonitorPlay,PenTool,ShieldCheck,Sparkles,Briefcase} from 'lucide-react';
import {Button,Dashboard,FeatureList,LeadForm,ServiceCard,ServiceIcon} from '../../components/site';
import {ServiceDetail} from '../../components/service-detail';
import {Marquee} from '../../components/marquee';
import {GhlForm} from '../../components/ghl-form';
import {ghlForms} from '../../components/ghl-config';
import {services,crmFeatures,process,faqs,industries,extra} from '../../components/data';

const pad=n=>String(n).padStart(2,'0');

/* Section label, numbered automatically per page (CSS counter on .chapters) */
function Label({children}){
  return <div className="chapter-head auto"><span className="chapter-num"/><span className="chapter-rule"/><span className="chapter-label">{children}</span></div>;
}

/* ---------- Reusable sections ---------- */
function ProcessSection({title='A clear path from strategy to scale.',pale=false}){
  return <section className={'section'+(pale?' pale':'')}><div className="shell">
    <div className="sectionhead" data-reveal><Label>OUR PROCESS</Label><h2>{title}</h2></div>
    <div className="four timeline">{process.map(([t,d],i)=><article key={t} data-reveal><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
  </div></section>;
}
function FaqSection({items=faqs}){
  return <section className="section shell faq"><div data-reveal><Label>COMMON QUESTIONS</Label><h2>Good questions. Clear answers.</h2><p>Need help deciding where to start?</p><Button href="/contact" secondary>Talk to us</Button></div><div>{items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>;
}
function PlatformSection(){
  return <section className="section dark"><div className="shell split">
    <div data-reveal><Label>THE CRM PLATFORM</Label><h2>One connected system behind every relationship.</h2><p>Inquiries, pipelines, campaigns and reporting share the same data, so your team always knows what happens next.</p><FeatureList items={crmFeatures.slice(0,8)}/><div className="actions"><Button href="/crm-demo">Get a CRM demo</Button><Button href="/crm-solutions" secondary>Explore CRM</Button></div></div>
    <Dashboard/>
  </div></section>;
}
function ChallengeSection({eyebrow='THE CHALLENGE',title='Common growth blockers we solve.',items}){
  return <section className="section shell"><div className="sectionhead" data-reveal><Label>{eyebrow}</Label><h2>{title}</h2></div>
    <div className="three">{items.map(([problem,solution])=><article className="challenge" key={problem} data-reveal>
      <div className="challenge-top"><AlertCircle size={18}/><h3>{problem}</h3></div>
      <div className="challenge-bottom"><ArrowRight size={16}/><p>{solution}</p></div>
    </article>)}</div>
  </section>;
}

const challenges=[
  ['Inquiries scattered across inboxes','One CRM captures every form, email and campaign response with its source.'],
  ['Slow, inconsistent follow-up','Automated, consent-based sequences keep every conversation moving.'],
  ['No view of the sales pipeline','Clear stages and dashboards show what is open, stalled and won.'],
  ['Manual data entry between tools','n8n workflows sync your CRM, forms, documents and spreadsheets.'],
  ['Campaigns that are hard to measure','Tracking from first click to signed agreement shows what works.'],
  ['Systems that do not scale','A documented setup your team can grow without starting over.']
];

const industryDetails=[
  [Library,'Book publishing houses','Coordinate author submissions, rights conversations and retail relationships.',['Author inquiry pipeline','Contract stage tracking','Partner account history']],
  [BookOpen,'Independent publishers','Run professional lead capture and follow-up with a small team.',['Automated follow-up','Simple booking flows','Lean reporting']],
  [GraduationCap,'Academic publishers','Manage institutions, librarians and long-cycle partnership opportunities.',['Institution accounts','Multi-contact deals','Renewal reminders']],
  [Briefcase,'Educational publishers','Nurture schools, distributors and district buyers through each term.',['Segmented campaigns','Distributor pipelines','Seasonal workflows']],
  [PenTool,'Authors & editorial businesses','Qualify inquiries and turn interest into booked consultations.',['Qualification forms','Calendar booking','Proposal follow-up']],
  [Handshake,'Publishing service providers','Track proposals and automate onboarding for every new client.',['Proposal tracking','Client onboarding','Service delivery updates']]
];

const values=[
  [Compass,'Industry focus','We design around how publishing teams actually work—authors, partners, institutions and readers.'],
  [Eye,'Transparency','Clear scope, documented systems and honest recommendations about what you need and what you do not.'],
  [ShieldCheck,'Responsible data','Consent-based outreach, sensible permissions and careful handling of contact data.'],
  [Lightbulb,'Practical innovation','Automation and AI where they remove real work—never technology for its own sake.']
];

const pages={
  solutions:['Solutions','Publishing growth powered by the right technology.','CRM, automation, lead generation and growth solutions built for publishing businesses.'],
  services:['Services','Make your CRM work the way you do.','End-to-end implementation and growth services for publishers.'],
  industries:['Industries','Built for every publishing model.','Flexible technology for publishing businesses, authors and editorial teams.'],
  about:['About Us','Growth technology for the publishing industry.','We help publishing businesses connect their CRM, lead generation and digital operations into a coherent growth system.'],
  contact:['Contact Us','Let’s grow your publishing business together.','Share your requirements and we can discuss the right solution.'],
  'book-consultation':['Book a Consultation','Plan your next publishing growth.','Tell us about your publishing business and the systems you want to improve.'],
  'crm-demo':['CRM Demo','See how a connected CRM could work for you.','Request a personalized walkthrough of publishing-specific CRM workflows.'],
  resources:['Resources','Practical resources for publishing teams.','Explore common questions about CRM and digital growth.'],
  'privacy-policy':['Privacy Policy','Privacy policy — draft','This page requires a business-approved privacy notice before launch.'],
  'terms-and-conditions':['Terms and Conditions','Terms and conditions — draft','This page requires business-approved terms before launch.']
};

const serviceDetails={
  'crm-solutions':{
    intro:'Replace scattered spreadsheets and disconnected inboxes with one publishing CRM.',
    body:'We structure author inquiries, institutional leads, sales conversations and client relationships around clear stages—so every follow-up has context and every opportunity has an owner.',
    outcomes:[['Capture','Centralize every inquiry from your website, email and campaigns.'],['Convert','Move qualified opportunities through a visible publishing sales pipeline.'],['Retain','Build a complete relationship history for authors, partners and accounts.']],
    deliverables:['CRM strategy and workflow mapping','Contacts, accounts and pipeline setup','Lead source and opportunity tracking','Email and SMS follow-up configuration','Team roles and permissions','Dashboards and performance reporting','Data migration planning','Training and support']
  },
  'lead-generation':{
    intro:'Build a predictable flow of relevant publishing prospects.',
    body:'We combine targeted research, campaign setup and qualification workflows to help your team spend time on the highest-value conversations—not broad, unfiltered lead lists.',
    outcomes:[['Target','Identify relevant authors, institutions, partners or service buyers.'],['Nurture','Use consent-based email, SMS and retargeting follow-ups.'],['Measure','Track source, response and conversion from inquiry to sale.']],
    deliverables:['Ideal customer profile research','Prospect and account list development','Lead magnet and landing page strategy','Outreach sequence setup','Lead scoring and qualification','CRM routing and tagging','Conversion tracking','Campaign reporting']
  },
  'gohighlevel-services':{
    intro:'Turn GoHighLevel into a connected publishing growth platform.',
    body:'We configure GoHighLevel around your team’s actual process—from the first website inquiry to pipeline updates, appointments, campaigns and account follow-up.',
    outcomes:[['Configure','Set up the CRM, account structure, pipelines and permissions.'],['Automate','Create reliable follow-up, routing and appointment workflows.'],['Scale','Use campaigns and dashboards without losing relationship context.']],
    deliverables:['Account and sub-account configuration','Publishing pipeline development','Forms and booking calendars','Email and SMS workflow automation','Conversation and campaign setup','Funnel and landing page implementation','Reputation management','Migration and ongoing support']
  },
  'n8n-services':{
    intro:'Automate publishing operations with flexible n8n workflows.',
    body:'Connect GoHighLevel, your CRM, websites, forms, spreadsheets, email, document tools and custom APIs with controlled, observable automation.',
    outcomes:[['Integrate','Connect the tools and data sources your team already uses.'],['Reduce work','Remove repetitive handoffs, copy-paste tasks and manual updates.'],['Control','Add approval steps, validation and error handling to critical workflows.']],
    deliverables:['Workflow and API discovery','Custom n8n workflow development','CRM and form integrations','Lead routing and data enrichment','Document and contract automation','Notifications and team alerts','Error handling and monitoring','Testing and technical handover']
  },
  'marketing-automation':{
    intro:'Nurture every inquiry with the right follow-up at the right time.',
    body:'Create personalized campaigns that educate prospects, qualify interest and move publishing conversations forward without repetitive manual work.',
    outcomes:[['Personalize','Segment contacts by service, role and buying stage.'],['Nurture','Deliver timed, relevant email and SMS sequences.'],['Improve','Use campaign data to refine messages and conversion paths.']],
    deliverables:['Campaign and journey mapping','Audience segmentation','Email and SMS sequences','Behavior-based triggers','Landing page integration','Consent and suppression management','A/B test planning','Campaign analytics']
  },
  'sales-funnel-development':{
    intro:'Create a clear path from first visit to consultation.',
    body:'We align landing pages, lead capture, qualification, follow-up and booking so prospects understand your value and move confidently to the next step.',
    outcomes:[['Capture','Present one clear offer and convert relevant traffic.'],['Qualify','Collect useful context before a consultation.'],['Convert','Automate follow-up and keep next steps visible.']],
    deliverables:['Offer and funnel strategy','Landing page architecture','Lead form and qualification logic','Booking and calendar setup','Follow-up sequences','CRM stage mapping','Tracking and attribution','Conversion optimization']
  },
  'business-process-automation':{
    intro:'Give your team back the hours lost to repetitive admin.',
    body:'We map how work moves through your publishing business—submissions, approvals, contracts, invoicing and reporting—then automate the steps that do not need a person.',
    outcomes:[['Map','Document current workflows and find the highest-impact automation opportunities.'],['Automate','Build reliable workflows with approvals, validation and clear ownership.'],['Monitor','Track every run with alerts and logs so nothing fails silently.']],
    deliverables:['Process discovery workshops','Workflow mapping and documentation','Approval and routing automation','Document and contract generation','Spreadsheet and database sync','Team notifications and alerts','Error handling and monitoring','Training and handover']
  },
  'digital-marketing':{
    intro:'Turn discovery into measurable publishing demand.',
    body:'We plan and run focused digital campaigns that reach the right authors, partners and buyers—then connect every response to your CRM so you can see what actually drives growth.',
    outcomes:[['Reach','Put your offer in front of relevant audiences across search, social and email.'],['Engage','Use clear messaging and landing pages that earn the next step.'],['Attribute','Connect campaign results to CRM opportunities and revenue.']],
    deliverables:['Audience and channel strategy','Campaign planning and messaging','Paid social and search setup','SEO and content planning','Email newsletter programs','Landing page optimization','Analytics and attribution setup','Monthly performance reporting']
  },
  'website-development':{
    intro:'A website that explains your value and generates inquiries.',
    body:'We design and build fast, accessible websites and landing pages for publishing businesses—structured around your services and connected directly to your CRM.',
    outcomes:[['Clarify','Structure content so visitors understand what you offer in seconds.'],['Convert','Add focused calls to action, forms and booking flows.'],['Connect','Send every inquiry straight into your CRM with its source.']],
    deliverables:['Sitemap and content structure','Responsive UI design','Next.js or CMS development','Accessibility and performance','SEO foundations','Forms and CRM integration','Analytics and conversion tracking','Launch and maintenance support']
  }
};

export function generateStaticParams(){return [...Object.keys(pages),...services.map(s=>s[0])].map(slug=>({slug}))}
export const dynamicParams=false;

export async function generateMetadata({params}){
  const {slug}=await params;
  const s=services.find(s=>s[0]===slug);
  return {title:s?.[1]||pages[slug]?.[0]||'Page not found',description:s?.[2]||pages[slug]?.[2]};
}

export default async function Page({params}){
  const {slug}=await params;
  const s=services.find(s=>s[0]===slug);
  const p=pages[slug];
  if(!s&&!p)notFound();
  const form=['contact','book-consultation','crm-demo'].includes(slug);
  const legal=['privacy-policy','terms-and-conditions'].includes(slug);
  const detail=slug&&serviceDetails[slug];

  if(s&&detail){
    const i=services.indexOf(s),n=services.length;
    return <>
      <ServiceDetail service={s} detail={detail} index={i} total={n} prev={services[(i-1+n)%n]} next={services[(i+1)%n]} process={process} faqs={faqs.slice(1,6)}/>
      <section className="section finalcta"><div className="shell" data-reveal><span className="eyebrow">YOUR NEXT STEP</span><h2>Ready to grow your publishing business?</h2><p>Tell us where you are today and we’ll map the right {s[1]} setup for your team.</p><Button>Get a free consultation</Button></div></section>
    </>;
  }

  const heroImage={about:['collaborative-team','Colleagues collaborating around laptops in a modern office'],resources:['book-reader','A stack of books against a soft neutral background'],solutions:['analytics-dashboard','Laptop displaying analytics in a workspace'],services:['crm-analytics','CRM analytics on a laptop screen'],industries:['library-books','Wall of books in a traditional library']}[slug];

  return <div className={'chapters'+(form?' form-page':'')+(legal?' legal-page':'')}>
    <section className="innerhero">
      <div className="shell">
        <div className="svc-meta">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{p[0]}</span></nav>
          <span>PublishingGrowth360 <em>·</em> {p[0]}</span>
        </div>
        <div className="split inner-grid">
          <div className="hero-copy">
            <span className="eyebrow">{p[0]}</span>
            <h1>{p[1]}</h1>
            <p className="svc-lede">{p[2]}</p>
            {!form&&!legal&&<div className="actions"><Button>Get a free consultation</Button><Button href="/services" secondary>Explore services</Button></div>}
            {form&&<ul className="form-promise">{['No-obligation conversation','Publishing-specific advice','Clear next steps'].map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul>}
          </div>
          {form?(ghlForms[slug]?<GhlForm form={slug}/>:<LeadForm kind={slug}/>):heroImage?<Visual name={slug+'-hero'} image={heroImage[0]} alt={heroImage[1]} priority/>:null}
        </div>
      </div>
    </section>

    {!legal&&<Marquee items={slug==='industries'?industries.map(([t])=>t):form?['Personalized recommendations','Publishing-specific workflows','Clear next steps','No-obligation consultation']:extra}/>}


    {/* ---------- Solutions ---------- */}
    {slug==='solutions'&&<>
      <ChallengeSection items={challenges}/>
      <section className="section pale"><div className="shell"><div className="sectionhead" data-reveal><Label>OUR SOLUTIONS</Label><h2>Every piece of your growth engine.</h2><p>Use one solution or connect them all into a single growth system.</p></div><div className="three">{services.map(x=><ServiceCard key={x[0]} service={x}/>)}</div></div></section>
      <PlatformSection/>
      <section className="section shell"><div className="sectionhead" data-reveal><Label>WHO WE SERVE</Label><h2>Built for the publishing industry.</h2></div><div className="three">{industries.map(([t,d])=><article className="industry" key={t} data-reveal><BookOpen size={22}/><h3>{t}</h3><p>{d}</p></article>)}</div><div className="actions center"><Button href="/industries" secondary>Explore industries</Button></div></section>
      <ProcessSection pale/>
      <FaqSection/>
    </>}

    {/* ---------- Services ---------- */}
    {slug==='services'&&<>
      <section className="section shell"><div className="sectionhead" data-reveal><Label>CORE SERVICES</Label><h2>Complete CRM & growth services.</h2><p>Strategy, implementation and ongoing support from one team that understands publishing.</p></div><div className="three">{services.map(x=><ServiceCard key={x[0]} service={x}/>)}</div></section>
      <section className="section pale"><div className="shell split">
        <div data-reveal><Label>MORE CAPABILITIES</Label><h2>Digital services, connected by design.</h2><p>Every service plugs into the same CRM, so campaigns, websites and automations share one source of truth.</p><Button href="/book-consultation">Discuss your project</Button></div>
        <div className="whitepanel" data-reveal><FeatureList items={extra}/></div>
      </div></section>
      <section className="section shell"><div className="sectionhead" data-reveal><Label>WAYS TO WORK TOGETHER</Label><h2>Engagements that fit where you are.</h2></div><div className="three">{[[Sparkles,'Setup & launch','A fixed-scope project to design, build and launch your CRM, funnels or automations.',['Discovery and planning','Build and configuration','Training and handover']],[LineChart,'Growth partnership','Ongoing campaigns, optimization and reporting as an extension of your team.',['Monthly priorities','Campaign management','Performance reviews']],[ShieldCheck,'Support & maintenance','Keep your systems healthy, secure and up to date as your business changes.',['Workflow monitoring','Updates and fixes','Priority assistance']]].map(([Icon,t,d,items])=><article className="plan" key={t} data-reveal><span className="iconbox"><Icon size={22}/></span><h3>{t}</h3><p>{d}</p><ul>{items.map(i=><li key={i}>{i}</li>)}</ul><Link className="learn" href="/book-consultation">Talk to us <ArrowRight size={16}/></Link></article>)}</div></section>
      <PlatformSection/>
      <ProcessSection/>
      <FaqSection/>
    </>}

    {/* ---------- Industries ---------- */}
    {slug==='industries'&&<>
      <section className="section shell"><div className="sectionhead" data-reveal><Label>WHO WE SERVE</Label><h2>Solutions shaped around your publishing model.</h2><p>Every publisher sells differently. We configure pipelines, campaigns and automations around yours.</p></div>
        <div className="three">{industryDetails.map(([Icon,t,d,uses])=><article className="plan" key={t} data-reveal><span className="iconbox"><Icon size={22}/></span><h3>{t}</h3><p>{d}</p><ul>{uses.map(u=><li key={u}>{u}</li>)}</ul></article>)}</div>
      </section>
      <section className="section pale"><div className="shell split">
        <Visual name="open-book" image="library-books" alt="Wall of books in a traditional library"/>
        <div data-reveal><Label>WHY IT MATTERS</Label><h2>Publishing relationships are long, complex and valuable.</h2><p>Authors, institutions, distributors and partners each follow a different path. Generic CRM setups lose that context—ours keep it.</p><FeatureList items={['Pipelines per audience','Contract and rights stages','Long-cycle follow-up','Partner account history','Consent-based outreach','Clear reporting']}/><Button href="/book-consultation">Plan your setup</Button></div>
      </div></section>
      <ChallengeSection eyebrow="COMMON CHALLENGES" title="What publishers tell us slows them down." items={challenges}/>
      <PlatformSection/>
      <ProcessSection/>
      <FaqSection/>
    </>}

    {/* ---------- About ---------- */}
    {slug==='about'&&<>
      <section className="section shell split">
        <div data-reveal><Label>OUR MISSION</Label><h2>Help publishers spend less time on admin and more on relationships.</h2><p>Publishing runs on relationships—with authors, readers, institutions and partners. Too often those relationships live in scattered inboxes and spreadsheets.</p><p>PublishingGrowth360 brings CRM, lead generation and automation together into one coherent system, designed specifically for how publishing businesses work.</p></div>
        <div className="quote" data-reveal><BookOpen size={28}/><blockquote>Technology should make good relationships easier to build and harder to lose.</blockquote><span>Our guiding principle</span></div>
      </section>
      <section className="section pale"><div className="shell"><div className="sectionhead" data-reveal><Label>OUR VALUES</Label><h2>What guides our work.</h2></div><div className="four">{values.map(([Icon,t,d])=><div className="value" key={t} data-reveal><Icon size={22}/><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
      <ProcessSection title="How we work with you."/>
      <section className="section shell split"><Visual name="about-growth" image="editorial-books" alt="A stack of books with blue and neutral covers"/><div data-reveal><Label>WHY CHOOSE US</Label><h2>Your growth partner in publishing.</h2><p>We combine industry understanding with hands-on technical delivery—from strategy to the last workflow.</p><FeatureList items={['Industry-focused solutions','Scalable technology','Dedicated support','Connected CRM workflows','Documented systems','Consent-first outreach']}/><Button>Let's grow together</Button></div></section>
      <section className="section pale"><div className="shell"><div className="sectionhead" data-reveal><Label>WHAT WE DO</Label><h2>Complete CRM & growth solutions.</h2></div><div className="three">{services.slice(0,6).map(x=><ServiceCard key={x[0]} service={x}/>)}</div></div></section>
      <FaqSection/>
    </>}

    {/* ---------- Legal ---------- */}
    {['privacy-policy','terms-and-conditions'].includes(slug)&&<section className="section shell"><div className="legal">
      <div className="legal-notice"><AlertCircle size={20}/><div><h3>This document is being finalized</h3><p>The {slug==='privacy-policy'?'privacy policy':'terms and conditions'} will be published here once approved. If you have a question in the meantime, please contact us.</p></div></div>
      <div className="actions"><Button href="/contact">Contact us</Button><Button href="/" secondary>Back to home</Button></div>
      <p className="legal-meta"><Mail size={15}/> Questions about your data or our terms can be sent through the contact form.</p>
    </div></section>}

    {/* ---------- Resources ---------- */}
    {slug==='resources'&&<>
      <section className="section pale"><div className="shell">
        <div className="contents-head"><div><Label>GUIDES BY TOPIC</Label><h2>Find the right starting point.</h2></div><p>Each topic links to a detailed guide on how we approach it for publishing businesses.</p></div>
        <ol className="contents">{services.map(([u,name,desc,icon],i)=><li key={u} data-reveal><Link href={'/'+u}>
          <span className="c-num">{pad(i+1)}</span><span className="c-icon"><ServiceIcon name={icon} size={20}/></span><span className="c-name">{name}</span><span className="c-desc">{desc}</span><span className="c-arrow"><ArrowUpRight size={20}/></span>
        </Link></li>)}</ol>
      </div></section>
      <section className="section shell split">
        <Visual name="playbook" alt="The Publisher’s CRM Playbook, an illustrated guide to growth and automation"/>
        <div data-reveal><Label>CRM CHECKLIST</Label><h2>The publisher’s CRM checklist.</h2><p>Four steps to review before you choose or rebuild a CRM.</p>
          <ol className="checklist">{[['Map your contacts','Authors, partners, institutions and readers—and how each one reaches you.'],['Define lead stages','Agree what “new”, “qualified” and “proposal” mean for your team.'],['Set up consent-based follow-up','Decide who gets which message, when, and how they can opt out.'],['Review reporting','Choose the few numbers that show whether the pipeline is healthy.']].map(([t,d],i)=><li key={t}><span>{pad(i+1)}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
          <Button href="/crm-solutions">Explore the CRM guide</Button>
        </div>
      </section>
      <section className="section pale"><div className="shell">
        <div className="contents-head"><div><Label>FEATURED TOPICS</Label><h2>Popular topics & guides.</h2></div><p>Practical starting points for the most common growth questions we hear from publishers.</p></div>
        <div className="resource-grid">{[['article-crm','crm-analytics','CRM','How CRM can transform your publishing business','Why a single pipeline changes how author and partner relationships are managed.','crm-solutions'],['article-leads','collaborative-team','Lead generation','Lead generation strategies for publishers','How to reach relevant prospects and qualify interest before the first call.','lead-generation'],['article-auto','automation-analytics','Automation','A beginner’s guide to marketing automation','Where automated follow-up helps—and where a person should stay in the loop.','marketing-automation']].map(([name,image,tag,t,d,u])=><Link href={'/'+u} className="resource-card" key={name} data-reveal>
          <Visual name={name} image={image} alt=""/><div><span className="tile-tag">{tag}</span><h3>{t}</h3><p>{d}</p><span className="tile-link">Explore topic <ArrowRight size={15}/></span></div>
        </Link>)}</div>
      </div></section>
      <FaqSection/>
    </>}

    {/* ---------- Contact & booking forms ---------- */}
    {slug==='contact'&&<section className="section shell"><div className="sectionhead" data-reveal><Label>OTHER WAYS TO CONNECT</Label><h2>Choose the conversation that fits.</h2></div>
      <div className="three">{[[CalendarDays,'Book a consultation','Talk through your goals, current tools and the right first step.','/book-consultation'],[MonitorPlay,'Request a CRM demo','See a walkthrough of publishing-specific CRM workflows.','/crm-demo'],[FileText,'Request a proposal','Share your project scope and we’ll recommend an approach.','/contact#main']].map(([Icon,t,d,u])=><article className="plan" key={t} data-reveal><span className="iconbox"><Icon size={22}/></span><h3>{t}</h3><p>{d}</p><Link className="learn" href={u}>Get started <ArrowRight size={16}/></Link></article>)}</div>
    </section>}
    {form&&slug!=='contact'&&<section className="section shell"><div className="sectionhead" data-reveal><Label>WHAT HAPPENS NEXT</Label><h2>A simple, three-step start.</h2></div>
      <div className="three timeline">{[['Share your needs','Tell us about your publishing business and the systems you use today.'],['Discuss your goals','We explore what is working, what is not, and where to focus first.'],['Get a clear plan','You receive recommendations and practical next steps.']].map(([t,d],i)=><article key={t} data-reveal><span>{pad(i+1)}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>}
    {form&&<section className="section pale"><div className="shell split">
      <Visual name={slug==='contact'?'about-hero':'consult-office'} image={slug==='contact'?'collaborative-team':'laptop-consultation'} alt={slug==='contact'?'Colleagues collaborating in a bright modern office':'A colleague interacting with a laptop at a workspace'}/>
      <div data-reveal><Label>WHY TALK TO US</Label><h2>Ready to discuss your growth goals?</h2><p>Every conversation is focused on your publishing model, your tools and your team.</p><FeatureList items={['Personalized recommendations','Publishing-specific workflows','Clear next steps','No-obligation consultation']}/></div>
    </div></section>}
    {form&&<FaqSection/>}

    {!legal&&<section className="section finalcta"><div className="shell" data-reveal><span className="eyebrow">YOUR NEXT STEP</span><h2>Ready to grow your publishing business?</h2><p>Build a smarter, more connected publishing journey.</p><Button>Get a free consultation</Button></div></section>}
  </div>;
}
