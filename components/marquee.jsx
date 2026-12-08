/* Infinite marquee. Motion (components/motion.jsx) drives it with GSAP and
   reacts to scroll speed/direction; without JS it stays a static strip. */
export function Marquee({items,variant='dark',reverse=false,speed=40}){
  let list=[...items];
  while(list.length<8)list=list.concat(items); // keep each half wider than the screen
  return <div className={'marquee marquee-'+variant} data-marquee data-speed={speed} data-reverse={reverse?'true':undefined} aria-hidden="true">
    <div className="marquee-track">
      {[0,1].map(k=><div className="marquee-group" key={k}>{list.map((d,i)=><span key={i}>{d}<i>✦</i></span>)}</div>)}
    </div>
  </div>;
}
