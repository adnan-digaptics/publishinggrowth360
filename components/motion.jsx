'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger,SplitText);

/* Site-wide motion system. Runs again on every route change; everything it
   creates lives in one gsap.context and is reverted on cleanup. */
export function Motion(){
  const path=usePathname();

  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const q=sel=>gsap.utils.toArray(sel);
    const cleanups=[];
    const on=(el,type,fn,opts)=>{el.addEventListener(type,fn,opts);cleanups.push(()=>el.removeEventListener(type,fn,opts))};

    const ctx=gsap.context(()=>{
      /* ---------- Header: shadow when scrolled, hide on scroll down ---------- */
      const header=document.querySelector('.header');
      if(header){
        ScrollTrigger.create({start:0,end:'max',onUpdate:self=>{
          const y=self.scroll();
          header.classList.toggle('is-scrolled',y>8);
          const menuOpen=header.querySelector('.navitem.open,.navlinks.open');
          header.classList.toggle('is-hidden',!reduce&&!menuOpen&&self.direction===1&&y>420);
        }});
      }

      /* ---------- Marquees ---------- */
      q('[data-marquee]').forEach(m=>{
        const track=m.querySelector('.marquee-track');
        const rev=m.dataset.reverse==='true';
        if(!track)return;
        const tween=gsap.fromTo(track,{xPercent:rev?-50:0},{xPercent:rev?0:-50,duration:(+m.dataset.speed||40)*(reduce?1.6:1),ease:'none',repeat:-1});
        let dir=1,hover=false;
        ScrollTrigger.create({trigger:m,start:'top bottom',end:'bottom top',onUpdate:self=>{
          if(hover)return;
          dir=self.direction;
          const boost=gsap.utils.clamp(1,5,1+Math.abs(self.getVelocity())/700);
          gsap.to(tween,{timeScale:boost*dir,duration:.25,overwrite:true,onComplete:()=>gsap.to(tween,{timeScale:dir,duration:1.4,ease:'power2.out'})});
        }});
        on(m,'mouseenter',()=>{hover=true;gsap.to(tween,{timeScale:0,duration:.8,overwrite:true})});
        on(m,'mouseleave',()=>{hover=false;gsap.to(tween,{timeScale:dir,duration:.8,overwrite:true})});
      });

      /* ---------- Seal text: slow continuous spin (speeds up a little on hover) ---------- */
      q('.seal-ring').forEach(ring=>{
        const spin=gsap.to(ring,{rotation:360,duration:reduce?40:24,ease:'none',repeat:-1,transformOrigin:'50% 50%'});
        const seal=ring.closest('.stage-seal');
        if(!seal)return;
        on(seal,'mouseenter',()=>gsap.to(spin,{timeScale:3,duration:.6}));
        on(seal,'mouseleave',()=>gsap.to(spin,{timeScale:1,duration:1.2}));
      });

      /* ---------- Page entrance ---------- */
      gsap.from('main',{opacity:0,duration:.6,ease:'power2.out'});

      /* ---------- Hero headings: masked line reveal ---------- */
      q('.hero-copy h1').forEach(h=>SplitText.create(h,{type:'lines',mask:'lines',autoSplit:true,linesClass:'split-line',
        onSplit:self=>gsap.from(self.lines,{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out',delay:.15})}));
      const heroCopyItems=q('.hero-copy > :not(h1)');
      if(heroCopyItems.length)gsap.from(heroCopyItems,{y:26,opacity:0,duration:1,stagger:.08,delay:.45,ease:'power3.out'});

      /* ---------- Section headings: line reveal on scroll ---------- */
      q('main h2').forEach(h=>{
        if(h.closest('.hero-copy,.leadform'))return;
        SplitText.create(h,{type:'lines',mask:'lines',autoSplit:true,linesClass:'split-line',
          onSplit:self=>gsap.from(self.lines,{yPercent:105,duration:1.05,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%',once:true}})});
      });

      /* ---------- Chapter labels: rule draws in ---------- */
      q('.chapter-rule').forEach(r=>gsap.from(r,{scaleX:0,transformOrigin:'left center',duration:1,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 92%',once:true}}));

      /* ---------- Cards and blocks: staggered batch reveal ---------- */
      gsap.set('[data-reveal]',{y:40,autoAlpha:0});
      ScrollTrigger.batch('[data-reveal]',{start:'top 92%',once:true,
        onEnter:batch=>gsap.to(batch,{y:0,autoAlpha:1,duration:1,stagger:.09,ease:'power3.out',overwrite:true})});
      ScrollTrigger.batch('.svc-index li, .timeline article, .faq details, .svc-faq details',{start:'top 94%',once:true,
        onEnter:batch=>gsap.from(batch,{y:20,autoAlpha:0,duration:.8,stagger:.06,ease:'power2.out'})});

      /* ---------- Images: clip reveal + slow parallax zoom ---------- */
      q('.visual').forEach(v=>{
        const img=v.querySelector('img');
        const inHero=!!v.closest('.hero,.innerhero');
        gsap.fromTo(v,{clipPath:'inset(14% 10% 14% 10%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'expo.out',delay:inHero?.3:0,
          scrollTrigger:inHero?undefined:{trigger:v,start:'top 88%',once:true}});
        if(img&&!reduce)gsap.fromTo(img,{scale:1.18,yPercent:-4},{scale:1.04,yPercent:4,ease:'none',scrollTrigger:{trigger:v,start:'top bottom',end:'bottom top',scrub:true}});
      });

      /* ---------- Home hero stage ---------- */
      if(document.querySelector('.hero-stage')){
        gsap.from('.stage-card',{y:30,autoAlpha:0,duration:1,delay:.8,stagger:.15,ease:'power3.out'});
        gsap.from('.stage-seal',{scale:0,rotate:-90,duration:1.2,delay:.6,ease:'back.out(1.6)'});
        gsap.to('.stage-pipeline',{y:-10,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.8});
        gsap.to('.stage-auto',{y:8,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});
        if(!reduce)gsap.to('.hero-stage',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.home-hero',start:'top top',end:'bottom top',scrub:true}});
      }
      q('.float-card').forEach(card=>gsap.to(card,{y:-9,duration:2.5,yoyo:true,repeat:-1,ease:'sine.inOut'}));

      /* ---------- Manifesto: word-by-word ink ---------- */
      if(document.querySelector('.manifesto'))gsap.fromTo('.manifesto .mw',{opacity:.12},{opacity:1,stagger:.08,ease:'none',
        scrollTrigger:{trigger:'.manifesto',start:'top 80%',end:'bottom 50%',scrub:.5}});

      /* ---------- Dashboard: pieces assemble ---------- */
      q('.dashboard').forEach(d=>{
        const tl=gsap.timeline({scrollTrigger:{trigger:d,start:'top 82%',once:true}});
        tl.from(d,{y:50,autoAlpha:0,duration:1,ease:'power3.out'})
          .from(d.querySelectorAll('.metrics>div'),{y:16,autoAlpha:0,stagger:.08,duration:.6,ease:'power2.out'},'-=.5')
          .from(d.querySelectorAll('.pipeline section'),{y:12,autoAlpha:0,stagger:.08,duration:.5},'-=.3');
        const line=d.querySelector('.chart path[fill="none"]');
        if(line){const len=line.getTotalLength();gsap.fromTo(line,{strokeDasharray:len,strokeDashoffset:len},{strokeDashoffset:0,duration:1.6,ease:'power2.inOut',scrollTrigger:{trigger:d,start:'top 75%',once:true}})}
      });

      /* ---------- Service pages ---------- */
      if(document.querySelector('.svc-timeline'))gsap.fromTo('.svc-progress-fill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.svc-timeline',start:'top 65%',end:'bottom 55%',scrub:.4}});
      if(document.querySelector('.svc-bignum')){
        gsap.from('.svc-bignum',{yPercent:20,autoAlpha:0,duration:1.6,ease:'expo.out'});
        gsap.to('.svc-bignum',{yPercent:25,ease:'none',scrollTrigger:{trigger:'.svc-hero',start:'top top',end:'bottom top',scrub:true}});
      }
      q('.glance').forEach(el=>gsap.from(el,{y:40,autoAlpha:0,duration:1.1,delay:.4,ease:'power3.out'}));
      q('.glance li').forEach(el=>gsap.from(el,{x:-12,autoAlpha:0,duration:.6,delay:.8,ease:'power2.out'}));
      q('.roman').forEach(r=>gsap.from(r,{yPercent:60,autoAlpha:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:r,start:'top 90%',once:true}}));

      /* ---------- Dark sections: drifting glow ---------- */
      q('.dark, .finalcta').forEach(s=>gsap.fromTo(s,{'--glow-y':'0%'},{'--glow-y':'-20%',ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:true}}));

      /* ---------- Magnetic primary buttons ---------- */
      if(finePointer)q('.btn.primary').forEach(b=>{
        const xTo=gsap.quickTo(b,'x',{duration:.5,ease:'power3.out'}),yTo=gsap.quickTo(b,'y',{duration:.5,ease:'power3.out'});
        on(b,'mousemove',e=>{const r=b.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.18);yTo((e.clientY-r.top-r.height/2)*.3)});
        on(b,'mouseleave',()=>{xTo(0);yTo(0)});
      });
    });

    // Re-measure once web fonts settle (they change line breaks and heights).
    document.fonts?.ready.then(()=>ScrollTrigger.refresh());

    return ()=>{cleanups.forEach(fn=>fn());ctx.revert()};
  },[path]);

  return null;
}
