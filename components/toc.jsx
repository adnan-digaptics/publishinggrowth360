'use client';
import {useEffect,useState} from 'react';

/* Sticky "Contents" list that highlights the chapter currently being read */
export function Toc({items}){
  const [active,setActive]=useState(items[0][0]);
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      frame=0;
      const line=window.innerHeight*.35;
      let current=items[0][0];
      for(const [id] of items){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=line)current=id}
      setActive(current);
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
    return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);cancelAnimationFrame(frame)};
  },[items]);
  return <ol className="toc">{items.map(([id,label],i)=><li key={id}>
    <a href={'#'+id} aria-current={active===id?'true':undefined}><span>{String(i+1).padStart(2,'0')}</span>{label}</a>
  </li>)}</ol>;
}
